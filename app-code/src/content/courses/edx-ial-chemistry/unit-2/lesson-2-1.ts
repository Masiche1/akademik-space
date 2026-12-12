import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  phScaleFigure,
  processFigure,
  titrationApparatusFigure,
  titrationCurveFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "edialchem-u2-lesson-2-1",
  code: "2-1",
  title: "Inorganic Chemistry — Groups and Reactivity",
  goal: "I CAN describe reactions of Group 1 metals, halogens and describe typical inorganic reactions.",
  standards: ["IC2 Inorganic and physical chemistry", "Inorganic reactions"],
  vocabulary: [
    {
      term: "Alkali metal",
      definition: "Group 1 metal (Li, Na, K…) forming alkaline hydroxides.",
    },
    {
      term: "Halogen",
      definition: "Group 17 element (F, Cl, Br, I) forming halides.",
    },
    {
      term: "Displacement reaction",
      definition:
        "More reactive element displaces less reactive from compound.",
    },
    {
      term: "Precipitate",
      definition: "Insoluble solid formed when solutions mix.",
    },
  ],
  concepts: [
    {
      id: "edialchem-u2-group1",
      title: "Group 1 (alkali metals) and Group 17 (halogens)",
      skill: "Describe trends and reactions of alkali metals and halogens.",
      lesson: {
        sections: [
          {
            heading: "Group 1 reactions",
            figure: processFigure(
              [
                {
                  title: "2Na(s) + 2H₂O(l)",
                  subtitle: "alkali metal + water",
                  icon: "droplets",
                },
                {
                  title: "2NaOH(aq) + H₂(g)",
                  subtitle: "alkaline hydroxide + hydrogen",
                  icon: "flask",
                },
                {
                  title: "Reactivity ↑ down group",
                  subtitle: "outer electron lost more easily",
                  icon: "arrow-right",
                },
              ],
              {
                caption:
                  "Group 1 metals react with water to give an alkaline hydroxide and hydrogen gas.",
              },
            ),
            body: "React vigorously with water: 2Na + 2H₂O → 2NaOH + H₂. Reactivity increases down group (outer electron easier to lose). Products: hydroxides (alkaline), hydrogen gas. React with oxygen, chlorine, dilute acids. Stored in oil (react with air/moisture).",
          },
          {
            heading: "Halogens",
            figure: processFigure(
              [
                {
                  title: "Cl₂(aq) + 2KBr(aq)",
                  subtitle: "more reactive halogen added",
                  icon: "flask-conical",
                },
                {
                  title: "2KCl(aq) + Br₂(aq)",
                  subtitle: "less reactive halogen displaced",
                  icon: "arrow-right",
                },
                {
                  title: "Orange/brown colour",
                  subtitle: "confirms Cl₂ > Br₂ in reactivity",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Halogen displacement: a more reactive halogen displaces a less reactive one from its halide.",
              },
            ),
            body: "Diatomic non-metals. Reactivity decreases down group (harder to gain electron). Displacement: Cl₂ + 2KBr → 2KCl + Br₂. Halide ions tested: Cl⁻ with AgNO₃ → white ppt (AgCl); Br⁻ → cream ppt (AgBr); I⁻ → yellow ppt (AgI).",
          },
          {
            heading: "Uses",
            figure: acctTable(
              ["Substance", "Use"],
              [
                ["NaCl", "food preservative; chlor-alkali feedstock"],
                ["NaOH", "soap manufacture; drain cleaner"],
                ["Cl₂", "water treatment; PVC production"],
                ["Br₂ / I₂", "antiseptics; photography"],
              ],
              {
                title: "Group 1 & 17 substances",
                caption: "Everyday uses of alkali-metal compounds and halogens.",
              },
            ),
            body: "NaCl: food preservative, chlor-alkali industry. NaOH: soap, drain cleaner. Cl₂: water treatment, PVC. Br₂/I₂: antiseptics, photography.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "2Na + 2H₂O → 2NaOH + H₂" },
          { name: "Key formula", statement: "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂" },
        ],
        workedExample: {
          problem:
            "Predict the products when chlorine water is added to potassium bromide solution.",
          figure: processFigure(
            [
              {
                title: "Cl₂ + 2KBr",
                subtitle: "chlorine water + potassium bromide",
                icon: "flask",
              },
              {
                title: "2KCl + Br₂",
                subtitle: "bromine displaced from bromide",
                icon: "arrow-right",
              },
              {
                title: "Orange/brown Br₂(aq)",
                subtitle: "positive displacement test",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Cl₂ + 2KBr → 2KCl + Br₂ — chlorine is more reactive, so it displaces bromine.",
            },
          ),
          solution:
            "Cl₂ displaces Br₂: Cl₂ + 2KBr → 2KCl + Br₂. Orange/brown bromine colour appears — confirms chlorine more reactive than bromine.",
        },
      },
      questions: [
        {
          id: "edialchem-g1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the products when sodium reacts with water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NaOH and H₂" },
              { id: "b", text: "NaCl and H₂" },
              { id: "c", text: "Na₂O and H₂" },
              { id: "d", text: "NaH and O₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Group 1 + water",
                statement: "Alkali metal → hydroxide + H₂.",
              },
            ],
            steps: [
              {
                reasoning: "2Na + 2H₂O → 2NaOH + H₂.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** NaOH and H₂",
          },
        },
        {
          id: "edialchem-g1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why reactivity increases down Group 1.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Group 1 trend",
                statement: "Outer electron easier to lose down group.",
              },
            ],
            steps: [
              {
                reasoning: "Each element down adds an electron shell.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Outer electron further from nucleus, more shielding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Easier to lose → more reactive.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "↓ group → easier e⁻ loss → ↑ reactivity",
            commonErrors: ["Saying nuclear charge decreases."],
          },
        },
        {
          id: "edialchem-g1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the halide ion test using silver nitrate.",
          figure: acctTable(
            ["Halide ion", "AgNO₃ precipitate", "Colour"],
            [
              ["Cl⁻", "AgCl", "white"],
              ["Br⁻", "AgBr", "cream"],
              ["I⁻", "AgI", "yellow"],
            ],
            {
              title: "Halide ion test",
              caption:
                "Add AgNO₃(aq); the precipitate colour identifies the halide.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Halide test",
                statement: "AgNO₃ precipitate colours distinguish halides.",
              },
            ],
            steps: [
              {
                reasoning: "Add AgNO₃(aq) to halide solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cl⁻ → white AgCl; Br⁻ → cream AgBr; I⁻ → yellow AgI.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Precipitate colour identifies halide.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Confirm by adding dilute ammonia: AgCl dissolves, AgBr partially, AgI insoluble.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "AgNO₃ → white/cream/yellow ppt for Cl/Br/I",
            commonErrors: ["Wrong colours."],
          },
        },
        {
          id: "edialchem-g1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare the reactions and trends of Group 1 metals and Group 17 halogens.",
          parts: [
            {
              label: "a",
              prompt: "Describe Group 1 reaction with water.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe halogen displacement reactions.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Compare the reactivity trends down each group.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "G1 vs G17",
                statement: "Lose e⁻ vs gain e⁻; trends opposite.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "2M + 2H₂O → 2MOH + H₂; vigour increases down group.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Products alkaline hydroxide + hydrogen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Example: Na/K react vigorously.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "More reactive halogen displaces less reactive: Cl₂ + 2Br⁻ → Br₂ + 2Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Reactivity decreases down group.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Example: chlorine displaces bromine/iodine.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "G1: reactivity ↑ down group (e⁻ loss easier).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "G17: reactivity ↓ down group (e⁻ gain harder).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Opposite trends explained by electron gain vs loss.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "G1: ↑ reactivity down; G17: ↓ reactivity down",
            commonErrors: ["Same trend for both groups."],
          },
        },
      ],
    },
    {
      id: "edialchem-u2-acids",
      title: "Acids, bases and salts",
      skill: "Describe acid-base reactions, pH and titrations.",
      lesson: {
        sections: [
          {
            heading: "Acids and bases",
            figure: phScaleFigure({
              caption:
                "pH scale: below 7 acidic, 7 neutral, above 7 alkaline.",
            }),
            body: "Acids donate H⁺ ions (HCl, H₂SO₄, HNO₃, CH₃COOH); bases accept H⁺ (NaOH, NH₃). pH scale 0–14: <7 acidic, 7 neutral, >7 alkaline. Strong acids fully ionise; weak partially. Indicators: universal indicator, phenolphthalein (pink in alkali), litmus, methyl orange.",
          },
          {
            heading: "Neutralisation",
            figure: processFigure(
              [
                {
                  title: "H⁺ + OH⁻",
                  subtitle: "acid donates H⁺, base accepts",
                  icon: "droplets",
                },
                {
                  title: "H₂O + salt",
                  subtitle: "e.g. NaCl from HCl + NaOH",
                  icon: "flask",
                },
                {
                  title: "Carbonate → CO₂",
                  subtitle: "acid + carbonate also gives CO₂ gas",
                  icon: "arrow-right",
                },
              ],
              {
                caption:
                  "Neutralisation: acid + base → salt + water; acid + carbonate → salt + water + CO₂.",
              },
            ),
            body: "Acid + base → salt + water. HCl + NaOH → NaCl + H₂O. Acid + carbonate → salt + water + CO₂: 2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂. Acid + metal → salt + H₂ (with reactive metals).",
          },
          {
            heading: "Titration",
            figure: titrationApparatusFigure({
              caption:
                "Titration set-up: acid in the burette, alkali + indicator in the conical flask.",
            }),
            body: "Measure unknown concentration: pipette known volume of alkali into flask, add indicator, titrate with acid from burette until colour change (endpoint). Repeat concordant titres. c₁V₁ = c₂V₂ for monoprotic acids.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "c₁V₁ = c₂V₂" },
          { name: "pH", statement: "0-14 scale" },
        ],
        workedExample: {
          problem:
            "25 cm³ of 0.1 mol/dm³ NaOH needs 20 cm³ HCl for neutralisation. Find HCl concentration.",
          figure: acctTable(
            ["Quantity", "NaOH", "HCl"],
            [
              ["Volume / cm³", "25", "20"],
              ["Concentration / mol dm⁻³", "0.1", "c"],
            ],
            {
              title: "Titration data",
              caption: "Use c₁V₁ = c₂V₂ for the 1:1 neutralisation.",
            },
          ),
          solution: "c₁V₁ = c₂V₂ → 0.1×25 = c×20 → c = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "edialchem-acid-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the pH of a neutral solution at 25°C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "14" },
              { id: "b", text: "0" },
              { id: "c", text: "1" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "pH", statement: "7 = neutral." },
            ],
            steps: [{ reasoning: "Pure water pH 7.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** 7",
          },
        },
        {
          id: "edialchem-acid-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for the reaction between hydrochloric acid and sodium carbonate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carbonate + acid",
                statement: "Salt + water + CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Balanced correctly.", marks: 1, markCode: "A" },
              { reasoning: "Products correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂",
            commonErrors: ["Missing CO₂ or water."],
          },
        },
        {
          id: "edialchem-acid-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "25.0 cm³ of NaOH solution required 20.0 cm³ of 0.10 mol/dm³ HCl for neutralisation. Calculate NaOH concentration.",
          figure: acctTable(
            ["Solution", "Volume / cm³", "Concentration / mol dm⁻³"],
            [
              ["NaOH", "25.0", "c (unknown)"],
              ["HCl", "20.0", "0.10"],
            ],
            {
              title: "Titration results",
              caption: "1:1 neutralisation → c(NaOH) × 25.0 = 0.10 × 20.0.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.08,
                tolerance: 0.001,
                unit: "mol/dm³",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "c₁V₁ = c₂V₂.",
              },
            ],
            steps: [
              {
                reasoning: "c(NaOH) × 25.0 = 0.10 × 20.0.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "c = 2.0/25.0.", marks: 1, markCode: "M" },
              { reasoning: "= 0.08 mol/dm³.", marks: 1, markCode: "M" },
              { reasoning: "Units.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.08 mol/dm³",
            commonErrors: ["Swapping volumes."],
          },
        },
        {
          id: "edialchem-acid-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe how you would carry out a titration to find the concentration of an acid.",
          parts: [
            { label: "a", prompt: "Apparatus and setup.", marks: 4 },
            { label: "b", prompt: "Procedure.", marks: 3 },
            { label: "c", prompt: "Calculation.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "Burette + pipette + indicator.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fill burette with acid; clamp vertically.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Use pipette to measure fixed volume of alkali into conical flask.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add indicator (phenolphthalein/methyl orange).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "White tile beneath flask.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Titrate acid into alkali, swirling, until endpoint colour change.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat until concordant titres (±0.1 cm³).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use mean titre in calculation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use c₁V₁ = c₂V₂ with known alkali concentration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Substitute values correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Convert cm³ to dm³ if needed.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Burette/pipette/indicator; c₁V₁=c₂V₂",
            commonErrors: ["Wrong indicator; not repeating titres."],
          },
        },
        {
          id: "edialchem-acid-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The pH curve shows the titration of 25.0 cm³ of NaOH(aq) with HCl(aq). Study the figure and state: (a) the pH at the equivalence point, (b) the volume of HCl needed, (c) a suitable indicator, and (d) why the pH changes most rapidly near the equivalence point.",
          figure: titrationCurveFigure({
            startPH: 13,
            endPH: 1,
            eqPH: 7,
            eqV: 20,
            maxV: 30,
            xLabel: "volume of HCl / cm³",
            caption:
              "pH vs volume of HCl added to 25.0 cm³ NaOH(aq) — steep jump at the equivalence point.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration curve",
                statement:
                  "Steep pH jump at equivalence; indicator must change within that range.",
              },
            ],
            steps: [
              {
                reasoning: "At equivalence pH = 7 (strong acid + strong base).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read the equivalence volume from the graph: 20.0 cm³.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Any indicator changing near pH 7, e.g. phenolphthalein or methyl orange.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Near equivalence, added H⁺/OH⁻ is no longer buffered — a tiny volume change causes a large pH change.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) pH 7 (b) 20.0 cm³ (c) phenolphthalein/methyl orange (d) unbuffered — small volume change → large pH change",
            commonErrors: ["Choosing an indicator that changes far from pH 7."],
          },
        },
      ],
    },
  ],
};
