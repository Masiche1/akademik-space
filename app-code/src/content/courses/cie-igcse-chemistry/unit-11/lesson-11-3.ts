import type { Lesson } from "../../../types.ts";
import { acctTable, ballStickFigure, compareTables } from "../figures.ts";

export const lesson1113: Lesson = {
  id: "ciecy-u11-lesson-11-3",
  code: "11-3",
  title: "Tests for Organic Compounds",
  goal: "I CAN perform chemical tests for organic compounds: unsaturation, sugars, starch, proteins and lipids.",
  standards: ["0654 11.3"],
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
      id: "ciecy-u11-food-tests",
      title: "Food tests",
      skill:
        "Perform and interpret tests for starch, sugars, protein and lipids.",
      lesson: {
        sections: [
          {
            heading: "Test table",
            figure: acctTable(
              ["Food component", "Test", "Positive result"],
              [
                [
                  "Reducing sugar",
                  "Benedict's + heat",
                  "Blue → orange/red precipitate",
                ],
                ["Starch", "Iodine solution", "Brown → blue-black"],
                ["Protein", "Biuret reagent", "Blue → lilac/purple"],
                ["Lipids", "Ethanol emulsion", "Milky white emulsion"],
                ["Vitamin C", "DCPIP", "Blue → colourless"],
              ],
              { caption: "Each food test has a characteristic colour change." },
            ),
            body: "| Substance | Reagent | Positive result |\n|---|---|---|\n| Starch | Iodine | blue-black |\n| Reducing sugar | Benedict's + heat | orange/red ppt |\n| Protein | Biuret (NaOH+CuSO₄) | purple |\n| Lipid | Ethanol + water | cloudy emulsion |\n| Unsaturation | Bromine water | decolourises |",
          },
          {
            heading: "Benedict's detail",
            figure: acctTable(
              ["Stage", "Colour"],
              [
                ["Start (no sugar)", "Blue"],
                ["Heat with reducing sugar", "Green → yellow → orange → red"],
                ["More sugar", "Brick-red precipitate"],
              ],
              {
                caption:
                  "Colour intensity roughly indicates sugar concentration.",
              },
            ),
            body: "Blue Cu²⁺ → green → yellow → orange → red precipitate depending on sugar concentration. Must heat in water bath ~80°C. Non-reducing sugars (sucrose) give negative until hydrolysed.",
          },
          {
            heading: "Biuret detail",
            figure: acctTable(
              ["Component", "Result"],
              [
                ["No protein", "Blue solution"],
                ["Peptide bonds present", "Blue → lilac/purple"],
                ["More protein", "Darker purple"],
              ],
              {
                caption:
                  "Cu²⁺ ions coordinate with peptide bonds → purple complex.",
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
            ["Test", "Result", "Indicates"],
            [
              [
                "Benedict's + heat",
                "Orange precipitate",
                "Reducing sugar present",
              ],
              ["Biuret", "Purple", "Protein present"],
            ],
            { caption: "Two positive tests → both sugar and protein present." },
          ),
          solution:
            "Reducing sugar (orange Benedict's) and protein (purple Biuret).",
        },
      },
      questions: [
        {
          id: "ciecy-u11-food-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reagent tests for starch?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iodine" },
              { id: "b", text: "Ethanol" },
              { id: "c", text: "Benedict's" },
              { id: "d", text: "Biuret" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Iodine",
            commonErrors: ["Benedict's is for sugars."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q2",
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
          id: "ciecy-u11-food-tests-q3",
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
          id: "ciecy-u11-food-tests-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe food tests for starch, reducing sugar, protein and lipid.",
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
          id: "ciecy-u11-food-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the positive result colour for Benedict's test on a reducing sugar?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Orange/red precipitate" },
              { id: "b", text: "Stays blue" },
              { id: "c", text: "Purple" },
              { id: "d", text: "Blue-black" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Benedict's",
                statement: "Blue → orange/red precipitate on heating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{blue} \\to \\text{orange/red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Orange/red precipitate",
            commonErrors: ["Staying blue is a negative result."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the Biuret test, in which order are the reagents added?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iodine then heat" },
              { id: "b", text: "Ethanol then water" },
              { id: "c", text: "NaOH then CuSO₄" },
              { id: "d", text: "CuSO₄ then NaOH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Biuret",
                statement: "NaOH first, then a few drops of CuSO₄.",
              },
            ],
            steps: [
              {
                reasoning: "Alkaline conditions needed before copper reagent.",
                working: "\\text{NaOH} \\to \\text{CuSO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** NaOH then CuSO₄",
            commonErrors: ["Adding CuSO₄ first gives wrong results."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the positive result of the lipid (emulsion) test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cloudy white emulsion" },
              { id: "b", text: "Orange precipitate" },
              { id: "c", text: "Blue-black colour" },
              { id: "d", text: "Purple colour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Lipid test",
                statement: "Ethanol + water → cloudy white emulsion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{ethanol} + \\text{water} \\to \\text{emulsion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cloudy white emulsion",
            commonErrors: [
              "Confusing with starch (blue-black) or protein (purple).",
            ],
          },
        },
        {
          id: "ciecy-u11-food-tests-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Sucrose, a non-reducing sugar, has the formula C₁₂H₂₂O₁₁. How many oxygen atoms are in one molecule?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 11, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sucrose",
                statement: "C₁₂H₂₂O₁₁ has 11 oxygens.",
              },
            ],
            steps: [
              {
                reasoning: "Read the oxygen subscript.",
                working: "\\text{O}_{11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Number of oxygen atoms.",
                working: "= 11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "11 oxygen atoms",
            commonErrors: ["Misreading O₁₁ as a single oxygen."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "At approximately what temperature (°C) should the Benedict's test mixture be heated in a water bath?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Benedict's",
                statement: "Heated in a water bath at about 80 °C.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the water bath temperature.",
                working: "\\approx 80^\\circ\\text{C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature value.",
                working: "= 80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 °C",
            commonErrors: ["Boiling at 100 °C can decompose the reagent."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for starch in a food sample.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Starch test",
                statement: "Iodine solution → blue-black.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add iodine solution/potassium iodide to the sample.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Observe colour change.", marks: 1, markCode: "M" },
              {
                reasoning: "Blue-black = starch present.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add a few drops of iodine solution — a blue-black colour indicates starch.",
            commonErrors: ["Saying the colour stays brown — that is negative."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The Benedict's test colour sequence runs blue → green → yellow → orange → red. How many distinct colours does a positive result pass through?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Benedict's",
                statement: "Colour depends on sugar concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Count the colours listed.",
                working: "\\text{blue, green, yellow, orange, red}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total count.",
                working: "= 5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 colours",
            commonErrors: [
              "Only counting the final red — intermediates count too.",
            ],
          },
        },
        {
          id: "ciecy-u11-food-tests-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe food tests for reducing sugar, protein and lipid.",
          parts: [
            {
              label: "a",
              prompt: "Benedict's test for reducing sugar.",
              marks: 3,
            },
            { label: "b", prompt: "Biuret test for protein.", marks: 3 },
            { label: "c", prompt: "Ethanol test for lipid.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement: "Benedict's, Biuret, ethanol emulsion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add Benedict's solution and heat in water bath.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Blue → green/yellow/orange/red precipitate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add NaOH then few drops CuSO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Purple colour = peptide bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dissolve in ethanol, add water → cloudy emulsion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Benedict's+heat→orange (b) NaOH+CuSO₄→purple (c) ethanol→emulsion",
            commonErrors: ["In (b) wrong reagent order."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which food test uses ethanol as the reagent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lipid test" },
              { id: "b", text: "Starch test" },
              { id: "c", text: "Reducing sugar test" },
              { id: "d", text: "Protein test" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Lipid test",
                statement: "Ethanol dissolves lipid; water gives emulsion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ethanol} \\to \\text{lipid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Lipid test",
            commonErrors: ["Benedict's is for sugar, iodine for starch."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many substances have named tests in the food test table (starch, reducing sugar, protein, lipid, unsaturation)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement: "Five tests listed.",
              },
            ],
            steps: [
              {
                reasoning: "Count the rows.",
                working: "5 \\text{ tests}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 substances",
            commonErrors: ["Forgetting the unsaturation/bromine water test."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Answer the following about food tests.",
          parts: [
            {
              label: "a",
              prompt: "Describe the test for a reducing sugar.",
              marks: 2,
            },
            { label: "b", prompt: "Describe the test for protein.", marks: 2 },
            {
              label: "c",
              prompt: "Explain why sucrose gives a negative Benedict's test.",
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
                  "Benedict's needs heat; Biuret needs NaOH+CuSO₄; sucrose is non-reducing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Benedict's + heat → orange/red precipitate.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "NaOH then CuSO₄ → purple.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Sucrose is a non-reducing sugar.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Must be hydrolysed first to give reducing sugars.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Benedict's+heat→orange (b) Biuret→purple (c) sucrose non-reducing",
            commonErrors: ["In (c) saying sucrose contains no sugar at all."],
          },
        },
        {
          id: "ciecy-u11-food-tests-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A denatured protein still gives a positive Biuret test. Why?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The protein turns purple" },
              { id: "b", text: "The peptide bonds are still intact" },
              { id: "c", text: "Sugar is present" },
              { id: "d", text: "Fat is present" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Biuret",
                statement:
                  "Detects peptide bonds — denaturation does not break them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Denaturation unfolds protein but peptide bonds remain.",
                working: "\\text{peptide bonds intact}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The peptide bonds are still intact",
            commonErrors: [
              "Thinking denaturation destroys the test — it does not.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u11-unsaturation-test",
      title: "Test for unsaturation",
      skill: "Use bromine water to test for C=C bonds in organic compounds.",
      lesson: {
        sections: [
          {
            heading: "The test",
            figure: acctTable(
              ["Step", "Observation"],
              [
                [
                  "Add orange bromine water to alkene",
                  "Decolourised — Br₂ adds to C=C",
                ],
                ["Add to alkane", "Stays orange — no C=C"],
              ],
              {
                caption:
                  "Unsaturation test: orange → colourless = C=C present.",
              },
            ),
            body: "Add bromine water (orange) to compound.\n- Unsaturated (alkene/alkyne): Br₂ adds across C=C → orange colour disappears\n- Saturated (alkane): no reaction → stays orange",
          },
          {
            heading: "Chemistry",
            figure: acctTable(
              ["Process", "Detail"],
              [
                [
                  "Electrophilic addition",
                  "Br₂ adds across the C=C double bond",
                ],
                ["Product", "Dibromoalkane — saturated, colourless"],
                ["Equation", "$C_nH_{2n} + Br_2 \\rightarrow C_nH_{2n}Br_2$"],
              ],
              {
                caption:
                  "The double bond is consumed → bromine colour disappears.",
              },
            ),
            body: "C₂H₄ + Br₂ → C₂H₄Br₂ — addition reaction. The orange Br₂ colour is consumed forming colourless dibromo compound.",
          },
          {
            heading: "Distinguishing",
            figure: compareTables(
              {
                title: "Alkene",
                columns: ["", ""],
                rows: [
                  ["Bonds", "C=C present"],
                  ["Bromine water", "Decolourised"],
                  ["Formula", "CₙH₂ₙ"],
                ],
              },
              {
                title: "Alkane",
                columns: ["", ""],
                rows: [
                  ["Bonds", "C–C single only"],
                  ["Bromine water", "Stays orange"],
                  ["Formula", "CₙH₂ₙ₊₂"],
                ],
              },
            ),
            body: "Bromine water distinguishes unsaturated from saturated compounds — more specific than combustion tests.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Propene decolourises bromine water but propane doesn't. Explain.",
          figure: compareTables(
            {
              title: "Propene C₃H₆",
              columns: ["", ""],
              rows: [
                ["Structure", "Contains C=C"],
                ["With Br₂", "Addition → colourless"],
              ],
            },
            {
              title: "Propane C₃H₈",
              columns: ["", ""],
              rows: [
                ["Structure", "All single bonds"],
                ["With Br₂", "No reaction — stays orange"],
              ],
            },
          ),
          solution:
            "Propene has C=C → Br₂ adds across it; propane saturated → no reaction.",
        },
      },
      questions: [
        {
          id: "ciecy-u11-unsaturation-test-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour is bromine water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue" },
              { id: "b", text: "Orange" },
              { id: "c", text: "Colourless" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Orange",
            commonErrors: ["Colourless is the positive result."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q2",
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
          id: "ciecy-u11-unsaturation-test-q3",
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
          id: "ciecy-u11-unsaturation-test-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe and explain the bromine water test for unsaturation.",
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
          id: "ciecy-u11-unsaturation-test-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the positive result when bromine water is added to an unsaturated compound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays orange" },
              { id: "b", text: "Forms a white precipitate" },
              { id: "c", text: "Turns blue" },
              { id: "d", text: "Turns colourless" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bromine test",
                statement: "Orange → colourless if C=C present.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{orange} \\to \\text{colourless}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Turns colourless",
            commonErrors: [
              "Staying orange is the negative (saturated) result.",
            ],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which compound will decolourise bromine water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propene" },
              { id: "b", text: "Methane" },
              { id: "c", text: "Hexane" },
              { id: "d", text: "Propane" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unsaturation",
                statement: "Only unsaturated compounds react with Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Propene has a C=C double bond.",
                working: "\\text{propene: C}=\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Propene",
            commonErrors: [
              "Propane, methane and hexane are saturated alkanes.",
            ],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Across which bond does bromine add in an alkene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C–H bond" },
              { id: "b", text: "C=C double bond" },
              { id: "c", text: "C–C single bond" },
              { id: "d", text: "O–H bond" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Addition",
                statement: "Br₂ adds across the C=C double bond.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Br}_2 \\text{ adds across C}=\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** C=C double bond",
            commonErrors: ["Alkanes have only single bonds and do not react."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these will decolourise bromine water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cyclohexane" },
              { id: "b", text: "Cyclohexene" },
              { id: "c", text: "Neither" },
              { id: "d", text: "Both cyclohexane and cyclohexene" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unsaturation",
                statement:
                  "Cyclohexene has a C=C ring bond; cyclohexane is saturated.",
              },
            ],
            steps: [
              {
                reasoning: "Cyclohexene contains a double bond.",
                working: "\\text{cyclohexene: C}=\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Cyclohexene",
            commonErrors: ["Cyclohexane is a saturated ring — no reaction."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of 1,2-dibromoethane, C₂H₄Br₂. (C = 12, H = 1, Br = 80)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 188, unit: "" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "C₂H₄Br₂", statement: "Mr = 188." },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "2(12) + 4(1) + 2(80)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 188",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "188",
            commonErrors: ["Using one Br atom instead of two."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for the reaction of ethene with bromine water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bromine addition",
                statement: "C₂H₄ + Br₂ → C₂H₄Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Correct reactants.",
                working: "\\text{C}_2\\text{H}_4 + \\text{Br}_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Addition product.",
                working: "\\to \\text{C}_2\\text{H}_4\\text{Br}_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation balanced and correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C₂H₄ + Br₂ → C₂H₄Br₂",
            commonErrors: ["Writing a substitution product or losing atoms."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Answer the following about propene, CH₃CH=CH₂.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1, unit: "" },
              { label: "b", answer: 2, unit: "" },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unsaturation",
                statement: "Each C=C consumes one Br₂ molecule (2 Br atoms).",
              },
            ],
            steps: [
              {
                reasoning: "Propene has one C=C double bond.",
                working: "\\text{CH}_3\\text{CH}=\\text{CH}_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One Br₂ = 2 bromine atoms added.",
                working: "\\text{Br}_2 \\to 2 \\text{ Br atoms}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 C=C bond (b) 2 bromine atoms added",
            commonErrors: ["Counting Br₂ molecules as 1 atom — it has two."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe and explain the bromine water test for unsaturation.",
          parts: [
            {
              label: "a",
              prompt: "Describe how the test is carried out.",
              marks: 3,
            },
            { label: "b", prompt: "Explain a positive result.", marks: 3 },
            {
              label: "c",
              prompt: "Contrast with a saturated compound.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement:
                  "Orange→colourless if C=C; stays orange if saturated.",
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
                reasoning: "Shake and observe colour.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete procedure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Colourless = Br₂ consumed by addition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "C=C double bond undergoes addition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Indicates unsaturation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Saturated compound: stays orange.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No C=C to react with Br₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) add+shake+observe (b) colourless=C=C addition (c) orange stays=saturated",
            commonErrors: [
              "In (b) not linking colour change to the addition reaction.",
            ],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What feature of an organic compound does the bromine water test detect?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C=C unsaturation" },
              { id: "b", text: "O–H groups" },
              { id: "c", text: "COOH groups" },
              { id: "d", text: "Nitrogen atoms" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bromine test",
                statement: "Detects C=C (and C≡C) unsaturation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{C}=\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** C=C unsaturation",
            commonErrors: ["It does not detect –OH or –COOH groups."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many atoms are in one molecule of bromine, Br₂?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Br₂",
                statement: "Diatomic molecule — 2 atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Subscript 2.",
                working: "\\text{Br}_2 = 2 \\text{ atoms}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 atoms",
            commonErrors: ["Counting it as one particle — it is diatomic."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Answer the following about the bromine water test.",
          parts: [
            { label: "a", prompt: "Describe the test procedure.", marks: 2 },
            {
              label: "b",
              prompt: "Write the equation for ethene reacting with Br₂.",
              marks: 2,
            },
            { label: "c", prompt: "State one use of the test.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement:
                  "Distinguishes saturated from unsaturated compounds.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add bromine water, shake, observe colour.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "C₂H₄ + Br₂ → C₂H₄Br₂.",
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
                reasoning:
                  "Distinguishes alkenes from alkanes / tests for unsaturation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Valid use stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) add+observe (b) C₂H₄+Br₂→C₂H₄Br₂ (c) distinguish saturated/unsaturated",
            commonErrors: ["In (b) writing products with wrong formula."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Ethene reacts with bromine to form 1,2-dibromoethane, C₂H₄Br₂. How many atoms are in one molecule of the product?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 8, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "C₂H₄Br₂",
                statement: "2 C + 4 H + 2 Br = 8 atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Add all subscripts.",
                working: "2 + 4 + 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total atoms.",
                working: "= 8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8 atoms",
            commonErrors: ["Forgetting the two bromine atoms."],
          },
        },
        {
          id: "ciecy-u11-unsaturation-test-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the carbon skeleton of propene. A student adds bromine water to a sample and it decolourises. (a) What does the decolourisation prove about propene's structure? (b) Write the equation for the reaction.",
          figure: ballStickFigure({
            atoms: [
              { x: 90, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 150, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 210, y: 120, label: "C", fill: "#334155", r: 16 },
            ],
            bonds: [
              [0, 1],
              [1, 2],
            ],
            width: 280,
            height: 180,
            labels: [
              { text: "C=C between C1–C2", at: [120, 85], anchor: "middle" },
            ],
            caption: "Propene CH₃–CH=CH₂ — one carbon-carbon double bond.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unsaturation test",
                statement:
                  "Bromine water decolourises only when a C=C double bond is present — Br₂ adds across it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Decolourisation means Br₂ was consumed → an addition reaction occurred.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only unsaturated hydrocarbons (C=C) undergo addition → propene has a double bond.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Equation: $C_3H_6 + Br_2 \\rightarrow C_3H_6Br_2$.",
                working: "C_3H_6 + Br_2 \\rightarrow C_3H_6Br_2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Propene is unsaturated (has C=C); bromine adds across it: $C_3H_6 + Br_2 \\rightarrow C_3H_6Br_2$.",
            commonErrors: [
              "Saying the colour change is a reaction with all bonds — only the double bond reacts.",
              "Unbalanced equation — check atoms on both sides.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u11-organic-tests-notes",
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
