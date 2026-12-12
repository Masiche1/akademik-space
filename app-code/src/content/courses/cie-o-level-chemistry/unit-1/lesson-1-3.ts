import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
  filtrationFigure,
  crystallisationFigure,
  distillationFigure,
  chromatographyFigure,
} from "../figures.ts";

export const lesson113: Lesson = {
  id: "olchem-u1-lesson-1-3",
  code: "1-3",
  title: "Separating Mixtures",
  goal: "I CAN choose and describe methods for separating mixtures: filtration, crystallisation, distillation and chromatography.",
  standards: ["5070 1.3"],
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
      id: "olchem-u1-separating-methods",
      title: "Filtration, crystallisation and distillation",
      skill: "Choose the correct separation method for a given mixture.",
      lesson: {
        sections: [
          {
            heading: "Choosing a method",
            figure: acctTable(
              ["Mixture", "Method"],
              [
                ["Insoluble solid + liquid", "Filtration"],
                ["Dissolved solid + liquid (recover solid)", "Crystallisation"],
                [
                  "Dissolved solid + liquid (recover liquid)",
                  "Simple distillation",
                ],
                ["Two miscible liquids", "Fractional distillation"],
                ["Coloured dissolved substances", "Chromatography"],
              ],
              {
                caption:
                  "Match the separation method to the mixture and what you want to recover.",
              },
            ),
            body: "| Mixture | Method |\n|---|---|\n| Insoluble solid + liquid | Filtration |\n| Dissolved solid + liquid (recover solid) | Crystallisation |\n| Dissolved solid + liquid (recover liquid) | Simple distillation |\n| Two miscible liquids | Fractional distillation |\n| Coloured dissolved substances | Chromatography |",
          },
          {
            heading: "Filtration and crystallisation",
            figure: filtrationFigure({
              caption:
                "Filtration: the insoluble residue stays on the filter paper while the filtrate passes through. Crystallisation then recovers any dissolved solid by evaporation and cooling.",
            }),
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
              "Simple distillation of salty water: water vapour condenses in the condenser and collects as pure distillate; the salt stays in the flask.",
          }),
          solution:
            "Simple distillation: heat salty water, water vapour condenses as pure water (distillate); salt remains as residue.",
        },
      },
      questions: [
        {
          id: "olchem-u1-separating-methods-q1",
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
          id: "olchem-u1-separating-methods-q2",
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
          id: "olchem-u1-separating-methods-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how you would obtain dry crystals of copper(II) sulfate from a solution containing sand.",
          figure: processFigure(
            [
              {
                title: "Filter",
                subtitle: "sand = residue, filtrate passes",
                icon: "flask",
              },
              {
                title: "Evaporate",
                subtitle: "heat to remove some water",
                icon: "droplets",
              },
              {
                title: "Cool",
                subtitle: "CuSO₄ crystals form",
                icon: "flask-conical",
              },
              {
                title: "Filter & dry",
                subtitle: "wash and dry crystals",
                icon: "atom",
              },
            ],
            {
              layout: "row",
              caption:
                "Two-stage separation: filter off the insoluble sand, then crystallise the dissolved CuSO₄.",
            },
          ),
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
          id: "olchem-u1-separating-methods-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how fractional distillation separates crude oil into fractions.",
          figure: distillationFigure({
            caption:
              "Fractional distillation: a fractionating column lets vapours condense at heights matching their boiling points, giving separate fractions.",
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
          id: "olchem-u1-separating-methods-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method is used to recover a dissolved solid from a solution as crystals?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fractional distillation" },
              { id: "b", text: "Filtration" },
              { id: "c", text: "Chromatography" },
              { id: "d", text: "Crystallisation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Crystallisation",
                statement: "Recovers dissolved solid as crystals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{crystallisation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Crystallisation",
            commonErrors: [
              "Simple distillation recovers the liquid, not the solid.",
            ],
          },
        },
        {
          id: "olchem-u1-separating-methods-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two miscible liquids with different boiling points are separated by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Crystallisation" },
              { id: "b", text: "Fractional distillation" },
              { id: "c", text: "Filtration" },
              { id: "d", text: "Evaporation only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fractional distillation",
                statement: "Separates miscible liquids by boiling point.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fractional distillation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Fractional distillation",
            commonErrors: ["Simple distillation cannot separate two liquids."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In filtration, the liquid that passes through the filter paper is called the:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Distillate" },
              { id: "b", text: "Filtrate" },
              { id: "c", text: "Precipitate" },
              { id: "d", text: "Residue" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Filtrate",
                statement: "Liquid passing through filter paper.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{filtrate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Filtrate",
            commonErrors: ["Residue is the solid left on the paper."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A student evaporates 20 cm³ of water from 50 cm³ of a salt solution. What volume of solution remains?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaporation",
                statement: "Solvent volume decreases by amount evaporated.",
              },
            ],
            steps: [
              {
                reasoning: "50 − 20 = 30.",
                working: "50 - 20 = 30",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "30 cm³",
            commonErrors: ["Adding instead of subtracting."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the correct sequence for obtaining crystals by crystallisation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Heat to evaporate some solvent → cool → filter → dry",
              },
              { id: "b", text: "Cool → heat → evaporate → filter" },
              { id: "c", text: "Evaporate all solvent → cool → dissolve" },
              { id: "d", text: "Filter → cool → heat → evaporate" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Crystallisation",
                statement:
                  "Concentrate by evaporation, then cool to crystallise.",
              },
            ],
            steps: [
              {
                reasoning: "Recall sequence.",
                working:
                  "\\text{heat} \\to \\text{cool} \\to \\text{filter} \\to \\text{dry}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Heat to evaporate some solvent → cool → filter → dry",
            commonErrors: [
              "Evaporating ALL the solvent gives no crystals to filter.",
            ],
          },
        },
        {
          id: "olchem-u1-separating-methods-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Simple distillation of salt water is used to recover:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The salt" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Both equally" },
              { id: "d", text: "The water (as distillate)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simple distillation",
                statement: "Recovers the volatile solvent as distillate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{distillate} = \\text{pure water}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The water (as distillate)",
            commonErrors: ["The salt stays behind as residue."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how you would obtain pure water from salty water using simple distillation.",
          figure: distillationFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simple distillation",
                statement: "Boil → vapour → condense → collect distillate.",
              },
            ],
            steps: [
              {
                reasoning: "Heat salty water in a flask.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Water vapour passes into a condenser.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vapour condenses to pure liquid water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collect distillate; salt remains in flask.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heat the salty water → water vapour rises into a condenser → condenses as pure water → collect the distillate; the salt remains dissolved in the flask.",
            commonErrors: [
              "Forgetting the condenser or saying salt evaporates too.",
            ],
          },
        },
        {
          id: "olchem-u1-separating-methods-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the role of the fractionating column in fractional distillation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fractionating column",
                statement:
                  "Provides surface for vapours to condense and re-vaporise at different heights.",
              },
            ],
            steps: [
              {
                reasoning: "Vapours rise through the column.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature decreases with height.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each liquid condenses at the height matching its boiling point.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This separates liquids that simple distillation cannot.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The column provides a temperature gradient: vapours condense at the height where the temperature equals their boiling point, so each liquid is collected separately.",
            commonErrors: [
              "Saying it 'filters' the liquids — it's about condensation temperatures.",
            ],
          },
        },
        {
          id: "olchem-u1-separating-methods-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is the solution cooled during crystallisation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because solubility decreases on cooling so crystals form",
              },
              { id: "b", text: "To make the solvent freeze" },
              { id: "c", text: "To speed up evaporation" },
              { id: "d", text: "To dissolve more solid" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solubility",
                statement: "Solubility decreases on cooling → crystals form.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{cool} \\to \\text{crystals}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Because solubility decreases on cooling so crystals form",
            commonErrors: [
              "Cooling does not freeze the solvent in crystallisation.",
            ],
          },
        },
        {
          id: "olchem-u1-separating-methods-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two industrial uses of fractional distillation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fractional distillation uses",
                statement: "Crude oil refining; separating air gases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid use, e.g. refining crude oil into fractions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second use, e.g. separating liquid air into nitrogen and oxygen.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Refining crude oil into useful fractions (petrol, diesel, kerosene); separating air into nitrogen and oxygen.",
            commonErrors: ["Only one use given."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A mixture contains sand, dissolved salt and water.",
          parts: [
            {
              label: "a",
              prompt: "Describe how to remove the sand.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe how to recover the salt.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Describe how to obtain pure water from the remaining liquid.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Separation scheme",
                statement:
                  "Filter insoluble → crystallise dissolved → distil liquid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pour mixture through filter paper.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sand stays on paper as residue.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Salt solution passes through as filtrate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Heat filtrate to evaporate some water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cool to crystallise salt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Filter and dry crystals.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Simple distillation of remaining solution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Collect condensed pure water as distillate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) filter → sand residue (b) evaporate+cool→crystals (c) simple distillation→pure water",
            commonErrors: ["Trying to crystallise before removing sand."],
          },
        },
        {
          id: "olchem-u1-separating-methods-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a distillation, 120 cm³ of distillate is collected from 200 cm³ of a mixture. What volume of residue remains in the flask?",
          figure: distillationFigure({
            caption:
              "Distillation: 200 cm³ of mixture is boiled; 120 cm³ condenses as distillate and the rest remains as residue.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Distillation",
                statement: "Residue volume = initial − distillate.",
              },
            ],
            steps: [
              {
                reasoning: "200 − 120 = 80.",
                working: "200 - 120 = 80",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "80 cm³",
            commonErrors: ["Adding the volumes."],
          },
        },
      ],
    },
    {
      id: "olchem-u1-chromatography",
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
            figure: acctTable(
              ["Measurement", "Distance / cm"],
              [
                ["Spot moved", "3.2"],
                ["Solvent front moved", "8.0"],
                ["Rf = 3.2 ÷ 8.0", "0.40"],
              ],
              {
                caption:
                  "Rf = distance moved by spot ÷ distance moved by solvent front, both measured from the baseline.",
              },
            ),
            body: "**Rf = distance moved by spot ÷ distance moved by solvent front** (both measured from the baseline). Rf is constant for a substance in a given solvent — used to identify unknowns.",
          },
          {
            heading: "Uses",
            figure: processFigure(
              [
                {
                  title: "Identify dyes",
                  subtitle: "compare Rf with knowns",
                  icon: "flask",
                },
                {
                  title: "Check purity",
                  subtitle: "single spot = pure",
                  icon: "atom",
                },
                {
                  title: "Separate",
                  subtitle: "amino acids, sugars",
                  icon: "droplets",
                },
              ],
              {
                layout: "row",
                caption:
                  "Chromatography is used to identify and separate coloured dissolved substances.",
              },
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
          figure: acctTable(
            ["Measurement", "Distance / cm"],
            [
              ["Spot moved", "3.2"],
              ["Solvent front moved", "8.0"],
            ],
            { caption: "Both distances measured from the baseline." },
          ),
          solution: "Rf = 3.2/8.0 = 0.40.",
        },
      },
      questions: [
        {
          id: "olchem-u1-chromatography-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the Rf value measure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Spot colour intensity" },
              { id: "b", text: "Paper length" },
              { id: "c", text: "Solvent volume" },
              { id: "d", text: "Spot distance ÷ solvent front distance" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Spot distance ÷ solvent front distance",
            commonErrors: ["Reversing numerator and denominator."],
          },
        },
        {
          id: "olchem-u1-chromatography-q2",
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
          id: "olchem-u1-chromatography-q3",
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
          id: "olchem-u1-chromatography-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to separate and identify the components of a black ink using paper chromatography.",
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
          id: "olchem-u1-chromatography-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In calculating the Rf value, distances are measured from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The baseline where the sample was spotted" },
              { id: "b", text: "The top of the paper" },
              { id: "c", text: "The edge of the paper" },
              { id: "d", text: "The solvent bottle" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rf",
                statement: "Distances measured from the baseline.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{from baseline}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The baseline where the sample was spotted",
            commonErrors: [
              "Measuring from the top of the paper gives wrong values.",
            ],
          },
        },
        {
          id: "olchem-u1-chromatography-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A spot moves 2.4 cm while the solvent front moves 6.0 cm. Calculate the Rf value.",
          figure: acctTable(
            ["Measurement", "Distance / cm"],
            [
              ["Spot moved", "2.4"],
              ["Solvent front moved", "6.0"],
            ],
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 0.4 }] },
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
                reasoning: "Rf = 2.4/6.0 = 0.40.",
                working: "R_f = \\frac{2.4}{6.0} = 0.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.40",
            commonErrors: [
              "Reversing the ratio gives 2.5, which is impossible.",
            ],
          },
        },
        {
          id: "olchem-u1-chromatography-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A spot moves 5.5 cm while the solvent front moves 11.0 cm. Calculate the Rf value.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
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
                reasoning: "Rf = 5.5/11.0 = 0.50.",
                working: "R_f = \\frac{5.5}{11.0} = 0.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.50",
            commonErrors: ["Rf must be between 0 and 1."],
          },
        },
        {
          id: "olchem-u1-chromatography-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how the solvent moves up the chromatography paper.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Capillary action",
                statement: "Solvent climbs paper by capillary action.",
              },
            ],
            steps: [
              {
                reasoning: "Solvent is drawn up between paper fibres.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This is called capillary action.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The solvent rises through the paper by capillary action — it is drawn up between the fibres of the paper.",
            commonErrors: ["Saying the solvent 'evaporates upward'."],
          },
        },
        {
          id: "olchem-u1-chromatography-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The Rf value of a substance always lies between:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any positive number" },
              { id: "b", text: "0 and 1" },
              { id: "c", text: "1 and 10" },
              { id: "d", text: "−1 and 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rf range",
                statement: "0 ≤ Rf ≤ 1 — spot never passes solvent front.",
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
            finalAnswer: "**(b)** 0 and 1",
            commonErrors: [
              "Rf > 1 is impossible since the spot cannot move faster than the solvent front.",
            ],
          },
        },
        {
          id: "olchem-u1-chromatography-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In one chromatogram the solvent front moves 8.0 cm. Spot X moves 3.2 cm and spot Y moves 4.8 cm. Calculate the Rf values of X and Y.",
          figure: acctTable(
            ["Measurement", "Distance / cm"],
            [
              ["Solvent front", "8.0"],
              ["Spot X", "3.2"],
              ["Spot Y", "4.8"],
            ],
            { caption: "All distances measured from the baseline." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.4 },
              { label: "b", answer: 0.6 },
            ],
          },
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
                reasoning: "Rf(X) = 3.2/8.0 = 0.40.",
                working: "R_f(X) = \\frac{3.2}{8.0} = 0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rf(Y) = 4.8/8.0 = 0.60.",
                working: "R_f(Y) = \\frac{4.8}{8.0} = 0.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "X = 0.40, Y = 0.60",
            commonErrors: ["Swapping the two values."],
          },
        },
        {
          id: "olchem-u1-chromatography-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how changing the solvent affects the Rf values obtained in chromatography.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rf and solvent",
                statement:
                  "Rf depends on the solvent — different solvent → different Rf.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rf is only constant for a given substance in a given solvent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A different solvent changes solubility of the substances.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substances move at different rates → different spot distances.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So Rf values change with the solvent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Rf values depend on the solvent: a different solvent changes how soluble each substance is, so they move at different rates and give different Rf values.",
            commonErrors: [
              "Saying Rf is the same in every solvent — it is not.",
            ],
          },
        },
        {
          id: "olchem-u1-chromatography-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which substance would have the highest Rf value?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "One least attracted to the paper and most soluble in the solvent",
              },
              { id: "b", text: "One strongly attracted to the paper" },
              { id: "c", text: "One insoluble in the solvent" },
              { id: "d", text: "The darkest spot" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rf and movement",
                statement: "Highest Rf = moves furthest = least held by paper.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{least attracted} \\to \\text{highest } R_f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** One least attracted to the paper and most soluble in the solvent",
            commonErrors: ["Colour/darkness does not affect Rf."],
          },
        },
        {
          id: "olchem-u1-chromatography-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of chromatography.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Chromatography uses",
                statement:
                  "Identify substances, check purity, separate mixtures.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid use, e.g. identifying components of inks or food dyes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second use, e.g. checking purity of a substance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Identifying coloured substances (inks, food dyes); checking purity; separating amino acids or sugars.",
            commonErrors: ["Only one use given."],
          },
        },
        {
          id: "olchem-u1-chromatography-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A spot moves 3.9 cm while the solvent front moves 6.5 cm. Calculate the Rf value.",
          figure: acctTable(
            ["Measurement", "Distance / cm"],
            [
              ["Spot moved", "3.9"],
              ["Solvent front moved", "6.5"],
            ],
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 0.6 }] },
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
                reasoning: "Rf = 3.9/6.5 = 0.60.",
                working: "R_f = \\frac{3.9}{6.5} = 0.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.60",
            commonErrors: ["Reversing the ratio."],
          },
        },
        {
          id: "olchem-u1-chromatography-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A chemist wants to check whether a sample of a coloured dye is pure.",
          parts: [
            {
              label: "a",
              prompt: "Describe how to carry out the chromatography.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "State what result shows the dye is pure.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how an impure sample would appear.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purity check",
                statement: "Pure substance → single spot.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Spot dye near base of paper.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Develop in suitable solvent.",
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
                reasoning: "Remove and dry before solvent reaches top.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Only one spot appears.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Single substance → pure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "More than one spot at different heights.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Multiple components → impure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) spot→develop→dry (b) single spot = pure (c) multiple spots = impure",
            commonErrors: [
              "In (b) needing Rf values — purity only needs spot count.",
            ],
          },
        },
        {
          id: "olchem-u1-chromatography-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the Rf value of a substance is constant in a given solvent but changes when a different solvent is used.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rf dependence",
                statement:
                  "Rf depends on substance–solvent–paper interactions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a fixed solvent and paper, the substance always moves at the same rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So its Rf is constant — used for identification.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A different solvent changes solubility/attraction → different rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude Rf changes with solvent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "With the same solvent and paper a substance always travels the same fraction of the solvent-front distance, so Rf is constant; a different solvent changes its solubility and attraction to the paper, giving a different Rf.",
            commonErrors: ["Saying Rf depends on spot size or colour."],
          },
        },
        {
          id: "olchem-u1-chromatography-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two dye samples, A and B, are developed on separate chromatograms in the same solvent. The table gives the distances measured from the baseline.",
          figure: acctTable(
            ["Sample", "Solvent front / cm", "Spot distances / cm"],
            [
              ["Dye A", "10.0", "2.0, 5.0, 7.5"],
              ["Dye B", "10.0", "4.0"],
            ],
            {
              title: "Chromatogram data",
              caption:
                "Distances measured from the baseline to each spot and to the solvent front.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the number of components in dye A.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the Rf value of the single spot in dye B, showing your working.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Explain, using the table, why dye B is pure but dye A is a mixture.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rf",
                statement: "Rf = spot distance / solvent front distance.",
              },
              {
                kind: "property",
                name: "Purity",
                statement: "A pure substance gives a single spot.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three spots → three components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rf = 4.0/10.0.",
                working: "R_f = \\frac{4.0}{10.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Rf(B) = 0.40; dye B gives a single spot so it is one pure substance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Dye A gives three spots at different heights → three components → mixture.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 3 components (b) Rf = 0.40 (c) B has one spot = pure; A has three spots = mixture",
            commonErrors: [
              "Calculating Rf for dye A's spots — only the single-spot sample is needed for part (b).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u1-separating-notes",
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
