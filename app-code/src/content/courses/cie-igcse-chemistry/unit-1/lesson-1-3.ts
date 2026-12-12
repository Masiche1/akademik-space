import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  filtrationFigure,
  crystallisationFigure,
  distillationFigure,
  chromatographyFigure,
} from "../figures.ts";

export const lesson113: Lesson = {
  id: "ciecy-u1-lesson-1-3",
  code: "1-3",
  title: "Separating Mixtures",
  goal: "I CAN choose and describe methods for separating mixtures: filtration, crystallisation, distillation and chromatography.",
  standards: ["0654 1.3"],
  vocabulary: [
    {
      term: "Filtration",
      definition: "Separating insoluble solid from liquid using filter paper.",
    },
    {
      term: "Crystallisation",
      definition: "Obtaining pure solid by evaporating solvent from solution.",
    },
    {
      term: "Simple distillation",
      definition:
        "Separating a solvent from a dissolved solid by boiling and condensing.",
    },
    {
      term: "Fractional distillation",
      definition:
        "Separating liquids with different boiling points using a fractionating column.",
    },
    {
      term: "Chromatography",
      definition:
        "Separating dissolved substances by different rates of movement through a medium.",
    },
    {
      term: "Rf value",
      definition:
        "Ratio of distance moved by substance to distance moved by solvent front.",
    },
    { term: "Evaporation", definition: "Removing liquid solvent by heating." },
    { term: "Residue", definition: "Insoluble solid left on filter paper." },
  ],
  concepts: [
    {
      id: "ciecy-u1-separating-methods",
      title: "Filtration, crystallisation and distillation",
      skill: "Choose the correct separation method for a given mixture.",
      lesson: {
        sections: [
          {
            heading: "Choosing a method",
            figure: acctTable(
              ["Mixture", "Method", "What is recovered"],
              [
                [
                  "Insoluble solid + liquid",
                  "Filtration",
                  "Residue (solid) + filtrate",
                ],
                [
                  "Dissolved solid + liquid",
                  "Crystallisation or simple distillation",
                  "Crystals or pure liquid",
                ],
                [
                  "Two miscible liquids",
                  "Fractional distillation",
                  "Fractions by boiling point",
                ],
                [
                  "Coloured dissolved substances",
                  "Chromatography",
                  "Separated spots",
                ],
              ],
              {
                caption: "Match the separation method to the type of mixture.",
              },
            ),
            body: "| Mixture | Method |\n|---|---|\n| Insoluble solid + liquid | Filtration |\n| Dissolved solid + liquid (recover solid) | Crystallisation |\n| Dissolved solid + liquid (recover liquid) | Simple distillation |\n| Two miscible liquids | Fractional distillation |\n| Coloured dissolved substances | Chromatography |",
          },
          {
            heading: "Filtration and crystallisation",
            figure: filtrationFigure(),
            body: "**Filtration**: insoluble residue stays on filter paper; filtrate passes through.\n**Crystallisation**: heat solution → evaporate some solvent → cool → crystals form → filter and dry. Works because solubility decreases on cooling.",
          },
          {
            heading: "Distillation",
            figure: distillationFigure(),
            body: "**Simple**: boil solution → vapour condenses in cooler → pure liquid solvent collected.\n**Fractional**: fractionating column lets vapours separate by boiling point; each fraction condenses at its own temperature. Used to separate crude oil and air gases.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How would you obtain pure water from salty water?",
          figure: distillationFigure({
            caption:
              "Simple distillation: only the water evaporates and condenses — the salt stays behind.",
          }),
          solution:
            "Simple distillation: heat salty water, water vapour condenses as pure water (distillate); salt remains as residue.",
        },
      },
      questions: [
        {
          id: "ciecy-u1-separating-methods-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method separates an insoluble solid from a liquid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Filtration" },
              { id: "b", text: "Distillation" },
              { id: "c", text: "Chromatography" },
              { id: "d", text: "Crystallisation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Filtration",
                statement: "Insoluble solid + liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{filtration}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Filtration",
            commonErrors: [
              "Crystallisation recovers dissolved solids, not insoluble.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish simple from fractional distillation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Distillation",
                statement:
                  "Simple: solvent from solution. Fractional: liquids with different b.p.",
              },
            ],
            steps: [
              {
                reasoning: "Simple distillation use.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fractional distillation use.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Simple distillation separates a solvent from a dissolved solid; fractional distillation separates two or more miscible liquids with different boiling points using a fractionating column.",
            commonErrors: [
              "Saying fractional needs a solid — it separates liquids.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how you would obtain dry crystals of copper(II) sulfate from a solution containing sand.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Separation scheme",
                statement:
                  "Filter insoluble, then crystallise dissolved solid.",
              },
            ],
            steps: [
              {
                reasoning: "Filter to remove insoluble sand.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heat filtrate to evaporate water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cool to crystallise CuSO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Filter and dry crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Filter off sand → heat filtrate to evaporate water → cool → filter and dry copper(II) sulfate crystals.",
            commonErrors: [
              "Skipping filtration — sand would contaminate crystals.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how fractional distillation separates crude oil into fractions.",
          figure: distillationFigure({
            caption:
              "A fractionating column lets vapours condense at different heights — each fraction has its own boiling range.",
          }),
          parts: [
            { label: "a", prompt: "Describe the apparatus.", marks: 3 },
            { label: "b", prompt: "Explain how fractions separate.", marks: 3 },
            {
              label: "c",
              prompt:
                "State two properties of fractions that change across the range.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fractional distillation",
                statement:
                  "Heat crude oil; vapours condense at different heights by boiling point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fractionating column + condenser.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Crude oil heated at bottom.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Collection outlets at different heights.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vapours rise; lower b.p. rises higher.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Each condenses where column cool enough.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Collected as separate fractions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Boiling point increases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Viscosity increases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Flammability decreases (or chain length increases).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) column+condenser+outlets (b) vapours condense by b.p. height (c) b.p./viscosity up, flammability down",
            commonErrors: ["In (c) not giving two properties."],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method would be used to obtain pure water from salty water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chromatography" },
              { id: "b", text: "Simple distillation" },
              { id: "c", text: "Filtration" },
              { id: "d", text: "Crystallisation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Distillation",
                statement:
                  "Recover the liquid solvent by boiling and condensing.",
              },
            ],
            steps: [
              {
                reasoning: "Want the liquid (water), not the solid.",
                working: "\\text{distillation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Simple distillation",
            commonErrors: [
              "Choosing crystallisation — that recovers the dissolved solid, not the liquid.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In filtration, what is the name given to the insoluble solid left on the filter paper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Precipitate" },
              { id: "b", text: "Distillate" },
              { id: "c", text: "Residue" },
              { id: "d", text: "Filtrate" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Residue",
                statement: "Insoluble solid left on filter paper.",
              },
            ],
            steps: [
              {
                reasoning: "Recall term.",
                working: "\\text{residue}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Residue",
            commonErrors: ["Filtrate is the liquid that passes through."],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which mixture would be separated by fractional distillation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sand in water" },
              { id: "b", text: "Ethanol mixed with water" },
              { id: "c", text: "Iron filings in water" },
              { id: "d", text: "Salt dissolved in water" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fractional distillation",
                statement:
                  "Separates miscible liquids with different boiling points.",
              },
            ],
            steps: [
              {
                reasoning: "Two liquids, different b.p.",
                working: "\\text{ethanol/water}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Ethanol mixed with water",
            commonErrors: [
              "Salt solution needs distillation/crystallisation, not fractional.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why the solution is cooled before filtering during crystallisation.",
          figure: crystallisationFigure({
            caption:
              "Evaporate part of the solvent, cool, then filter off the crystals.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Crystallisation",
                statement: "Solubility decreases on cooling, so crystals form.",
              },
            ],
            steps: [
              {
                reasoning: "Hot solution holds more dissolved solid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cooling lowers solubility → crystals precipitate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Cooling reduces the solubility of the dissolved solid, so it comes out of solution and forms crystals that can be filtered off.",
            commonErrors: [
              "Saying crystals form because of evaporation — evaporation happens during heating.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "100 cm³ of a solution contains 5.0 g of dissolved solid. State the mass of dissolved solid in 250 cm³ of the same solution.",
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 12.5, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concentration",
                statement:
                  "Same solution → same concentration; mass scales with volume.",
              },
            ],
            steps: [
              {
                reasoning: "Concentration = 5.0/100 = 0.05 g per cm³.",
                working: "\\frac{5.0}{100} = 0.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = 0.05 × 250 = 12.5 g.",
                working: "0.05 \\times 250 = 12.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12.5 g",
            commonErrors: [
              "Multiplying 5 × 250 directly — must find concentration first.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how fractional distillation separates a mixture of two miscible liquids with different boiling points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fractional distillation",
                statement:
                  "Vapours rise through the column and condense at heights matching their boiling points.",
              },
            ],
            steps: [
              {
                reasoning: "Mixture is heated; both liquids vaporise.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The liquid with lower boiling point rises higher before condensing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each fraction condenses at a different height and is collected separately.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The mixture is heated so both liquids vaporise; vapours rise through the fractionating column where temperature falls with height, so each liquid condenses at the height matching its boiling point and is collected as a separate fraction.",
            commonErrors: [
              "Saying the liquids separate because of colour or density — it is boiling point.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are the crystals washed with a little cold solvent after crystallisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To remove impurities and mother liquor" },
              { id: "b", text: "To dissolve more of the solid" },
              { id: "c", text: "To increase the yield" },
              { id: "d", text: "To make the crystals bigger" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Washing crystals",
                statement:
                  "Removes adhering mother liquor and impurities without dissolving much product.",
              },
            ],
            steps: [
              {
                reasoning: "Cold solvent dissolves little product.",
                working: "\\text{wash}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To remove impurities and mother liquor",
            commonErrors: [
              "Hot solvent would dissolve the crystals — cold is used to avoid losses.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A student evaporates 80 cm³ of solution until 20 cm³ remains before cooling to crystallise. What percentage of the solution has been evaporated?",
          response: {
            type: "numeric",
            parts: [{ label: "percentage", answer: 75, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Percentage",
                statement:
                  "Evaporated fraction = (lost volume / initial volume) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Evaporated volume = 80 − 20 = 60 cm³.",
                working: "80 - 20 = 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage = (60/80) × 100 = 75%.",
                working: "\\frac{60}{80} \\times 100 = 75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "75%",
            commonErrors: [
              "Using 20/80 = 25% — that is what remains, not what evaporated.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A beaker contains 250 cm³ of salt solution. During simple distillation 150 cm³ of water is collected. State the volume of water remaining in the beaker.",
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 100, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Distillation",
                statement:
                  "Pure water is collected as distillate; solution volume decreases.",
              },
            ],
            steps: [
              {
                reasoning: "Remaining = 250 − 150.",
                working: "250 - 150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "100 cm³ remains (salt stays behind).",
                working: "250 - 150 = 100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 cm³",
            commonErrors: [
              "Answering 150 — that is the distillate collected, not what remains.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In simple distillation, what is the name of the pure liquid collected after condensation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fraction" },
              { id: "b", text: "Filtrate" },
              { id: "c", text: "Residue" },
              { id: "d", text: "Distillate" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Distillate",
                statement: "Pure liquid collected after condensation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall term.",
                working: "\\text{distillate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Distillate",
            commonErrors: ["Residue is the solid left behind."],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A mixture contains wet sand and dissolved salt. Describe how to obtain dry sand.",
          figure: filtrationFigure({
            caption:
              "First remove the insoluble sand by filtration, then dry the residue.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Separation scheme",
                statement:
                  "Dissolve salt in water, then filter off sand and dry it.",
              },
            ],
            steps: [
              {
                reasoning: "Add water and stir so salt dissolves.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Filter — sand is insoluble and remains as residue.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wash and dry the residue to obtain dry sand.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add water and stir so the salt dissolves; filter the mixture — the sand remains on the filter paper as residue; wash with distilled water and dry it to obtain dry sand.",
            commonErrors: [
              "Trying to distil — that would recover water, not dry sand.",
            ],
          },
        },
        {
          id: "ciecy-u1-separating-methods-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A mixture contains iron filings, sand and sodium chloride. Describe a method to separate all three components.",
          parts: [
            { label: "a", prompt: "Separate the iron filings.", marks: 2 },
            {
              label: "b",
              prompt: "Separate the sand from the salt solution.",
              marks: 2,
            },
            { label: "c", prompt: "Recover the sodium chloride.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Separation scheme",
                statement:
                  "Magnetism for iron; dissolve/filter for sand; evaporate/crystallise for salt.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use a magnet to attract and remove iron filings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Iron is magnetic; sand and salt are not.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Add water and stir — salt dissolves, sand does not.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Filter — sand remains as residue.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Evaporate some water and cool to crystallise, or evaporate to dryness.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Collect and dry sodium chloride crystals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) magnet removes iron (b) dissolve salt, filter off sand (c) crystallise/evaporate to recover NaCl",
            commonErrors: [
              "Skipping the dissolving step — sand and salt cannot be separated directly.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u1-chromatography",
      title: "Chromatography",
      skill: "Describe paper chromatography and calculate Rf values.",
      lesson: {
        sections: [
          {
            heading: "How it works",
            figure: chromatographyFigure(),
            body: "A sample is spotted near the base of chromatography paper. Solvent rises by capillary action, carrying dissolved substances at different rates depending on their solubility and attraction to the paper. Each substance forms a separate **spot**.",
          },
          {
            heading: "Rf value",
            figure: chromatographyFigure({
              caption:
                "Rf = distance moved by spot ÷ distance moved by solvent front, both measured from the baseline.",
            }),
            body: "**Rf = distance moved by spot ÷ distance moved by solvent front** (both measured from the baseline). Rf is constant for a substance in a given solvent — used to identify unknowns.",
          },
          {
            heading: "Uses",
            figure: acctTable(
              ["Use", "How chromatography helps"],
              [
                [
                  "Identify dyes and inks",
                  "Compare Rf values with known samples",
                ],
                ["Check purity", "Pure substance gives a single spot"],
                [
                  "Separate biomolecules",
                  "Amino acids and sugars separate by size/solubility",
                ],
              ],
              { caption: "Chromatography is a powerful analytical tool." },
            ),
            body: "Identify coloured substances (inks, food dyes), check purity, separate amino acids and sugars.",
          },
        ],
        keyFormulas: [
          {
            name: "Rf value",
            statement:
              "$R_f = \\dfrac{\\text{distance moved by spot}}{\\text{distance moved by solvent front}}$",
          },
        ],
        workedExample: {
          problem:
            "A spot moves 3.2 cm and the solvent front moves 8.0 cm. Calculate Rf.",
          figure: chromatographyFigure({
            caption:
              "Rf = 3.2 ÷ 8.0 = 0.40 — a constant for that substance in that solvent.",
          }),
          solution: "Rf = 3.2/8.0 = 0.40.",
        },
      },
      questions: [
        {
          id: "ciecy-u1-chromatography-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the Rf value measure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Spot distance ÷ solvent front distance" },
              { id: "b", text: "Solvent volume" },
              { id: "c", text: "Spot colour intensity" },
              { id: "d", text: "Paper length" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rf",
                statement: "Spot distance / solvent distance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "R_f = \\frac{d_{spot}}{d_{solvent}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Spot distance ÷ solvent front distance",
            commonErrors: ["Reversing numerator and denominator."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two reasons substances separate during chromatography.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromatography",
                statement: "Different solubility and adsorption to paper.",
              },
            ],
            steps: [
              {
                reasoning: "Different solubility in solvent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different attraction to paper.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Substances move at different rates because they have different solubilities in the solvent and different attractions to the chromatography paper.",
            commonErrors: [
              "Saying 'different colours' — colour is detection, not separation cause.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A substance travels 4.5 cm while the solvent front travels 9.0 cm. Calculate Rf and explain what it tells you.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rf",
                statement: "Rf = spot distance / solvent distance.",
              },
            ],
            steps: [
              {
                reasoning: "Rf = 4.5/9.0.",
                working: "R_f = \\frac{4.5}{9.0}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.5.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Rf identifies substance (constant for given solvent).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Rf = 0.50 — a constant identifier for that substance in that solvent, used to compare with known samples.",
            commonErrors: [
              "Giving Rf > 1 — spot can never move beyond solvent front.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to separate and identify the components of a black ink using paper chromatography.",
          figure: chromatographyFigure(),
          parts: [
            { label: "a", prompt: "Describe the procedure.", marks: 4 },
            { label: "b", prompt: "Explain how separation occurs.", marks: 2 },
            {
              label: "c",
              prompt: "Explain how components are identified.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chromatography",
                statement: "Spot ink, develop in solvent, measure Rf values.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Spot ink near base of paper.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Place in solvent (below spot).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solvent rises by capillary action.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Remove before solvent reaches top; dry.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Components dissolve and move at different rates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Form separate spots.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Measure spot and solvent distances.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Calculate Rf for each.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compare with known Rf values / run reference inks.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) spot→develop→dry (b) different rates→spots (c) Rf values→identify",
            commonErrors: ["In (a) letting solvent reach the top of paper."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the range of possible Rf values?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0 to 1" },
              { id: "b", text: "1 to 100" },
              { id: "c", text: "Any positive number" },
              { id: "d", text: "0 to 10" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rf range",
                statement:
                  "Spot never moves beyond solvent front, so 0 ≤ Rf ≤ 1.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "0 \\leq R_f \\leq 1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 0 to 1",
            commonErrors: ["Rf can equal 0 if the spot does not move."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A spot moves 2.4 cm and the solvent front moves 6.0 cm. Calculate the Rf value.",
          response: { type: "numeric", parts: [{ label: "Rf", answer: 0.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rf",
                statement:
                  "Rf = distance moved by spot ÷ distance moved by solvent front.",
              },
            ],
            steps: [
              {
                reasoning: "Rf = 2.4/6.0.",
                working: "R_f = \\frac{2.4}{6.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rf = 0.40.",
                working: "\\frac{2.4}{6.0} = 0.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.40",
            commonErrors: [
              "Reversing the ratio — gives 2.5, which is impossible.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "During a chromatography experiment a spot travels 5.6 cm while the solvent front travels 8.0 cm. State the Rf value of the substance.",
          response: { type: "numeric", parts: [{ label: "Rf", answer: 0.7 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rf",
                statement: "Rf = spot distance / solvent front distance.",
              },
            ],
            steps: [
              {
                reasoning: "Rf = 5.6/8.0.",
                working: "R_f = \\frac{5.6}{8.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rf = 0.70.",
                working: "\\frac{5.6}{8.0} = 0.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.70",
            commonErrors: ["Rf values are quoted to 2 decimal places."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In paper chromatography, what is the 'baseline'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The pencil line near the base where samples are spotted",
              },
              { id: "b", text: "The top edge of the paper" },
              { id: "c", text: "The solvent front" },
              { id: "d", text: "The bottom of the solvent" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Baseline",
                statement:
                  "Starting line for spots; all distances measured from it.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{baseline}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** The pencil line near the base where samples are spotted",
            commonErrors: [
              "The solvent front is the moving boundary of the solvent, not the baseline.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why a pencil (not a pen) is used to draw the baseline in chromatography.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pencil baseline",
                statement:
                  "Ink would dissolve in the solvent and appear as an extra spot.",
              },
            ],
            steps: [
              {
                reasoning: "Pencil marks are insoluble graphite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pen ink would dissolve and move, giving false spots.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pencil marks are made of insoluble graphite; pen ink would dissolve in the solvent and travel up the paper as an extra spot, interfering with the results.",
            commonErrors: [
              "Saying pencil is 'clearer' — the reason is solubility.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain two precautions that must be taken when running a paper chromatography experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chromatography precautions",
                statement:
                  "Spot below solvent level; remove before solvent reaches top.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Baseline/spots must stay above the solvent surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remove paper before solvent reaches the top edge.",
                marks: 1,
                markCode: "M",
              },
              {
                reason2: "",
                reasoning:
                  "Keep solvent level constant / seal container for fair comparison.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Keep the spots above the solvent level so only solvent rises (not the sample); remove the paper before the solvent reaches the top; keep the solvent depth the same for all runs.",
            commonErrors: [
              "Letting the solvent reach the top — spots cannot be measured beyond it.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A student compares the Rf value of an unknown dye with values for known dyes run in the same solvent. What is the purpose of this comparison?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To identify the dye" },
              { id: "b", text: "To measure the dye's colour intensity" },
              { id: "c", text: "To measure the paper's length" },
              { id: "d", text: "To calculate the solvent volume" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rf identification",
                statement:
                  "Rf is constant for a substance in a given solvent — used for identification.",
              },
            ],
            steps: [
              {
                reasoning: "Matching Rf identifies substance.",
                working: "R_f \\to \\text{identity}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To identify the dye",
            commonErrors: ["Rf does not depend on amount of sample spotted."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A dye spot travels 4.2 cm and the solvent front travels 7.0 cm in one experiment. In a second experiment under identical conditions a known dye gives Rf = 0.60. Does the unknown dye match the known dye? Justify your answer.",
          response: { type: "numeric", parts: [{ label: "Rf", answer: 0.6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rf",
                statement: "Rf = spot distance / solvent front distance.",
              },
            ],
            steps: [
              {
                reasoning: "Rf = 4.2/7.0 = 0.60.",
                working: "R_f = \\frac{4.2}{7.0} = 0.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Matches known Rf = 0.60 → same dye likely.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Rf = 0.60 — yes, it matches the known dye under identical conditions",
            commonErrors: [
              "Rf is only comparable when solvent and conditions are identical.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of chromatography in the laboratory.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chromatography uses",
                statement:
                  "Identify substances, check purity, separate mixtures.",
              },
            ],
            steps: [
              { reasoning: "Any valid use stated.", marks: 1, markCode: "M" },
              { reasoning: "Second distinct use.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Identifying coloured substances (e.g. inks, food dyes) by comparing Rf values; checking purity of a substance; separating amino acids or sugars.",
            commonErrors: ["Repeating the same use twice."],
          },
        },
        {
          id: "ciecy-u1-chromatography-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How does the solvent move up the chromatography paper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "By capillary action" },
              { id: "b", text: "By evaporation" },
              { id: "c", text: "By diffusion only" },
              { id: "d", text: "By gravity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Capillary action",
                statement: "Solvent rises through paper fibres.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{capillary}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** By capillary action",
            commonErrors: [
              "It is not pumped or evaporated — capillary action draws it up.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why the choice of solvent affects the Rf value of a substance in chromatography.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solvent effect",
                statement:
                  "Rf depends on solubility of substance in that solvent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A more soluble substance travels further with the solvent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Different solvent → different solubility → different Rf.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rf is only valid for a stated solvent system.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A substance that is more soluble in the solvent is carried further up the paper, giving a higher Rf; changing the solvent changes the solubility and therefore the Rf value, so Rf values are only comparable within the same solvent system.",
            commonErrors: [
              "Saying Rf is the same for all solvents — it is solvent-dependent.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two samples of ink are analysed by paper chromatography. Sample X gives two spots with Rf 0.30 and 0.75; sample Y gives two spots with Rf 0.30 and 0.60. Explain what this shows about the two inks.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rf comparison",
                statement:
                  "Matching Rf values indicate the same substances; extra/different spots indicate different composition.",
              },
            ],
            steps: [
              {
                reasoning: "Both inks contain a component with Rf 0.30.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second components differ: 0.75 vs 0.60 → different substances.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each ink has two components (two spots).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude inks are different mixtures sharing one component.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both inks contain two coloured components; they share the component with Rf 0.30 but their second components differ (0.75 vs 0.60), so the inks are different mixtures that happen to contain one common dye.",
            commonErrors: [
              "Saying the inks are identical — the second Rf values differ.",
            ],
          },
        },
        {
          id: "ciecy-u1-chromatography-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a paper chromatogram of a black ink. Three coloured spots formed between the baseline and the solvent front. Study the figure and answer the questions.",
          figure: chromatographyFigure({
            caption:
              "Chromatogram of a black ink — the topmost spot travelled furthest.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromatography separation",
                statement:
                  "Substances with greater solubility in the solvent and weaker attraction to the paper travel further (higher Rf).",
              },
            ],
            steps: [
              {
                reasoning:
                  "The highest spot has the largest distance moved → highest Rf.",
                working: "R_f = \\frac{d_{\\text{spot}}}{d_{\\text{solvent}}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is the most soluble in the solvent / least attracted to the paper, so the solvent carries it furthest.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The lowest spot is least soluble / most attracted to the paper → smallest Rf.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The topmost spot has the highest Rf — that component is most soluble in the solvent (and/or least attracted to the paper); the lowest spot has the smallest Rf.",
            commonErrors: [
              "Thinking the spot nearest the solvent front moved least — it moved furthest.",
              "Confusing distance moved with spot size.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u1-separating-notes",
      title: "Separating mixtures — revision notes",
      summary:
        "Filtration, crystallisation, distillation, chromatography and Rf.",
      sections: [
        {
          heading: "Key facts",
          body: "Insoluble solid+liquid → filtration. Dissolved solid → crystallisation (solid) or simple distillation (liquid). Miscible liquids → fractional distillation. Coloured dissolved substances → chromatography. Rf = spot/solvent distance.",
        },
        {
          heading: "Exam technique",
          body: "- Match method to what you want to recover.\n- Rf always between 0 and 1.\n- Fractional distillation: vapours condense at heights matching boiling points.",
        },
      ],
    },
  ],
};
