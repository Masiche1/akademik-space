import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  energyProfileFigure,
  gasCollectionFigure,
  phScaleFigure,
  processFigure,
  titrationApparatusFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "ediaschem-u2-lesson-2-1",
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
      id: "ediaschem-u2-group1",
      title: "Group 1 (alkali metals) and Group 17 (halogens)",
      skill: "Describe trends and reactions of alkali metals and halogens.",
      lesson: {
        sections: [
          {
            heading: "Group 1 reactions",
            figure: gasCollectionFigure({
              caption:
                "Hydrogen gas evolved when an alkali metal reacts with water — collected over water to measure its volume.",
            }),
            body: "React vigorously with water: 2Na + 2H₂O → 2NaOH + H₂. Reactivity increases down group (outer electron easier to lose). Products: hydroxides (alkaline), hydrogen gas. React with oxygen, chlorine, dilute acids. Stored in oil (react with air/moisture).",
          },
          {
            heading: "Halogens",
            figure: acctTable(
              ["Halide ion", "Add AgNO₃(aq)", "Precipitate", "Colour"],
              [
                ["Cl⁻", "silver nitrate", "AgCl", "white"],
                ["Br⁻", "silver nitrate", "AgBr", "cream"],
                ["I⁻", "silver nitrate", "AgI", "yellow"],
              ],
              {
                title: "Halide ion test",
                caption:
                  "Precipitate colour identifies the halide; dilute ammonia then dissolves AgCl fully, AgBr partially, AgI not at all.",
              },
            ),
            body: "Diatomic non-metals. Reactivity decreases down group (harder to gain electron). Displacement: Cl₂ + 2KBr → 2KCl + Br₂. Halide ions tested: Cl⁻ with AgNO₃ → white ppt (AgCl); Br⁻ → cream ppt (AgBr); I⁻ → yellow ppt (AgI).",
          },
          {
            heading: "Uses",
            figure: acctTable(
              ["Substance", "Uses"],
              [
                ["NaCl", "food preservative; chlor-alkali industry"],
                ["NaOH", "soap manufacture; drain cleaner"],
                ["Cl₂", "water treatment; PVC production"],
                ["Br₂ / I₂", "antiseptics; photography"],
              ],
              { title: "Common inorganic chemicals" },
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
              { title: "Cl₂(aq)", subtitle: "stronger oxidant", icon: "droplets" },
              { title: "displaces Br₂", subtitle: "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂", icon: "git-branch" },
              { title: "orange colour", subtitle: "Br₂ in solution", icon: "check-circle" },
            ],
            {
              caption:
                "A more reactive halogen displaces the less reactive one from its salt.",
            },
          ),
          solution:
            "Cl₂ displaces Br₂: Cl₂ + 2KBr → 2KCl + Br₂. Orange/brown bromine colour appears — confirms chlorine more reactive than bromine.",
        },
      },
      questions: [
        {
          id: "ediaschem-g1-q1",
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
          id: "ediaschem-g1-q2",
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
          id: "ediaschem-g1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the halide ion test using silver nitrate.",
          figure: acctTable(
            ["Halide ion", "Precipitate with AgNO₃", "Colour"],
            [
              ["Cl⁻", "AgCl", "white"],
              ["Br⁻", "AgBr", "cream"],
              ["I⁻", "AgI", "yellow"],
            ],
            { title: "Halide ion test results" },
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
          id: "ediaschem-g1-q4",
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
      id: "ediaschem-u2-acids",
      title: "Acids, bases and salts",
      skill: "Describe acid-base reactions, pH and titrations.",
      lesson: {
        sections: [
          {
            heading: "Acids and bases",
            figure: phScaleFigure({
              caption:
                "pH scale: <7 acidic, 7 neutral, >7 alkaline — indicators change colour across the range.",
            }),
            body: "Acids donate H⁺ ions (HCl, H₂SO₄, HNO₃, CH₃COOH); bases accept H⁺ (NaOH, NH₃). pH scale 0–14: <7 acidic, 7 neutral, >7 alkaline. Strong acids fully ionise; weak partially. Indicators: universal indicator, phenolphthalein (pink in alkali), litmus, methyl orange.",
          },
          {
            heading: "Neutralisation",
            figure: energyProfileFigure({
              exo: true,
              reactantsLabel: "acid + base",
              productsLabel: "salt + water",
              caption:
                "Neutralisation is exothermic — heat is released as H⁺ and OH⁻ combine to form water.",
            }),
            body: "Acid + base → salt + water. HCl + NaOH → NaCl + H₂O. Acid + carbonate → salt + water + CO₂: 2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂. Acid + metal → salt + H₂ (with reactive metals).",
          },
          {
            heading: "Titration",
            figure: titrationApparatusFigure({
              caption:
                "Titration set-up: acid in the burette, known volume of alkali + indicator in the flask beneath a white tile.",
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
            ["Quantity", "Value"],
            [
              ["V(NaOH)", "25 cm³"],
              ["c(NaOH)", "0.1 mol dm⁻³"],
              ["V(HCl) titre", "20 cm³"],
              ["c(HCl)", "? mol dm⁻³"],
            ],
            {
              title: "Titration data",
              caption: "Use c₁V₁ = c₂V₂ with volumes in the same units.",
            },
          ),
          solution: "c₁V₁ = c₂V₂ → 0.1×25 = c×20 → c = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "ediaschem-acid-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the pH of a neutral solution at 25°C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "14" },
              { id: "b", text: "7" },
              { id: "c", text: "0" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "pH", statement: "7 = neutral." },
            ],
            steps: [{ reasoning: "Pure water pH 7.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** 7",
          },
        },
        {
          id: "ediaschem-acid-q2",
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
          id: "ediaschem-acid-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "25.0 cm³ of NaOH solution required 20.0 cm³ of 0.10 mol/dm³ HCl for neutralisation. Calculate NaOH concentration.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["NaOH volume (pipette)", "25.0 cm³"],
              ["HCl titre", "20.0 cm³"],
              ["c(HCl)", "0.10 mol dm⁻³"],
            ],
            { title: "Titration results" },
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
          id: "ediaschem-acid-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe how you would carry out a titration to find the concentration of an acid.",
          figure: titrationApparatusFigure({
            caption:
              "Standard titration apparatus: burette clamped above a conical flask on a white tile.",
          }),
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
          id: "ediaschem-acid-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the burette readings for four titrations of 25.0 cm³ NaOH against HCl. Study the figure, then calculate (i) the mean concordant titre and (ii) the HCl concentration if c(NaOH) = 0.12 mol dm⁻³.",
          figure: acctTable(
            ["Titration", "Initial reading / cm³", "Final reading / cm³"],
            [
              ["1", "0.00", "22.40"],
              ["2", "0.20", "22.60"],
              ["3", "1.50", "23.90"],
              ["4", "2.10", "24.50"],
            ],
            {
              title: "Burette readings",
              caption:
                "Titre = final − initial reading for each run; concordant titres agree within ±0.10 cm³.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Mean titre", answer: 22.4, tolerance: 0.01, unit: "cm³" },
              { label: "c(HCl)", answer: 0.134, tolerance: 0.001, unit: "mol dm⁻³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration calculation",
                statement: "Titre = final − initial; c₁V₁ = c₂V₂.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Titres: 22.40, 22.40, 22.40, 22.40 cm³ — all four are concordant (±0.10), so the mean is 22.40 cm³. (Reading 3's large initial value is just a different start point.)",
                working: "\\bar{V} = \\frac{22.40 + 22.40 + 22.40 + 22.40}{4} = 22.40 \\text{ cm}^3",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "c(HCl) × 22.40 = 0.12 × 25.0 → c(HCl) = 3.00/22.40 = 0.134 mol dm⁻³.",
                working: "c_{\\text{HCl}} = \\frac{0.12 \\times 25.0}{22.40} = 0.134 \\text{ mol dm}^{-3}",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "Mean titre 22.40 cm³; c(HCl) = 0.134 mol dm⁻³",
            commonErrors: [
              "Subtracting readings incorrectly or averaging titres 1–2 only.",
              "Forgetting both volumes must be in the same units.",
            ],
          },
        },
      ],
    },
  ],
};
