import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  filtrationFigure,
  phScaleFigure,
  saltPrepFigure,
} from "../figures.ts";

export const lesson171: Lesson = {
  id: "ciecy-u7-lesson-7-1",
  code: "7-1",
  title: "Acids, Bases and Salts",
  goal: "I CAN describe acids and bases, pH, neutralisation and the preparation of salts.",
  standards: ["0654 7.1", "0654 7.2", "0654 7.3"],
  vocabulary: [
    {
      term: "Acid",
      definition:
        "Substance producing H⁺ ions in water; pH < 7; turns litmus red.",
    },
    {
      term: "Base",
      definition: "Substance that neutralises acid; soluble bases are alkalis.",
    },
    {
      term: "Alkali",
      definition: "Soluble base producing OH⁻ ions; pH > 7; turns litmus blue.",
    },
    {
      term: "pH scale",
      definition: "0-14 scale; 7 neutral, <7 acid, >7 alkali.",
    },
    { term: "Neutralisation", definition: "Acid + base → salt + water." },
    {
      term: "Salt",
      definition: "Ionic compound from acid + base (e.g. NaCl, CuSO₄).",
    },
    {
      term: "Titration",
      definition: "Accurate neutralisation to find concentrations.",
    },
    {
      term: "Indicator",
      definition:
        "Substance changing colour with pH (litmus, phenolphthalein, universal indicator).",
    },
  ],
  concepts: [
    {
      id: "ciecy-u7-acids-bases",
      title: "Acids, bases and pH",
      skill:
        "Describe acids and alkalis, interpret pH and explain neutralisation.",
      lesson: {
        sections: [
          {
            heading: "Acids vs alkalis",
            figure: compareTables(
              {
                title: "Acids",
                columns: ["", ""],
                rows: [
                  ["pH", "< 7"],
                  ["Ions", "H⁺ (aq)"],
                  ["Examples", "HCl, H₂SO₄, HNO₃, ethanoic acid"],
                  ["Reactions", "With metals → H₂; with carbonates → CO₂"],
                ],
              },
              {
                title: "Alkalis",
                columns: ["", ""],
                rows: [
                  ["pH", "> 7"],
                  ["Ions", "OH⁻ (aq)"],
                  ["Examples", "NaOH, KOH, Ca(OH)₂, NH₃(aq)"],
                  ["Reactions", "With acids → salt + water"],
                ],
              },
            ),
            body: "| | Acid | Alkali |\n|---|---|---|\n| pH | <7 | >7 |\n| Ions | H⁺ | OH⁻ |\n| Litmus | red | blue |\n| Examples | HCl, H₂SO₄ | NaOH, KOH |",
          },
          {
            heading: "Neutralisation",
            figure: acctTable(
              ["Reaction", "Products"],
              [
                ["Acid + alkali", "Salt + water"],
                ["Acid + metal", "Salt + hydrogen"],
                ["Acid + carbonate", "Salt + water + carbon dioxide"],
                ["Acid + metal oxide/hydroxide", "Salt + water"],
              ],
              { caption: "Neutralisation = H⁺ + OH⁻ → H₂O." },
            ),
            body: "Acid + base → **salt + water**. Ionic equation: H⁺ + OH⁻ → H₂O. Exothermic. Used in antacids, soil treatment, wastewater.",
          },
          {
            heading: "pH measurement",
            figure: phScaleFigure(),
            body: "pH = −log[H⁺]. Indicators: universal indicator (full range), litmus (red/blue), phenolphthalein (colourless→pink), methyl orange (red→yellow).",
          },
        ],
        keyFormulas: [
          {
            name: "Neutralisation",
            statement:
              "$\\text{acid} + \\text{base} \\rightarrow \\text{salt} + \\text{water}$",
          },
        ],
        workedExample: {
          problem:
            "What are the products when hydrochloric acid reacts with sodium hydroxide?",
          figure: acctTable(
            ["Reactants", "Products"],
            [
              ["HCl(aq) + NaOH(aq)", "NaCl(aq) + H₂O(l)"],
              ["Ionic view", "$H^+ + OH^- \\rightarrow H_2O$"],
            ],
            { caption: "Acid + alkali → salt + water." },
          ),
          solution: "HCl + NaOH → NaCl + H₂O (sodium chloride + water).",
        },
      },
      questions: [
        {
          id: "ciecy-u7-acids-bases-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What pH range indicates an acidic solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Above 14" },
              { id: "b", text: "Above 7" },
              { id: "c", text: "Exactly 7" },
              { id: "d", text: "Below 7" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH",
                statement: "Acid <7, neutral 7, alkali >7.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "pH < 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Below 7",
            commonErrors: ["Reversing acid/alkali ranges."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the word equation for neutralisation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Neutralisation",
                statement: "Acid + base → salt + water.",
              },
            ],
            steps: [
              { reasoning: "State reactants.", marks: 1, markCode: "M" },
              { reasoning: "State products.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Acid + base → salt + water",
            commonErrors: [
              "Writing 'acid + alkali → salt' only — water is essential.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a solution with pH 3 is more acidic than one with pH 5.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH scale",
                statement: "Lower pH = higher [H⁺] = stronger acid.",
              },
            ],
            steps: [
              {
                reasoning: "pH is logarithmic — each unit = 10× difference.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH 3 has 100× more H⁺ than pH 5.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower pH = stronger acid.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "pH is logarithmic — pH 3 has 100 times more H⁺ ions than pH 5, making it a stronger acid.",
            commonErrors: [
              "Saying 'only 2 units different' — pH is logarithmic, not linear.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the preparation of a soluble salt by titration.",
          parts: [
            { label: "a", prompt: "State the reactants needed.", marks: 2 },
            { label: "b", prompt: "Describe the procedure.", marks: 3 },
            {
              label: "c",
              prompt: "Explain how to obtain pure crystals.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt prep",
                statement:
                  "Acid + alkali → salt + water; evaporate for crystals.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acid + soluble alkali (e.g. HCl + NaOH).",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State pair.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "Titrate with indicator to endpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat without indicator.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete procedure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat to evaporate water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cool to crystallise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Filter/dry crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) acid+alkali (b) titrate→endpoint→repeat w/o indicator (c) evaporate→crystallise→filter",
            commonErrors: [
              "In (b) using indicator in final mixture — it contaminates salt.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which solution has the highest pH?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pH 9" },
              { id: "b", text: "pH 6" },
              { id: "c", text: "pH 2" },
              { id: "d", text: "pH 13" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH scale",
                statement: "Higher pH = more alkaline.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pH 13 most alkaline}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** pH 13",
            commonErrors: ["Confusing highest pH with most acidic."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which indicator is colourless in acid and pink in alkali?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Universal indicator only" },
              { id: "b", text: "Litmus" },
              { id: "c", text: "Methyl orange" },
              { id: "d", text: "Phenolphthalein" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Indicators",
                statement: "Phenolphthalein: colourless → pink above pH ~8.",
              },
            ],
            steps: [
              {
                reasoning: "Recall indicator colours.",
                working: "\\text{phenolphthalein}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Phenolphthalein",
            commonErrors: [
              "Choosing litmus — it is red/blue, not colourless/pink.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the products when an acid reacts with a metal carbonate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen and carbon dioxide only" },
              { id: "b", text: "Salt and oxygen" },
              { id: "c", text: "Salt, water and carbon dioxide" },
              { id: "d", text: "Salt and hydrogen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carbonate + acid",
                statement: "Salt + water + CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{salt} + \\text{water} + \\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Salt, water and carbon dioxide",
            commonErrors: [
              "Giving hydrogen — that is the product with metals, not carbonates.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A solution of pH 4 is compared with one of pH 6. How many times greater is the H⁺ ion concentration in the pH 4 solution?",
          response: { type: "numeric", parts: [{ label: "a", answer: 100 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH scale",
                statement: "Each pH unit = factor of 10 in [H⁺].",
              },
            ],
            steps: [
              {
                reasoning: "Difference in pH = 6 − 4 = 2 units; 10² = 100.",
                working: "10^2 = 100",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "100",
            commonErrors: ["Answering 2 — pH is logarithmic, not linear."],
            examinerNote: "Only 100 scores; 10^2 = 100.",
          },
        },
        {
          id: "ciecy-u7-acids-bases-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "25.0 cm³ of NaOH solution is neutralised by 20.0 cm³ of 0.15 mol/dm³ HCl. Calculate the concentration of the NaOH solution in mol/dm³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.12, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n(acid) = n(base) at endpoint (1:1); c = n/V.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(HCl) = 0.15 × 0.0200 = 0.0030 mol; n(NaOH) = 0.0030 mol.",
                working: "n = cV = 0.15 \\times 0.0200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(NaOH) = 0.0030 ÷ 0.0250 = 0.12 mol/dm³.",
                working: "c = 0.0030 / 0.0250",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.12 mol/dm³",
            commonErrors: ["Using cm³ without converting to dm³."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of neutralisation reactions in everyday life or industry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Neutralisation uses",
                statement: "Antacids, soil treatment, wastewater, toothpaste.",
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
              "Any two: antacids for indigestion, adding lime/calcium hydroxide to acidic soil, neutralising acidic industrial waste, toothpaste neutralising acid in the mouth.",
            commonErrors: ["Repeating the same example twice."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why universal indicator is more useful than litmus for measuring pH.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Indicators",
                statement:
                  "Universal indicator gives a colour for each pH; litmus only red/blue.",
              },
            ],
            steps: [
              {
                reasoning: "Litmus only distinguishes acid vs alkali.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Universal indicator shows many colours across pH 0–14.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Allows approximate numerical pH to be read.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude it is more informative.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Litmus only shows whether a solution is acidic or alkaline, while universal indicator produces a different colour at each pH, allowing an approximate numerical pH value to be determined.",
            commonErrors: [
              "Saying litmus is 'wrong' — it is just less informative.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which solution is the most acidic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pH 4" },
              { id: "b", text: "pH 7" },
              { id: "c", text: "pH 1" },
              { id: "d", text: "pH 10" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH scale",
                statement: "Lowest pH = strongest acid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pH 1 lowest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** pH 1",
            commonErrors: ["Choosing the highest number."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the ionic equation for the neutralisation of H⁺ ions by OH⁻ ions and explain what it shows.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Neutralisation ionic",
                statement: "H⁺ + OH⁻ → H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Equation H⁺ + OH⁻ → H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shows the actual reacting species.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Water is the only product of the ionic reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "H⁺ + OH⁻ → H₂O. It shows that neutralisation is the reaction between hydrogen ions and hydroxide ions to form water.",
            commonErrors: [
              "Writing a full equation with spectator ions instead of the ionic equation.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "50.0 cm³ of 0.10 mol/dm³ NaOH is exactly neutralised by hydrochloric acid of concentration 0.25 mol/dm³. Calculate the volume of acid required in cm³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n = cV; at endpoint n(acid) = n(base).",
              },
            ],
            steps: [
              {
                reasoning: "n(NaOH) = 0.10 × 0.0500 = 0.0050 mol = n(HCl).",
                working: "n = 0.10 \\times 0.0500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V(HCl) = 0.0050 ÷ 0.25 = 0.0200 dm³ = 20 cm³.",
                working: "V = n/c = 0.0050/0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 cm³",
            commonErrors: ["Giving the answer in dm³ without converting."],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a weak acid and a strong acid of the same concentration have different pH values.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weak vs strong acid",
                statement: "Weak acids only partially ionise → lower [H⁺].",
              },
            ],
            steps: [
              {
                reasoning: "Strong acid fully ionises in water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weak acid only partially ionises (equilibrium).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower [H⁺] in weak acid → higher pH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude pH differs despite same concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A strong acid ionises completely giving a higher H⁺ concentration, while a weak acid only partially ionises; the weak acid therefore has a lower [H⁺] and a higher pH.",
            commonErrors: [
              "Saying the solution concentration differs — it is the degree of ionisation.",
            ],
          },
        },
        {
          id: "ciecy-u7-acids-bases-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the role of indicators and the endpoint in acid–alkali titrations.",
          parts: [
            { label: "a", prompt: "Define the endpoint.", marks: 2 },
            {
              label: "b",
              prompt: "Explain how an indicator is chosen for a titration.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State why titration is more accurate than adding alkali until the solution 'looks neutral'.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement:
                  "Indicator change near equivalence gives accurate endpoint.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Point where indicator changes colour.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Signals reaction just complete.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Indicator must change colour close to equivalence point.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Within the steep part of the pH curve.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "So endpoint ≈ equivalence point.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "'Looks neutral' is subjective/imprecise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Indicator gives sharp, repeatable endpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Allows exact volume measurement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) indicator colour change (b) change near equivalence/steep curve region (c) subjective vs sharp repeatable endpoint",
            commonErrors: [
              "In (b) choosing an indicator by colour preference alone.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u7-salts",
      title: "Salt preparation methods",
      skill: "Describe methods for preparing soluble and insoluble salts.",
      lesson: {
        sections: [
          {
            heading: "Soluble salts",
            figure: acctTable(
              ["Method", "When used", "Steps"],
              [
                [
                  "Acid + excess solid",
                  "Metal/carbonate insoluble in acid",
                  "Filter, evaporate, crystallise",
                ],
                [
                  "Acid + alkali",
                  "Both soluble",
                  "Titrate to endpoint, crystallise",
                ],
                [
                  "Acid + carbonate",
                  "Carbonate reacts with acid",
                  "Filter off excess, crystallise",
                ],
              ],
              { caption: "Choose the method from the reactants available." },
            ),
            body: "- **Acid + alkali**: titration (e.g. NaCl).\n- **Acid + metal**: add excess metal, filter (e.g. CuSO₄ from Cu + H₂SO₄).\n- **Acid + insoluble base/carbonate**: add excess solid until no more dissolves, filter (e.g. CuSO₄ from CuO + H₂SO₄).",
          },
          {
            heading: "Insoluble salts",
            figure: filtrationFigure({
              caption:
                "Mix solutions containing the ions → precipitate forms → filter and dry.",
            }),
            body: "**Precipitation**: mix two solutions containing the ions → insoluble salt precipitates → filter, wash, dry. E.g. BaSO₄ from BaCl₂ + Na₂SO₄; PbI₂ from Pb(NO₃)₂ + KI.",
          },
          {
            heading: "Choosing method",
            figure: saltPrepFigure(),
            body: "Soluble salt from acid+metal needs excess solid removed; from acid+alkali needs exact volumes (titration); insoluble always via precipitation.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How would you prepare insoluble barium sulfate?",
          figure: filtrationFigure({
            caption: "Ba²⁺ + SO₄²⁻ → BaSO₄(s) precipitate — filter and dry.",
          }),
          solution:
            "Mix barium chloride and sodium sulfate solutions → BaSO₄ precipitates → filter, wash, dry.",
        },
      },
      questions: [
        {
          id: "ciecy-u7-salts-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How are insoluble salts typically prepared?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combustion" },
              { id: "b", text: "Titration" },
              { id: "c", text: "Evaporation only" },
              { id: "d", text: "Precipitation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insoluble salts",
                statement: "Prepared by precipitation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{precipitation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Precipitation",
            commonErrors: ["Saying titration — that's for soluble salts."],
          },
        },
        {
          id: "ciecy-u7-salts-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State why excess solid is used when preparing a salt from acid + insoluble base.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Excess reactant",
                statement: "Ensures all acid reacts; excess filtered off.",
              },
            ],
            steps: [
              {
                reasoning: "Excess ensures complete reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Excess removed by filtration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Excess insoluble base ensures all the acid reacts; the unreacted excess is then removed by filtration.",
            commonErrors: [
              "Saying 'to make more salt' — it's to ensure completion.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to prepare copper(II) sulfate crystals from copper(II) oxide and sulfuric acid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt prep",
                statement:
                  "Acid + insoluble base → salt + water; filter excess, crystallise.",
              },
            ],
            steps: [
              {
                reasoning: "Warm acid, add CuO until no more dissolves.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Filter excess CuO.", marks: 1, markCode: "M" },
              {
                reasoning: "Evaporate/crystallise filtrate.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete method.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Warm dilute H₂SO₄, add excess CuO until no reaction, filter off excess, evaporate filtrate to crystallise CuSO₄.",
            commonErrors: ["Not filtering excess — crystals contaminated."],
          },
        },
        {
          id: "ciecy-u7-salts-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare preparing a soluble salt by titration vs acid + excess metal.",
          parts: [
            {
              label: "a",
              prompt: "State the reactants for each method.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain why titration gives purer product.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State one disadvantage of the metal method.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Salt methods",
                statement:
                  "Titration: exact volumes → pure. Metal: excess → needs filtration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Titration: acid + alkali.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Metal: acid + metal.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Exact volumes → no excess.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "No solid to filter → purer.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Conclude.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Excess metal may contaminate if not filtered well.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Slower/imprecise volumes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) titration: acid+alkali; metal: acid+metal (b) exact volumes→no excess→purer (c) contamination risk/less precise",
            commonErrors: [
              "In (b) saying titration is 'faster' — it's about purity.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method is used to prepare a soluble salt from an acid and an alkali?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Filtering only" },
              { id: "b", text: "Titration followed by crystallisation" },
              { id: "c", text: "Precipitation" },
              { id: "d", text: "Heating the mixture strongly" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Soluble salt preparation",
                statement:
                  "Acid + alkali uses titration because exact volumes give a pure solution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the method for acid + alkali.",
                working: "\\text{titration}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Titration followed by crystallisation",
            commonErrors: [
              "Choosing precipitation — that is for insoluble salts.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pair of solutions would produce an insoluble salt by precipitation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "BaCl₂(aq) and Na₂SO₄(aq)" },
              { id: "b", text: "CuSO₄(aq) and water" },
              { id: "c", text: "NaCl(aq) and KNO₃(aq)" },
              { id: "d", text: "HCl(aq) and NaOH(aq)" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Precipitation",
                statement: "Two soluble salts can form an insoluble product.",
              },
            ],
            steps: [
              {
                reasoning: "Ba²⁺ and SO₄²⁻ combine to give insoluble BaSO₄.",
                working:
                  "\\text{Ba}^{2+} + \\text{SO}_4^{2-} \\rightarrow \\text{BaSO}_4(s)",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** BaCl₂(aq) and Na₂SO₄(aq)",
            commonErrors: [
              "Choosing acid + alkali — that gives a soluble salt.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why a precipitated salt should be washed with distilled water before drying.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purifying precipitate",
                statement:
                  "Washing removes soluble ions trapped with the solid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The precipitate may carry soluble ions or mother liquor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Distilled water removes these impurities without adding new ions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Washing removes soluble ions and excess solution trapped in the precipitate; distilled water is used so no new impurities are introduced.",
            commonErrors: [
              "Saying washing changes the amount of insoluble salt formed.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "25.0 cm³ of 0.10 mol/dm³ NaOH is neutralised by 0.20 mol/dm³ HCl. Calculate the volume of HCl required in cm³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12.5, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "For a 1:1 neutralisation, n(acid) = n(base).",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(NaOH) = 0.10 × 0.0250 = 0.00250 mol, so n(HCl) = 0.00250 mol.",
                working: "n = 0.10 \\times 0.0250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V(HCl) = 0.00250 ÷ 0.20 = 0.0125 dm³ = 12.5 cm³.",
                working: "V = 0.00250 / 0.20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12.5 cm³",
            commonErrors: [
              "Leaving the answer in dm³ or forgetting to convert cm³ to dm³.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe how to prepare insoluble lead(II) iodide by precipitation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Precipitation",
                statement:
                  "Mix soluble solutions containing Pb²⁺ and I⁻ ions, then filter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Choose soluble lead and iodide salts, e.g. Pb(NO₃)₂ and KI.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mix the solutions in a beaker or flask.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Filter off the yellow PbI₂ precipitate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wash with distilled water and dry the solid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mix Pb(NO₃)₂(aq) and KI(aq); PbI₂ precipitates as a yellow solid, which is filtered, washed and dried.",
            commonErrors: [
              "Using an insoluble reactant — precipitation needs soluble starting solutions.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is excess insoluble solid added when preparing a salt from an acid and an insoluble base?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To change the salt formed" },
              { id: "b", text: "To increase the mass of crystals" },
              { id: "c", text: "To ensure all the acid reacts" },
              { id: "d", text: "To make the reaction faster" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Excess reactant",
                statement:
                  "Excess insoluble base drives the reaction to completion and is removed later.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The acid is the limiting reactant and must be completely consumed.",
                working: "\\text{excess base ensures completion}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** To ensure all the acid reacts",
            commonErrors: [
              "Saying excess is needed to make more salt — the acid limits the product.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why insoluble salts are usually purer after precipitation than soluble salts prepared by evaporation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Salt purity",
                statement:
                  "Precipitation removes the product as a solid while soluble impurities stay in solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The insoluble salt is separated directly from the solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Soluble impurities remain dissolved in the mother liquor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Washing removes surface ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaporation can leave dissolved impurities in crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Precipitation separates the insoluble salt from soluble impurities in solution, and washing removes remaining surface ions; evaporation retains dissolved impurities in the crystals.",
            commonErrors: [
              "Claiming all salts are equally pure without considering separation.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Plan a method to prepare pure copper(II) sulfate crystals from copper(II) oxide and sulfuric acid.",
          parts: [
            {
              label: "a",
              prompt: "State the reactants and why excess solid is used.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the reaction and filtration steps.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe how pure crystals are obtained.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Salt preparation",
                statement:
                  "Acid + insoluble base → salt + water; filter excess, crystallise filtrate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CuO and dilute H₂SO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Excess CuO ensures all acid reacts.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Warm the acid and add CuO until no more dissolves.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Filter off unreacted CuO.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Collect the blue filtrate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat to evaporate some water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cool to crystallise CuSO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Filter and dry the crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) CuO + H₂SO₄, excess CuO (b) warm, react, filter (c) evaporate, crystallise, filter",
            commonErrors: [
              "In (b) using a soluble base such as NaOH, which requires titration instead.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which salt is prepared by precipitation from aqueous solutions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NH₄Cl" },
              { id: "b", text: "AgCl" },
              { id: "c", text: "KNO₃" },
              { id: "d", text: "NaCl" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solubility",
                statement:
                  "Silver chloride is insoluble and forms by precipitation.",
              },
            ],
            steps: [
              {
                reasoning: "AgCl is insoluble in water.",
                working: "\\text{AgCl}(s)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** AgCl",
            commonErrors: [
              "Choosing NaCl — it is soluble and made by crystallisation.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why titration is not a suitable method for preparing an insoluble salt.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Titration",
                statement:
                  "Titration finds exact volumes for soluble products.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An insoluble salt is not dissolved in the final solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "There are no soluble crystals to crystallise from the filtrate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Titration is used to obtain exact volumes for soluble salts; an insoluble salt precipitates and is collected by filtration instead.",
            commonErrors: [
              "Saying titration cannot measure volume — it can, but not for insoluble products.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the amount, in moles, of NaCl in 0.50 dm³ of 0.20 mol/dm³ NaCl solution.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amount of substance",
                statement: "n = cV with V in dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Convert 0.50 dm³ is already in dm³; apply n = cV.",
                working: "n = 0.20 \\times 0.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = 0.10 mol.",
                working: "0.20 \\times 0.50 = 0.10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.10 mol",
            commonErrors: ["Using 500 cm³ without converting to dm³."],
          },
        },
        {
          id: "ciecy-u7-salts-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare three methods for preparing salts and state when each is used.",
          parts: [
            {
              label: "a",
              prompt: "Describe acid + alkali preparation.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe acid + excess insoluble base or metal preparation.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe precipitation preparation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Salt methods",
                statement:
                  "Soluble salts: titration or excess reactant + crystallisation; insoluble salts: precipitation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Titrate acid with alkali to endpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Repeat without indicator and crystallise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Used for soluble salts such as NaCl.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add excess metal/base to warm acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Filter excess and crystallise filtrate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Used for salts such as CuSO₄.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Mix two soluble solutions containing needed ions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Filter, wash and dry the precipitate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Used for insoluble salts such as BaSO₄.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) titrate acid+alkali then crystallise (b) excess solid+acid, filter, crystallise (c) mix solutions, precipitate, filter",
            commonErrors: [
              "In (c) heating the mixture to dryness — insoluble salts are filtered.",
            ],
          },
        },
        {
          id: "ciecy-u7-salts-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the four routes to preparing salts. A student wants to prepare pure, dry crystals of sodium chloride. Which route should they use and why? Describe the steps.",
          figure: saltPrepFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Salt preparation",
                statement:
                  "Soluble salts are made by reacting an acid with a suitable reactant, then crystallising the solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NaCl is soluble — cannot use precipitation; must crystallise from solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Best route: acid + alkali (HCl + NaOH) titrated to the endpoint — exact stoichiometric amounts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaporate some water, cool to crystallise, filter and dry the NaCl crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Use acid + alkali: titrate HCl with NaOH to the endpoint, evaporate partially, crystallise, then filter and dry.",
            commonErrors: [
              "Choosing the precipitation route — that is for insoluble salts only.",
              "Boiling to complete dryness — destroys the crystals; partial evaporation then cooling is needed.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u7-acids-salts-notes",
      title: "Acids, bases and salts — revision notes",
      summary:
        "pH scale, neutralisation, soluble vs insoluble salt preparation.",
      sections: [
        {
          heading: "Key facts",
          body: "Acid pH<7 (H⁺), alkali pH>7 (OH⁻). Neutralisation: acid+base→salt+water. Soluble salts: titration (acid+alkali), excess metal/base + filter. Insoluble: precipitation + filter.",
        },
        {
          heading: "Exam technique",
          body: "- pH is logarithmic — each unit is 10× difference.\n- Soluble salt needs crystallisation; insoluble needs filtration.",
        },
      ],
    },
  ],
};
