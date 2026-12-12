import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  calorimeterFigure,
  compareTables,
  energyProfileFigure,
  processFigure,
} from "../figures.ts";

const EXO_ENDO_EXAMPLES = compareTables(
  {
    title: "Exothermic — ΔH < 0",
    columns: ["Process", "Energy change"],
    rows: [
      ["Combustion", "releases heat — surroundings warm"],
      ["Respiration", "releases energy for cells"],
      ["Neutralisation", "H⁺ + OH⁻ → H₂O releases heat"],
      ["Hand warmer", "slow Fe oxidation warms hands"],
      ["Self-heating can", "CaO + H₂O → Ca(OH)₂ releases heat"],
    ],
  },
  {
    title: "Endothermic — ΔH > 0",
    columns: ["Process", "Energy change"],
    rows: [
      ["Thermal decomposition", "needs heat input, e.g. CaCO₃"],
      ["Photosynthesis", "absorbs light energy"],
      ["Cold pack", "NH₄NO₃ dissolving absorbs heat"],
      ["Instant ice pack", "endothermic dissolution cools"],
    ],
  },
  {
    caption:
      "Exothermic processes release heat (feel warm, ΔH negative); endothermic absorb it (feel cold, ΔH positive).",
  },
);

const APPS_CLASSIFICATION = compareTables(
  {
    title: "Exothermic (ΔH < 0)",
    columns: ["Process", "Sign"],
    rows: [
      ["Combustion", "−"],
      ["Respiration", "−"],
      ["Neutralisation", "−"],
      ["Hand warmers", "−"],
      ["CaO + H₂O", "−"],
    ],
  },
  {
    title: "Endothermic (ΔH > 0)",
    columns: ["Process", "Sign"],
    rows: [
      ["Thermal decomposition", "+"],
      ["Photosynthesis", "+"],
      ["Dissolving NH₄NO₃", "+"],
      ["Cold packs", "+"],
      ["Electrolysis", "+"],
    ],
  },
  {
    caption:
      "Quick check: does the process release heat (exothermic, −) or absorb it (endothermic, +)?",
  },
);

export const lesson153: Lesson = {
  id: "olchem-u5-lesson-5-3",
  code: "5-3",
  title: "Energy Profiles and Applications",
  goal: "I CAN interpret energy profile diagrams and explain everyday exothermic/endothermic processes.",
  standards: ["5070 5.3"],
  vocabulary: [
    {
      term: "Energy profile diagram",
      definition:
        "Graph of energy vs reaction progress showing activation energy and ΔH.",
    },
    {
      term: "Activation energy (Ea)",
      definition: "Minimum energy needed for reaction to start.",
    },
    {
      term: "Catalyst",
      definition: "Substance that lowers Ea without being consumed.",
    },
    {
      term: "Transition state",
      definition: "High-energy intermediate at peak of profile diagram.",
    },
    {
      term: "Hand warmer",
      definition:
        "Exothermic oxidation of iron filings — practical heat source.",
    },
    {
      term: "Self-heating can",
      definition: "Exothermic reaction (e.g. CaO + H₂O) heats drink.",
    },
    {
      term: "Cold pack",
      definition: "Endothermic dissolution/ammonium nitrate absorbs heat.",
    },
    {
      term: "Thermal decomposition",
      definition: "Endothermic breakdown of compound by heat.",
    },
  ],
  concepts: [
    {
      id: "olchem-u5-energy-profiles",
      title: "Energy profile diagrams",
      skill:
        "Interpret energy profile diagrams for exothermic and endothermic reactions.",
      lesson: {
        sections: [
          {
            heading: "Reading the diagram",
            body: "Y-axis = energy, X-axis = reaction progress.\n- **Peak** = transition state; height above reactants = Ea\n- **ΔH** = energy difference products − reactants\n- Exothermic: products lower than reactants (ΔH < 0)\n- Endothermic: products higher (ΔH > 0)",
            figure: energyProfileFigure({
              exo: true,
              reactantsLabel: "reactants",
              productsLabel: "products",
              caption:
                "Exothermic profile: the peak height above the reactant level is Ea; the level drop to the products is ΔH (< 0).",
            }),
          },
          {
            heading: "Catalyst effect",
            body: "A catalyst provides an alternative pathway with **lower Ea** — the peak is lower but ΔH is unchanged. More particles have sufficient energy → faster reaction.",
            figure: energyProfileFigure({
              exo: true,
              catalyst: true,
              caption:
                "With a catalyst (dashed curve) the peak is lower — lower Ea, faster rate — but the energy levels of reactants and products, and hence ΔH, are unchanged.",
            }),
          },
          {
            heading: "Everyday examples",
            body: "Exothermic: combustion, respiration, neutralisation, hand warmers (Fe oxidation), self-heating cans (CaO+H₂O).\nEndothermic: thermal decomposition, photosynthesis, cold packs (NH₄NO₃ dissolving), instant ice packs.",
            figure: EXO_ENDO_EXAMPLES,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Sketch the energy profile for an exothermic reaction with and without catalyst.",
          solution:
            "Reactants higher than products; peak above reactants = Ea; catalyst curve has lower peak, same ΔH.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            caption:
              "Sketch: reactants high, products lower (ΔH < 0); catalysed profile (dashed) has a lower Ea peak with the same ΔH.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u5-energy-profiles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an energy profile diagram, what does the peak represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Products" },
              { id: "b", text: "Reactants" },
              { id: "c", text: "ΔH" },
              { id: "d", text: "Transition state / activation energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ea",
                statement: "Peak = transition state; height = Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{peak} = E_a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Transition state / activation energy",
            commonErrors: ["Confusing peak height with ΔH."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does a catalyst affect an energy profile diagram?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lowers Ea, not ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Lowers activation energy (lower peak).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "ΔH unchanged.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A catalyst provides a pathway with lower activation energy (lower peak) but does not change ΔH.",
            commonErrors: ["Saying catalyst changes ΔH — it doesn't."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a hand warmer feels hot using energy profile ideas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "Products lower energy → heat released.",
              },
            ],
            steps: [
              {
                reasoning: "Iron oxidation is exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH negative → energy released as heat.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Heat warms contents.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The oxidation of iron in the hand warmer is exothermic (ΔH < 0); the energy released heats the contents, so it feels warm.",
            commonErrors: [
              "Saying 'creates heat' — energy is released from chemical stores.",
            ],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Interpret an energy profile diagram for an exothermic reaction.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "Identify reactants, products, the Ea peak and the ΔH level difference; compare with and without a catalyst.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Identify reactants, products, Ea and ΔH.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Explain the effect of a catalyst.",
              marks: 3,
            },
            { label: "c", prompt: "Give an everyday example.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement:
                  "Peak=Ea, level difference=ΔH, catalyst lowers peak.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reactants start level; products end lower.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Peak = Ea above reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "ΔH = products − reactants < 0.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct labels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lower peak = lower Ea.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Same ΔH.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any exothermic example.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) labels correct (b) lower Ea, same ΔH, faster (c) e.g. combustion",
            commonErrors: ["In (b) saying ΔH becomes more negative."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an energy profile diagram, the x-axis represents:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time in seconds" },
              { id: "b", text: "Reaction progress" },
              { id: "c", text: "Energy" },
              { id: "d", text: "Temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy profile",
                statement: "X = reaction progress; Y = energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall axes.",
                working: "x = \\text{progress}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Reaction progress",
            commonErrors: ["Swapping axes — energy is the y-axis."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an endothermic reaction on an energy profile diagram:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Products and reactants are equal" },
              { id: "b", text: "There is no peak" },
              { id: "c", text: "Products are lower than reactants" },
              { id: "d", text: "Products are higher than reactants" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Products higher energy; ΔH positive.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{endo} \\Rightarrow \\text{products higher}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Products are higher than reactants",
            commonErrors: ["Reversing with exothermic profiles."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "On an energy profile, reactants are at 50 kJ/mol and the peak is at 120 kJ/mol. What is Ea?",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "reactants = 50",
            productsLabel: "products",
            caption: "Ea = peak − reactants = 120 − 50 kJ/mol.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 70, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ea",
                statement: "Ea = peak − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Ea = 120 − 50.",
                working: "E_a = 120 - 50",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "70 kJ/mol",
            commonErrors: ["Using products level instead of reactants."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the transition state on an energy profile diagram?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transition state",
                statement: "High-energy intermediate at the peak.",
              },
            ],
            steps: [
              { reasoning: "Located at the peak.", marks: 1, markCode: "M" },
              {
                reasoning: "Highest energy point on the profile.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The transition state is the high-energy intermediate at the peak of the energy profile, corresponding to the activation energy.",
            commonErrors: ["Confusing it with products or ΔH."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Compared to the uncatalysed reaction, the catalysed energy profile has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A lower peak and the same ΔH" },
              { id: "b", text: "No peak at all" },
              { id: "c", text: "A higher peak and larger ΔH" },
              { id: "d", text: "A lower peak and smaller ΔH" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lower Ea, unchanged ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lower peak, same } \\Delta H",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A lower peak and the same ΔH",
            commonErrors: ["Thinking ΔH changes with catalyst."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a profile, reactants are at 100 kJ/mol and products at 40 kJ/mol. What is ΔH?",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "reactants = 100",
            productsLabel: "products = 40",
            caption: "ΔH = products − reactants = 40 − 100 kJ/mol.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -60, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ΔH",
                statement: "ΔH = products − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "ΔH = 40 − 100 = −60.",
                working: "\\Delta H = 40 - 100",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−60 kJ/mol",
            commonErrors: ["Reversing subtraction → +60."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain, using activation energy, why a catalyst increases the rate of reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalysis",
                statement:
                  "Lower Ea → more collisions exceed Ea → faster rate.",
              },
            ],
            steps: [
              {
                reasoning: "Catalyst lowers Ea (lower peak).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More particles have E ≥ Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher fraction of successful collisions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude faster rate.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A catalyst provides a pathway with lower activation energy, so a greater proportion of particle collisions have sufficient energy — increasing the rate.",
            commonErrors: [
              "Saying catalyst increases collision frequency — it increases success fraction.",
            ],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an energy profile diagram, ΔH is shown as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The length of the curve" },
              { id: "b", text: "The area under the curve" },
              {
                id: "c",
                text: "The difference between product and reactant energy levels",
              },
              { id: "d", text: "The height of the peak" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ΔH",
                statement: "ΔH = products − reactants energy levels.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H = E_{prod} - E_{react}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The difference between product and reactant energy levels",
            commonErrors: ["Confusing ΔH with Ea (peak height)."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the energy profile of an endothermic reaction with a catalyst.",
          figure: energyProfileFigure({
            exo: false,
            catalyst: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "Endothermic profile (products higher, ΔH > 0); the catalysed dashed curve has a lower Ea peak with unchanged ΔH.",
          }),
          parts: [
            {
              label: "a",
              prompt: "State relative energies of reactants and products.",
              marks: 3,
            },
            { label: "b", prompt: "Label Ea and ΔH on the diagram.", marks: 3 },
            {
              label: "c",
              prompt: "Explain the effect of the catalyst.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement:
                  "Endothermic: products higher; catalyst lowers peak, same ΔH.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Products higher than reactants.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "ΔH positive.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ea = reactants to peak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "ΔH = products − reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct labels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Lower peak via alternative pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Same ΔH, faster rate.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) products higher, ΔH>0 (b) Ea=reactants→peak (c) lower peak, same ΔH, faster",
            commonErrors: [
              "In (a) drawing products lower — that is exothermic.",
            ],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about a catalyst on an energy profile is true?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is consumed during the reaction" },
              { id: "b", text: "It raises the peak" },
              { id: "c", text: "It lowers Ea and is not consumed" },
              { id: "d", text: "It changes ΔH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Lowers Ea; unchanged at end.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lower } E_a, \\text{ not consumed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It lowers Ea and is not consumed",
            commonErrors: ["Thinking catalyst is used up."],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Reactants are at 80 kJ/mol and the transition state peak is at 200 kJ/mol. What is Ea?",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "reactants = 80",
            productsLabel: "products",
            caption: "Ea = peak − reactants = 200 − 80 kJ/mol.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 120, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ea",
                statement: "Ea = peak − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Ea = 200 − 80.",
                working: "E_a = 200 - 80",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "120 kJ/mol",
            commonErrors: [
              "Subtracting reactants from products instead of peak.",
            ],
          },
        },
        {
          id: "olchem-u5-energy-profiles-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For an exothermic reaction, the energy released equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Peak − products only" },
              { id: "b", text: "Peak − reactants" },
              { id: "c", text: "Products − reactants" },
              { id: "d", text: "Reactants − products" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement:
                  "Energy released = reactants level − products level.",
              },
            ],
            steps: [
              {
                reasoning: "Energy released is the downward drop.",
                working: "E_{released} = E_{react} - E_{prod}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Reactants − products",
            commonErrors: ["Confusing with ΔH sign convention."],
          },
        },
      ],
    },
    {
      id: "olchem-u5-applications",
      title: "Everyday energy changes",
      skill: "Classify everyday processes as exothermic or endothermic.",
      lesson: {
        sections: [
          {
            heading: "Classification",
            body: "| Exothermic (ΔH<0) | Endothermic (ΔH>0) |\n|---|---|\n| Combustion | Thermal decomposition |\n| Respiration | Photosynthesis |\n| Neutralisation | Dissolving NH₄NO₃ |\n| Hand warmers | Cold packs |\n| CaO + H₂O | Electrolysis |",
            figure: APPS_CLASSIFICATION,
          },
          {
            heading: "Practical uses",
            body: "- Hand warmers: Fe oxidation releases heat\n- Self-heating cans: CaO + H₂O → Ca(OH)₂ exothermic\n- Cold packs: NH₄NO₃ dissolves endothermically\n- Thermal decomposition: CaCO₃ → CaO + CO₂ needs heat",
            figure: processFigure(
              [
                {
                  title: "Hand warmer",
                  subtitle: "Fe oxidation — exothermic",
                  icon: "zap",
                },
                {
                  title: "Self-heating can",
                  subtitle: "CaO + H₂O — exothermic",
                  icon: "flask-conical",
                },
                {
                  title: "Cold pack",
                  subtitle: "NH₄NO₃ dissolves — endothermic",
                  icon: "droplets",
                },
                {
                  title: "Thermal decomposition",
                  subtitle: "CaCO₃ → CaO + CO₂ — endothermic",
                  icon: "thermometer",
                },
              ],
              {
                layout: "row",
                caption:
                  "Everyday applications of exothermic (heat released) and endothermic (heat absorbed) processes.",
              },
            ),
          },
          {
            heading: "Key idea",
            body: "Exothermic = feels warm, ΔH negative. Endothermic = feels cold, ΔH positive. Always check: does the process release or absorb heat?",
            figure: acctTable(
              ["Observation", "Classification", "ΔH sign"],
              [
                ["Surroundings warm up", "exothermic", "negative"],
                ["Surroundings cool down", "endothermic", "positive"],
                ["Beaker feels hot", "exothermic", "negative"],
                ["Beaker feels cold", "endothermic", "positive"],
              ],
              {
                title: "Classifying by temperature change",
                caption:
                  "Heat released → surroundings warm → exothermic; heat absorbed → surroundings cool → endothermic.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Is dissolving ammonium nitrate in water exothermic or endothermic?",
          solution:
            "Endothermic — the solution gets cold because heat is absorbed from surroundings.",
          figure: energyProfileFigure({
            exo: false,
            reactantsLabel: "NH₄NO₃(s) + water",
            productsLabel: "solution",
            caption:
              "Endothermic dissolution: products (solution) are higher in energy than the reactants — heat is absorbed and the mixture cools.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u5-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Photosynthesis" },
              { id: "b", text: "Respiration" },
              { id: "c", text: "Combustion" },
              { id: "d", text: "Neutralisation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "Absorbs heat: photosynthesis, decomposition.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{photosynthesis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Photosynthesis",
            commonErrors: ["Respiration is exothermic (releases energy)."],
          },
        },
        {
          id: "olchem-u5-applications-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a cold pack feel cold?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Absorbs heat from surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolution is endothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Absorbs heat from skin/surroundings.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The dissolving reaction inside the cold pack is endothermic — it absorbs heat from your skin and surroundings, so it feels cold.",
            commonErrors: ["Saying 'creates cold' — heat is absorbed."],
          },
        },
        {
          id: "olchem-u5-applications-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why CaO + H₂O is used in self-heating cans.",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "CaO + H₂O",
            productsLabel: "Ca(OH)₂",
            caption:
              "CaO + H₂O → Ca(OH)₂ is strongly exothermic — products sit lower in energy, so heat is released to warm the drink.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "CaO + H₂O releases heat.",
              },
            ],
            steps: [
              { reasoning: "Reaction is exothermic.", marks: 1, markCode: "M" },
              { reasoning: "Releases heat energy.", marks: 1, markCode: "M" },
              { reasoning: "Heats drink contents.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "CaO + H₂O → Ca(OH)₂ is strongly exothermic; the heat released warms the drink without external heating.",
            commonErrors: ["Not identifying it as exothermic."],
          },
        },
        {
          id: "olchem-u5-applications-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Classify processes and explain the energy changes.",
          parts: [
            {
              label: "a",
              prompt: "Classify combustion, photosynthesis, neutralisation.",
              marks: 3,
            },
            { label: "b", prompt: "Explain an endothermic example.", marks: 3 },
            { label: "c", prompt: "Explain an exothermic example.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy changes",
                statement: "Exo: releases heat; endo: absorbs heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Combustion exo.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Photosynthesis endo.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Neutralisation exo.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Any endothermic example.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Absorbs heat → surroundings cool.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "ΔH positive.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any exothermic example.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Releases heat → surroundings warm.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "ΔH negative.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) exo/endo/exo (b) absorbs heat, ΔH>0 (c) releases heat, ΔH<0",
            commonErrors: ["In (a) mixing up photosynthesis and respiration."],
          },
        },
        {
          id: "olchem-u5-applications-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A hand warmer feels warm because the reaction inside it is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A physical change only" },
              { id: "b", text: "Endothermic" },
              { id: "c", text: "Exothermic" },
              { id: "d", text: "Neutral" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hand warmer",
                statement: "Exothermic oxidation releases heat.",
              },
            ],
            steps: [
              {
                reasoning: "Warmth = heat released.",
                working: "\\text{warm} \\Rightarrow \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Exothermic",
            commonErrors: ["Endothermic would feel cold."],
          },
        },
        {
          id: "olchem-u5-applications-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "An instant cold pack feels cold because the process inside is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "A catalyst only" },
              { id: "c", text: "Endothermic" },
              { id: "d", text: "Neutral" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cold pack",
                statement: "Endothermic dissolution absorbs heat.",
              },
            ],
            steps: [
              {
                reasoning: "Cold = heat absorbed.",
                working: "\\text{cold} \\Rightarrow \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Endothermic",
            commonErrors: ["Confusing cold with exothermic."],
          },
        },
        {
          id: "olchem-u5-applications-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a self-heating drink can warm the drink without an external heat source?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Self-heating can",
                statement: "CaO + H₂O exothermic → heat warms drink.",
              },
            ],
            steps: [
              {
                reasoning: "CaO + H₂O is exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Released heat warms contents.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The reaction CaO + H₂O → Ca(OH)₂ inside the can is strongly exothermic, releasing heat that warms the drink.",
            commonErrors: ["Not naming the reaction or energy type."],
          },
        },
        {
          id: "olchem-u5-applications-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cold pack absorbs 2100 J of heat, cooling 500 g of water. By how much does the water temperature fall? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption:
              "Endothermic pack: q = 2100 J absorbed; ΔT = q ÷ (mc) = 2100 ÷ (500 × 4.2).",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "ΔT = q ÷ (mc).",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 2100 ÷ (500 × 4.2) = 1 °C.",
                working: "\\Delta T = \\frac{2100}{2100}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1 °C",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u5-applications-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A hand warmer releases enough heat to warm 100 g of water by 2°C. How much heat is released? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption: "q = mcΔT = 100 × 4.2 × 2 = 840 J released.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 840, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Calorimetry", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "q = 100 × 4.2 × 2.",
                working: "q = 100 \\times 4.2 \\times 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "840 J",
            commonErrors: ["Using 4200 with grams."],
          },
        },
        {
          id: "olchem-u5-applications-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a hand warmer continues to release heat for several hours.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hand warmer",
                statement: "Slow oxidation of iron releases heat gradually.",
              },
            ],
            steps: [
              {
                reasoning: "Iron filings oxidise slowly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxidation is exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slow rate → sustained warmth.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The iron filings undergo slow oxidation — an exothermic reaction — so heat is released gradually over hours rather than all at once.",
            commonErrors: [
              "Saying it 'stores heat' — it generates it chemically.",
            ],
          },
        },
        {
          id: "olchem-u5-applications-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Electrolysis of an ionic compound is classified as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Endothermic" },
              { id: "b", text: "Neutral" },
              { id: "c", text: "A physical change" },
              { id: "d", text: "Exothermic" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electrolysis",
                statement: "Requires electrical energy → endothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Energy input needed.",
                working: "\\text{electrical energy in}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Endothermic",
            commonErrors: ["Confusing with cells which release energy."],
          },
        },
        {
          id: "olchem-u5-applications-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A hand warmer releases 1500 J of heat, warming 200 g of water. What is the temperature rise? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption: "ΔT = q ÷ (mc) = 1500 ÷ (200 × 4.2) ≈ 1.8 °C.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.8, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "ΔT = q ÷ (mc).",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 1500 ÷ (200 × 4.2) = 1.79 ≈ 1.8 °C.",
                working: "\\Delta T = \\frac{1500}{840}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1.8 °C",
            commonErrors: ["Rounding to 1.79 — 1.8 acceptable."],
          },
        },
        {
          id: "olchem-u5-applications-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the energy changes in three practical applications.",
          parts: [
            { label: "a", prompt: "Explain the hand warmer.", marks: 3 },
            { label: "b", prompt: "Explain the cold pack.", marks: 3 },
            { label: "c", prompt: "Explain the self-heating can.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Applications",
                statement: "Hand warmer/can exothermic; cold pack endothermic.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Iron oxidation exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Releases heat.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Warms hands.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Dissolution endothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Absorbs heat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cools surroundings.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CaO + H₂O exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Releases heat.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Heats drink.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Fe oxidation exo → warmth (b) dissolution endo → cold (c) CaO+H₂O exo → hot drink",
            commonErrors: ["Reversing cold pack — it absorbs heat."],
          },
        },
        {
          id: "olchem-u5-applications-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Thermal decomposition of calcium carbonate requires:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A catalyst only" },
              { id: "b", text: "No energy input" },
              { id: "c", text: "Heat energy input (endothermic)" },
              { id: "d", text: "Cooling" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Thermal decomposition",
                statement: "Endothermic — needs heat.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{decomposition} = \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Heat energy input (endothermic)",
            commonErrors: ["Thinking decomposition releases heat."],
          },
        },
        {
          id: "olchem-u5-applications-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why photosynthesis is described as endothermic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Photosynthesis",
                statement: "Absorbs light energy; ΔH positive.",
              },
            ],
            steps: [
              {
                reasoning: "Uses light energy to build glucose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy absorbed from surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH positive → endothermic.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Photosynthesis absorbs light energy to convert CO₂ and water into glucose, so energy is taken in — ΔH positive (endothermic).",
            commonErrors: [
              "Saying plants 'produce' energy — they store absorbed energy.",
            ],
          },
        },
        {
          id: "olchem-u5-applications-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The enthalpy change ΔH for an exothermic reaction is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Negative" },
              { id: "b", text: "Positive" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Always positive" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement: "ΔH negative — energy released.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Negative",
            commonErrors: ["Confusing with endothermic."],
          },
        },
        {
          id: "cieolc-u5-applications-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A hand warmer is used to warm 150 g of water. The temperature rises from 18.0 °C to 26.5 °C. (a) Calculate the temperature rise. (b) Calculate the heat energy released by the reaction inside the hand warmer. (c) State whether the reaction is exothermic or endothermic. (c = 4.2 J/g°C)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Mass of water", "150 g"],
              ["Specific heat capacity", "4.2 J/g°C"],
              ["Initial temperature", "18.0 °C"],
              ["Final temperature", "26.5 °C"],
            ],
            {
              title: "Calorimetry data — hand warmer",
              caption:
                "ΔT = final − initial; q = mcΔT gives the heat released to the water.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8.5, unit: "°C" },
              { label: "b", answer: 5355, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "ΔT = T_final − T_initial; q = mcΔT.",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 26.5 − 18.0 = 8.5 °C.",
                working: "\\Delta T = 26.5 - 18.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "q = mcΔT = 150 × 4.2 × 8.5.",
                working: "q = 150 \\times 4.2 \\times 8.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "q = 5355 J released.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Heat released to surroundings → exothermic (ΔH negative).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8.5 °C (b) 5355 J (c) exothermic",
            commonErrors: [
              "Using 4200 J/kg°C with mass in grams — use 4.2 J/g°C.",
              "Classifying as endothermic — the water warmed, so heat was released.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u5-profiles-apps-notes",
      title: "Energy profiles and applications — revision notes",
      summary:
        "Energy profile diagrams, catalysts, everyday exo/endo processes.",
      sections: [
        {
          heading: "Key facts",
          body: "Peak=Ea, level difference=ΔH. Catalyst lowers Ea not ΔH. Exothermic: combustion, respiration, neutralisation, hand warmers. Endothermic: photosynthesis, decomposition, cold packs.",
        },
        {
          heading: "Exam technique",
          body: "- Exothermic ΔH<0, products lower on diagram.\n- Endothermic ΔH>0, products higher.\n- Catalyst: lower peak, same ΔH.",
        },
      ],
    },
  ],
};
