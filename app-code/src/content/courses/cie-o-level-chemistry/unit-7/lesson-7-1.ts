import type { Lesson } from "../../../types.ts";
import {
  phScaleFigure,
  titrationApparatusFigure,
  energyProfileFigure,
  filtrationFigure,
  saltPrepFigure,
  compareTables,
  acctTable,
} from "../figures.ts";

export const lesson171: Lesson = {
  id: "olchem-u7-lesson-7-1",
  code: "7-1",
  title: "Acids, Bases and Salts",
  goal: "I CAN describe acids and bases, pH, neutralisation and the preparation of salts.",
  standards: ["5070 7.1", "5070 7.2", "5070 7.3"],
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
      id: "olchem-u7-acids-bases",
      title: "Acids, bases and pH",
      skill:
        "Describe acids and alkalis, interpret pH and explain neutralisation.",
      lesson: {
        sections: [
          {
            heading: "Acids vs alkalis",
            figure: phScaleFigure({
              caption:
                "pH scale: acids below 7 (H⁺ ions, litmus red), alkalis above 7 (OH⁻ ions, litmus blue).",
            }),
            body: "| | Acid | Alkali |\n|---|---|---|\n| pH | <7 | >7 |\n| Ions | H⁺ | OH⁻ |\n| Litmus | red | blue |\n| Examples | HCl, H₂SO₄ | NaOH, KOH |",
          },
          {
            heading: "Neutralisation",
            figure: energyProfileFigure({
              exo: true,
              reactantsLabel: "H⁺ + OH⁻",
              productsLabel: "H₂O",
              caption:
                "Neutralisation H⁺ + OH⁻ → H₂O is exothermic — energy is released to the surroundings.",
            }),
            body: "Acid + base → **salt + water**. Ionic equation: H⁺ + OH⁻ → H₂O. Exothermic. Used in antacids, soil treatment, wastewater.",
          },
          {
            heading: "pH measurement",
            figure: phScaleFigure({
              caption:
                "Indicators cover different pH ranges — universal indicator spans the whole scale; litmus only shows acid vs alkali.",
            }),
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
          figure: titrationApparatusFigure({
            caption:
              "HCl (acid) + NaOH (alkali) → NaCl (salt) + H₂O — measured accurately by titration.",
          }),
          solution: "HCl + NaOH → NaCl + H₂O (sodium chloride + water).",
        },
      },
      questions: [
        {
          id: "olchem-u7-acids-bases-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What pH range indicates an acidic solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Above 7" },
              { id: "b", text: "Exactly 7" },
              { id: "c", text: "Above 14" },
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
          id: "olchem-u7-acids-bases-q2",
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
          id: "olchem-u7-acids-bases-q3",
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
          id: "olchem-u7-acids-bases-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the preparation of a soluble salt by titration.",
          figure: titrationApparatusFigure({
            caption:
              "Titration apparatus: burette delivers titrant to the indicator + analyte in the flask.",
          }),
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
          id: "olchem-u7-acids-bases-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which indicator is colourless in acid and pink in alkali?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phenolphthalein" },
              { id: "b", text: "Methyl orange" },
              { id: "c", text: "Litmus" },
              { id: "d", text: "Universal indicator" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Indicators",
                statement: "Phenolphthalein: colourless→pink in alkali.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{phenolphthalein}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Phenolphthalein",
            commonErrors: ["Litmus is red/blue, not colourless/pink."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the pH of pure water at room temperature?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "14" },
              { id: "c", text: "1" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "pH",
                statement: "Pure water is neutral, pH 7.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "pH = 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 7",
            commonErrors: ["Thinking water is acidic or alkaline."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A solution has $[\\text{H}^+] = 1 \\times 10^{-4}$ mol/dm³. What is its pH?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "$pH = -\\log[\\text{H}^+]$",
              },
            ],
            steps: [
              {
                reasoning: "$-\\log(10^{-4}) = 4$.",
                working: "pH = -\\log(10^{-4}) = 4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering -4 instead of 4."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the ionic equation for neutralisation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ionic neutralisation",
                statement:
                  "$\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O}$",
              },
            ],
            steps: [
              { reasoning: "Reactants H⁺ and OH⁻.", marks: 1, markCode: "M" },
              { reasoning: "Product H₂O, balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "$\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O}$",
            commonErrors: ["Including spectator ions like Na⁺ and Cl⁻."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance is an alkali?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper(II) oxide" },
              { id: "b", text: "Sodium hydroxide" },
              { id: "c", text: "Hydrochloric acid" },
              { id: "d", text: "Carbon dioxide" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alkali",
                statement: "Soluble base producing OH⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NaOH soluble}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Sodium hydroxide",
            commonErrors: ["CuO is a base but insoluble — not an alkali."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the pH of $0.001$ mol/dm³ hydrochloric acid?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH of strong acid",
                statement: "Strong acid fully ionises: $[\\text{H}^+] = c$",
              },
            ],
            steps: [
              {
                reasoning: "$[\\text{H}^+] = 10^{-3}$, so $pH = 3$.",
                working: "pH = -\\log(10^{-3}) = 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Thinking dilute acid has pH near 7 — strong acid still fully ionises.",
            ],
          },
        },
        {
          id: "olchem-u7-acids-bases-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why neutralisation is exothermic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "Bond formation releases energy.",
              },
            ],
            steps: [
              {
                reasoning: "H⁺ and OH⁻ react to form H–O bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Bond formation releases energy as heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net energy released → exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "H⁺ and OH⁻ ions combine to form water; forming the new H–O bonds releases more energy than is needed to break the original bonds, so energy is released as heat — the reaction is exothermic.",
            commonErrors: [
              "Saying 'acids are hot' — it's bond energy, not temperature of reactants.",
            ],
          },
        },
        {
          id: "olchem-u7-acids-bases-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What colour does universal indicator show for a solution of pH 2?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue" },
              { id: "b", text: "Purple" },
              { id: "c", text: "Red/orange" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Universal indicator",
                statement: "Low pH = red/orange.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "pH 2 \\to \\text{red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Red/orange",
            commonErrors: ["Reversing the colour scale."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A solution of pH 4 and a solution of pH 6 are both acids. Compare their hydrogen ion concentrations.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "pH scale",
                statement: "Each pH unit = factor of 10 in $[\\text{H}^+]$.",
              },
            ],
            steps: [
              {
                reasoning: "pH difference = 2 units.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$10^2 = 100$ times more H⁺ in pH 4.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH 4 is the stronger acid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The pH 4 solution has $10^2 = 100$ times more H⁺ ions than the pH 6 solution — it is a stronger acid despite the small pH difference.",
            commonErrors: [
              "Saying only 'twice as acidic' — pH is logarithmic.",
            ],
          },
        },
        {
          id: "olchem-u7-acids-bases-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "An unknown colourless solution is tested to find out if it is acidic.",
          figure: phScaleFigure({
            caption:
              "Indicator colours across the pH scale — match the observed colour to find whether pH < 7.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Describe how litmus paper is used and what result indicates an acid.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe how universal indicator is used and what result indicates an acid.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State one limitation of each method.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Acid tests",
                statement: "Indicators change colour with pH.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Dip litmus paper into solution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Red colour = acid.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Add few drops universal indicator.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Colour matched to pH chart; <7 = acid.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Litmus only gives yes/no, no pH value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Universal indicator approximate, not exact.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) litmus turns red (b) UI colour matched to chart, pH<7 (c) litmus no pH value / UI approximate",
            commonErrors: [
              "In (c) saying indicators measure concentration precisely.",
            ],
          },
        },
        {
          id: "olchem-u7-acids-bases-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particle is responsible for the acidic properties of an acid in water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "OH⁻ ions" },
              { id: "b", text: "Cl₂ molecules" },
              { id: "c", text: "H⁺ ions" },
              { id: "d", text: "Na⁺ ions" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acid",
                statement: "Produces H⁺ ions in water.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H}^+",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** H⁺ ions",
            commonErrors: ["OH⁻ is the alkaline ion."],
          },
        },
        {
          id: "olchem-u7-acids-bases-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write balanced equations for the reactions of hydrochloric acid with calcium carbonate and with magnesium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acid reactions",
                statement:
                  "Acid + carbonate → salt + water + CO₂; acid + metal → salt + H₂.",
              },
            ],
            steps: [
              {
                reasoning: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mg + 2HCl → MgCl₂ + H₂.", marks: 1, markCode: "M" },
              { reasoning: "Both balanced.", marks: 1, markCode: "M" },
              { reasoning: "Both correct products.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂; Mg + 2HCl → MgCl₂ + H₂",
            commonErrors: ["Carbonate reaction missing CO₂ or water."],
          },
        },
      ],
    },
    {
      id: "olchem-u7-salts",
      title: "Salt preparation methods",
      skill: "Describe methods for preparing soluble and insoluble salts.",
      lesson: {
        sections: [
          {
            heading: "Soluble salts",
            figure: saltPrepFigure({
              caption:
                "Routes to soluble salts: titration for acid + alkali, excess reactant + filtration for acid + metal/carbonate.",
            }),
            body: "- **Acid + alkali**: titration (e.g. NaCl).\n- **Acid + metal**: add excess metal, filter (e.g. CuSO₄ from Cu + H₂SO₄).\n- **Acid + insoluble base/carbonate**: add excess solid until no more dissolves, filter (e.g. CuSO₄ from CuO + H₂SO₄).",
          },
          {
            heading: "Insoluble salts",
            figure: filtrationFigure({
              caption:
                "Precipitation: the insoluble salt is the residue caught on the filter paper; soluble ions pass through as filtrate.",
            }),
            body: "**Precipitation**: mix two solutions containing the ions → insoluble salt precipitates → filter, wash, dry. E.g. BaSO₄ from BaCl₂ + Na₂SO₄; PbI₂ from Pb(NO₃)₂ + KI.",
          },
          {
            heading: "Choosing method",
            figure: compareTables(
              {
                title: "Soluble salt",
                columns: ["Reactants", "Method", "Finish"],
                rows: [
                  ["acid + alkali", "titration", "crystallise"],
                  ["acid + metal", "excess metal, filter", "crystallise"],
                  [
                    "acid + insoluble base/carbonate",
                    "excess solid, filter",
                    "crystallise",
                  ],
                ],
              },
              {
                title: "Insoluble salt",
                columns: ["Reactants", "Method", "Finish"],
                rows: [["two solutions", "precipitation", "filter, wash, dry"]],
              },
              {
                caption:
                  "Soluble salts end with crystallisation; insoluble salts always end with filtration of the precipitate.",
              },
            ),
            body: "Soluble salt from acid+metal needs excess solid removed; from acid+alkali needs exact volumes (titration); insoluble always via precipitation.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How would you prepare insoluble barium sulfate?",
          figure: filtrationFigure({
            caption:
              "BaSO₄ precipitates from BaCl₂ + Na₂SO₄ and is collected as the residue on the filter paper.",
          }),
          solution:
            "Mix barium chloride and sodium sulfate solutions → BaSO₄ precipitates → filter, wash, dry.",
        },
      },
      questions: [
        {
          id: "olchem-u7-salts-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How are insoluble salts typically prepared?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Titration" },
              { id: "b", text: "Combustion" },
              { id: "c", text: "Precipitation" },
              { id: "d", text: "Evaporation only" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Precipitation",
            commonErrors: ["Saying titration — that's for soluble salts."],
          },
        },
        {
          id: "olchem-u7-salts-q2",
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
          id: "olchem-u7-salts-q3",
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
          id: "olchem-u7-salts-q4",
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
          id: "olchem-u7-salts-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which salt is typically prepared by precipitation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "KNO₃" },
              { id: "b", text: "CuSO₄" },
              { id: "c", text: "BaSO₄" },
              { id: "d", text: "NaCl" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Precipitation",
                statement: "Used for insoluble salts.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{BaSO}_4 \\text{ insoluble}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** BaSO₄",
            commonErrors: ["NaCl, CuSO₄ and KNO₃ are soluble."],
          },
        },
        {
          id: "olchem-u7-salts-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which method is used to prepare a soluble salt from an acid and an alkali?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Precipitation" },
              { id: "b", text: "Electrolysis" },
              { id: "c", text: "Titration" },
              { id: "d", text: "Filtration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Salt prep",
                statement: "Acid + alkali → titration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{titration}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Titration",
            commonErrors: ["Precipitation is for insoluble salts."],
          },
        },
        {
          id: "olchem-u7-salts-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$, calculate the moles of Na₂SO₄ produced from $4.0$ mol of NaOH.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 mol NaOH → 1 mol Na₂SO₄.",
              },
            ],
            steps: [
              {
                reasoning: "$4.0 \\times \\frac{1}{2} = 2.0$ mol.",
                working: "n = 4.0 \\times \\frac{1}{2} = 2.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2.0$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-salts-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{Pb(NO}_3\\text{)}_2 + 2\\text{KI} \\rightarrow \\text{PbI}_2 + 2\\text{KNO}_3$, calculate the moles of PbI₂ produced from $0.50$ mol of KI.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.25 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 mol KI → 1 mol PbI₂.",
              },
            ],
            steps: [
              {
                reasoning: "$0.50 \\times \\frac{1}{2} = 0.25$ mol.",
                working: "n(PbI_2) = 0.50 \\times \\frac{1}{2} = 0.25",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.25$ mol",
            commonErrors: ["Using a 1:1 ratio instead of 2:1."],
          },
        },
        {
          id: "olchem-u7-salts-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is excess insoluble solid added when preparing a salt from an acid and an insoluble base?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To speed up filtration" },
              { id: "b", text: "To increase the temperature" },
              { id: "c", text: "To make more salt" },
              { id: "d", text: "To ensure all the acid reacts" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Excess reactant",
                statement: "Ensures complete reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{excess} \\to \\text{complete}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** To ensure all the acid reacts",
            commonErrors: [
              "The excess is removed by filtration, not converted.",
            ],
          },
        },
        {
          id: "olchem-u7-salts-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $\\text{CuO} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{CuSO}_4 + \\text{H}_2\\text{O}$ (Mr CuO = 80, Mr CuSO₄ = 160), calculate the mass of CuSO₄ produced from $5.0$ g of CuO.",
          figure: acctTable(
            ["Species", "Moles", "Mr", "Mass / g"],
            [
              ["CuO", "5.0 ÷ 80 = 0.0625", "80", "5.0"],
              ["CuSO₄", "0.0625", "160", "?"],
            ],
            { caption: "1 mol CuO produces 1 mol CuSO₄." },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol CuO → 1 mol CuSO₄.",
              },
            ],
            steps: [
              {
                reasoning: "$n(CuO) = 5.0/80 = 0.0625$ mol.",
                working: "n = \\frac{5.0}{80} = 0.0625",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CuSO₄ = $0.0625 \\times 160 = 10$ g.",
                working: "m = 0.0625 \\times 160 = 10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$ g",
            commonErrors: ["Using Mr of CuO for the product."],
          },
        },
        {
          id: "olchem-u7-salts-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair of solutions would produce a precipitate when mixed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NaOH + HCl" },
              { id: "b", text: "NaCl + KNO₃" },
              { id: "c", text: "CuSO₄ + water" },
              { id: "d", text: "BaCl₂ + Na₂SO₄" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Precipitation",
                statement: "BaSO₄ is insoluble.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{BaSO}_4 \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** BaCl₂ + Na₂SO₄",
            commonErrors: ["NaOH + HCl gives soluble NaCl, not a precipitate."],
          },
        },
        {
          id: "olchem-u7-salts-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to prepare lead(II) iodide, an insoluble salt.",
          figure: filtrationFigure({
            caption:
              "Pb(NO₃)₂ + KI → yellow PbI₂ precipitate, collected on the filter paper.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Precipitation",
                statement: "Mix solutions → filter → wash → dry.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mix lead(II) nitrate and potassium iodide solutions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Yellow PbI₂ precipitate forms.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Filter the precipitate.", marks: 1, markCode: "M" },
              {
                reasoning: "Wash with distilled water and dry.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mix Pb(NO₃)₂ and KI solutions → yellow PbI₂ precipitates → filter, wash with distilled water and dry.",
            commonErrors: [
              "Trying to evaporate to dryness — the salt is insoluble.",
            ],
          },
        },
        {
          id: "olchem-u7-salts-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an insoluble salt?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CuSO₄" },
              { id: "b", text: "KNO₃" },
              { id: "c", text: "NaCl" },
              { id: "d", text: "BaSO₄" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solubility",
                statement: "BaSO₄ insoluble.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{BaSO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** BaSO₄",
            commonErrors: [
              "CuSO₄ is soluble despite containing a heavy metal.",
            ],
          },
        },
        {
          id: "olchem-u7-salts-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2$, calculate the moles of HCl needed to react with $0.40$ mol of CaCO₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol CaCO₃ → 2 mol HCl.",
              },
            ],
            steps: [
              {
                reasoning: "$0.40 \\times 2 = 0.80$ mol.",
                working: "n(HCl) = 0.40 \\times 2 = 0.8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.80$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-salts-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why titration is used rather than excess alkali when preparing NaCl from HCl and NaOH.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Salt prep",
                statement: "Exact volumes → pure product.",
              },
            ],
            steps: [
              {
                reasoning: "Titration measures exact volumes to the endpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No excess alkali remains to be removed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Gives a purer salt.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Titration measures the exact volumes needed for complete neutralisation, so no excess reactant remains and the salt obtained after crystallisation is pure.",
            commonErrors: ["Saying titration is faster — it is about purity."],
          },
        },
        {
          id: "olchem-u7-salts-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare the methods used to prepare soluble and insoluble salts.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe preparing a soluble salt using acid and excess metal.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe preparing an insoluble salt by precipitation.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why insoluble salts cannot be prepared by evaporation to dryness.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Salt methods",
                statement:
                  "Soluble: react, filter excess, crystallise. Insoluble: precipitate, filter.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add excess metal to acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Filter off unreacted metal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaporate filtrate to crystallise.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Mix two solutions containing the ions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Insoluble salt precipitates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Filter, wash and dry.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Insoluble salt would not dissolve in the first place.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Must be separated by filtration instead.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) acid+excess metal→filter→crystallise (b) mix solutions→ppt→filter/wash/dry (c) insoluble can't be in solution",
            commonErrors: [
              "In (c) thinking evaporation works for insoluble salts.",
            ],
          },
        },
        {
          id: "cieolc-u7-salts-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "25.0 cm³ of sodium hydroxide solution was titrated with 0.100 mol/dm³ hydrochloric acid (1:1 reaction). The burette readings are shown. Calculate the concentration of the sodium hydroxide solution.",
          figure: acctTable(
            [
              "Trial",
              "Initial reading / cm³",
              "Final reading / cm³",
              "Titre / cm³",
            ],
            [
              ["Rough", "0.00", "25.10", "25.10"],
              ["1", "0.00", "24.40", "24.40"],
              ["2", "0.00", "24.50", "24.50"],
            ],
            {
              title: "Burette readings — HCl into NaOH + indicator",
              caption:
                "Use only the two concordant titres (within 0.10 cm³) to find the mean titre.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "mean titre", answer: 24.45, unit: "cm³" },
              {
                label: "NaOH concentration",
                answer: 0.0978,
                unit: "mol/dm³",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration calculation",
                statement:
                  "n = cV; at the endpoint moles of acid = moles of alkali (1:1).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Titres 24.40 and 24.50 cm³ are concordant; ignore the rough titre.",
                working: "\\frac{24.40 + 24.50}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean titre = 24.45 cm³.",
                working: "V = 24.45\\ \\text{cm}^3 = 0.02445\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Moles of HCl = cV = 0.100 × 0.02445; 1:1 so same moles of NaOH.",
                working:
                  "n = 0.100 \\times 0.02445 = 2.445 \\times 10^{-3}\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(NaOH) = n/V = 2.445×10⁻³ ÷ 0.0250.",
                working:
                  "c = \\frac{2.445 \\times 10^{-3}}{0.0250} = 0.0978\\ \\text{mol dm}^{-3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean titre 24.45 cm³; [NaOH] = 0.0978 mol/dm³",
            commonErrors: [
              "Including the rough titre in the mean.",
              "Using 25.0 cm³ as the titre instead of the mean burette reading.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u7-acids-salts-notes",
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
