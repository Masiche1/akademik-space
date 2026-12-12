import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  calorimeterFigure,
  compareTables,
  energyProfileFigure,
} from "../figures.ts";

const EXO_ENDO_TABLE = compareTables(
  {
    title: "Exothermic (ΔH < 0)",
    columns: ["Feature", "Detail"],
    rows: [
      ["Energy flow", "released to surroundings"],
      ["Examples", "combustion, respiration, neutralisation"],
      ["Temperature", "surroundings warm up"],
      ["Products", "lower energy than reactants"],
    ],
  },
  {
    title: "Endothermic (ΔH > 0)",
    columns: ["Feature", "Detail"],
    rows: [
      ["Energy flow", "absorbed from surroundings"],
      ["Examples", "thermal decomposition, photosynthesis"],
      ["Temperature", "surroundings cool down"],
      ["Products", "higher energy than reactants"],
    ],
  },
  {
    caption: "Exothermic releases heat (exo = out); endothermic takes heat in.",
  },
);

const BOND_ENERGY_TABLE = acctTable(
  ["Bond", "Mean bond energy / kJ mol⁻¹"],
  [
    ["H–H", "436"],
    ["C–C", "348"],
    ["C–H", "413"],
    ["O=O", "498"],
    ["C=O", "805"],
    ["O–H", "463"],
  ],
  {
    title: "Selected mean bond energies",
    caption:
      "Energy needed to break one mole of bonds; forming the same bonds releases the same energy.",
  },
);

export const lesson151: Lesson = {
  id: "olchem-u5-lesson-5-1",
  code: "5-1",
  title: "Exothermic and Endothermic Reactions",
  goal: "I CAN distinguish exothermic and endothermic reactions and describe energy changes and calorimetry.",
  standards: ["5070 5.1", "5070 5.2"],
  vocabulary: [
    {
      term: "Exothermic",
      definition: "Releases energy to surroundings (ΔH negative).",
    },
    {
      term: "Endothermic",
      definition: "Absorbs energy from surroundings (ΔH positive).",
    },
    {
      term: "Enthalpy change (ΔH)",
      definition: "Heat energy change in a reaction at constant pressure.",
    },
    {
      term: "Activation energy",
      definition: "Minimum energy needed to start a reaction.",
    },
    {
      term: "Calorimetry",
      definition: "Measuring heat energy changes using temperature change.",
    },
    {
      term: "Bond energy",
      definition:
        "Energy needed to break one mole of bonds (endothermic) or released forming them (exothermic).",
    },
    {
      term: "Energy level diagram",
      definition: "Shows energy of reactants/products and activation energy.",
    },
    {
      term: "Catalyst",
      definition:
        "Speeds up reaction by lowering activation energy; not consumed.",
    },
  ],
  concepts: [
    {
      id: "olchem-u5-exo-endo",
      title: "Energy changes in reactions",
      skill:
        "Distinguish exothermic and endothermic reactions using energy level diagrams.",
      lesson: {
        sections: [
          {
            heading: "Exothermic vs endothermic",
            body: "| | Exothermic | Endothermic |\n|---|---|---|\n| Energy flow | released to surroundings | absorbed from surroundings |\n| ΔH | negative | positive |\n| Examples | combustion, respiration, neutralisation | thermal decomposition, photosynthesis |\n| Temperature | surroundings warm up | surroundings cool down |",
            figure: EXO_ENDO_TABLE,
          },
          {
            heading: "Energy level diagram",
            body: "Exothermic: products **lower** energy than reactants (energy released = drop).\nEndothermic: products **higher** energy (energy absorbed = rise).\nActivation energy = peak − reactants, always positive.",
            figure: energyProfileFigure({
              exo: true,
              caption:
                "Exothermic profile: products sit lower than reactants. For an endothermic reaction the profile is inverted — products higher than reactants.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Calorimetry",
            statement:
              "$q = mc\\Delta T$ ($m$ = mass, $c$ = specific heat capacity 4.18 J/g°C for water)",
          },
        ],
        workedExample: {
          problem:
            "Classify: burning methane; thermal decomposition of calcium carbonate.",
          solution:
            "Burning methane: exothermic (combustion releases energy). Thermal decomposition of CaCO₃: endothermic (absorbs heat to break down).",
          figure: compareTables(
            {
              title: "CH₄ + 2O₂ → CO₂ + 2H₂O",
              columns: ["Feature", "Detail"],
              rows: [
                ["Type", "exothermic"],
                ["ΔH", "negative"],
                ["Energy level", "products lower than reactants"],
              ],
            },
            {
              title: "CaCO₃ → CaO + CO₂",
              columns: ["Feature", "Detail"],
              rows: [
                ["Type", "endothermic"],
                ["ΔH", "positive"],
                ["Energy level", "products higher than reactants"],
              ],
            },
            {
              caption:
                "Combustion releases energy; thermal decomposition must absorb heat to proceed.",
            },
          ),
        },
      },
      questions: [
        {
          id: "olchem-u5-exo-endo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of reaction releases energy to the surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Endothermic" },
              { id: "c", text: "Both equally" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exothermic",
                statement: "Energy released (exo = out).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{exo = out}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Exothermic",
            commonErrors: ["Confusing 'exo' prefix meaning."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the sign of ΔH for an exothermic reaction and give one example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement: "ΔH negative; e.g. combustion/neutralisation.",
              },
            ],
            steps: [
              { reasoning: "Negative sign.", marks: 1, markCode: "M" },
              { reasoning: "Example.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "ΔH is negative; e.g. combustion of methane or neutralisation.",
            commonErrors: ["Positive sign — that's endothermic."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why photosynthesis is endothermic using an energy level diagram description.",
          figure: energyProfileFigure({
            exo: false,
            reactantsLabel: "6CO₂ + 6H₂O",
            productsLabel: "C₆H₁₂O₆ + 6O₂",
            caption:
              "Endothermic profile: the glucose products sit higher in energy than the reactants — light energy is absorbed (ΔH positive).",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Products higher energy; energy absorbed.",
              },
            ],
            steps: [
              {
                reasoning: "Photosynthesis stores energy in glucose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy absorbed from light → ΔH positive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products higher than reactants on diagram.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Photosynthesis absorbs light energy to build glucose, so products have higher energy than reactants — ΔH positive (endothermic).",
            commonErrors: ["Saying plants 'create' energy — they absorb it."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe how to measure the energy released in a reaction using calorimetry.",
          figure: calorimeterFigure({
            caption:
              "Calorimetry: react in an insulated vessel and record the temperature rise of the water; q = mcΔT.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe the experimental setup.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the formula for heat energy.",
              marks: 2,
            },
            { label: "c", prompt: "List two sources of error.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "q = mcΔT; measure temp rise of water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reactants in insulated container with thermometer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Measure temp before/after.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete setup.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "q = mcΔT.",
                working: "q = mc\\Delta T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State with variables.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat loss to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Incomplete reaction / impurities.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid error.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) insulated reaction, thermometer, ΔT (b) q=mcΔT (c) heat loss, incomplete reaction",
            commonErrors: ["In (c) only one error — need two."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Thermal decomposition of CaCO₃" },
              { id: "b", text: "Combustion of methane" },
              { id: "c", text: "Neutralisation of HCl and NaOH" },
              { id: "d", text: "Respiration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "Absorbs heat: decomposition, photosynthesis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall examples.",
                working: "\\text{decomposition} = \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Thermal decomposition of CaCO₃",
            commonErrors: ["Combustion and neutralisation are exothermic."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the sign of ΔH for an endothermic reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Depends on temperature" },
              { id: "b", text: "Zero" },
              { id: "c", text: "Positive" },
              { id: "d", text: "Negative" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "ΔH positive — heat absorbed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H > 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Positive",
            commonErrors: ["Confusing with exothermic (negative)."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A reaction absorbs 840 J of heat, warming 100 g of water. What is the temperature rise? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption:
              "Heat absorbed by the reaction warms the water: q = mcΔT with m = 100 g, c = 4.2 J/g°C.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "°C" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Calorimetry", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "ΔT = q ÷ (mc) = 840 ÷ 420.",
                working: "\\Delta T = \\frac{840}{100 \\times 4.2}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 °C",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Classify the neutralisation of HCl by NaOH as exothermic or endothermic and state what happens to the surroundings.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Neutralisation",
                statement: "Exothermic; surroundings warm.",
              },
            ],
            steps: [
              {
                reasoning: "Neutralisation releases heat → exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Surroundings temperature rises.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic — the surroundings warm up as heat is released (ΔH negative).",
            commonErrors: [
              "Classifying as endothermic — it is strongly exothermic.",
            ],
          },
        },
        {
          id: "olchem-u5-exo-endo-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "During a reaction the beaker and its contents feel cold. The reaction is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Endothermic" },
              { id: "c", text: "A catalyst" },
              { id: "d", text: "Neither — temperature is unrelated" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Absorbs heat → surroundings cool.",
              },
            ],
            steps: [
              {
                reasoning: "Cooling surroundings = heat absorbed.",
                working: "\\text{cold} \\Rightarrow \\text{endo}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Endothermic",
            commonErrors: ["Reversing — exothermic makes surroundings warm."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why respiration is classified as an exothermic reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "Energy released to surroundings; ΔH negative.",
              },
            ],
            steps: [
              {
                reasoning: "Respiration releases energy for cell activities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy released → ΔH negative.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products lower energy than reactants.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Respiration releases energy to the surroundings (used by cells), so ΔH is negative — exothermic.",
            commonErrors: ["Saying 'uses energy' — it releases usable energy."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What heat energy is released when 50 g of water warms by 3°C? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption:
              "q = mcΔT = 50 × 4.2 × 3 — the released heat warms the water.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 630, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Calorimetry", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "q = 50 × 4.2 × 3.",
                working: "q = 50 \\times 4.2 \\times 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "630 J",
            commonErrors: ["Using 4200 with grams — use 4.2 J/g°C."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process releases energy to the surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combustion" },
              { id: "b", text: "Cold pack dissolving" },
              { id: "c", text: "Thermal decomposition" },
              { id: "d", text: "Photosynthesis" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement:
                  "Releases heat: combustion, respiration, neutralisation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall examples.",
                working: "\\text{combustion} = \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Combustion",
            commonErrors: ["Photosynthesis and decomposition are endothermic."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the energy changes in an exothermic reaction.",
          parts: [
            {
              label: "a",
              prompt: "Define exothermic and state the sign of ΔH.",
              marks: 3,
            },
            { label: "b", prompt: "Give two examples.", marks: 3 },
            {
              label: "c",
              prompt: "Explain the effect on the surroundings' temperature.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "Releases energy; ΔH negative; surroundings warm.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Releases energy to surroundings.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "ΔH negative.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Combustion / neutralisation / respiration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Second valid example.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Heat transferred to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Temperature rises.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) releases energy, ΔH<0 (b) e.g. combustion, neutralisation (c) surroundings warm",
            commonErrors: ["In (b) giving endothermic examples."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The thermal decomposition of calcium carbonate, CaCO₃ → CaO + CO₂, has ΔH:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Positive" },
              { id: "c", text: "Negative" },
              { id: "d", text: "Cannot be determined" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Thermal decomposition",
                statement: "Endothermic — requires heat input.",
              },
            ],
            steps: [
              {
                reasoning: "Decomposition absorbs heat.",
                working: "\\Delta H > 0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Positive",
            commonErrors: ["Thinking all reactions with energy release heat."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A reaction absorbs 5000 J of heat energy, warming 250 g of water. By how much does the water temperature rise? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption: "q = mcΔT → ΔT = q ÷ (mc) = 5000 ÷ (250 × 4.2).",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4.8, unit: "°C" }],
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
                reasoning: "ΔT = 5000 ÷ (250 × 4.2) = 4.76 ≈ 4.8 °C.",
                working: "\\Delta T = \\frac{5000}{1050}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4.8 °C",
            commonErrors: ["Rounding errors — 5000/1050 = 4.76."],
          },
        },
        {
          id: "olchem-u5-exo-endo-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which everyday process is exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Instant cold pack" },
              { id: "b", text: "Photosynthesis in a leaf" },
              { id: "c", text: "Thermal decomposition of limestone" },
              { id: "d", text: "Hand warmer (iron oxidation)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement: "Releases heat: hand warmers, combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Iron oxidation releases heat.",
                working: "\\text{Fe oxidation} = \\text{exo}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Hand warmer (iron oxidation)",
            commonErrors: ["Cold packs and decomposition are endothermic."],
          },
        },
      ],
    },
    {
      id: "olchem-u5-bond-energies",
      title: "Bond energies and activation energy",
      skill:
        "Explain how bond breaking/forming determines energy changes and how catalysts work.",
      lesson: {
        sections: [
          {
            heading: "Bond energies",
            body: "Breaking bonds = **endothermic** (absorbs energy).\nForming bonds = **exothermic** (releases energy).\n\nNet ΔH = (energy to break bonds) − (energy released forming bonds). Exothermic if more energy released than absorbed.",
            figure: compareTables(
              {
                title: "Bonds broken — endothermic",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Energy flow", "absorbed from surroundings"],
                  ["Effect", "needed to start the reaction"],
                ],
              },
              {
                title: "Bonds formed — exothermic",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Energy flow", "released to surroundings"],
                  ["Effect", "determines overall ΔH sign"],
                ],
              },
              {
                caption:
                  "Net ΔH = energy to break bonds − energy released forming bonds.",
              },
            ),
          },
          {
            heading: "Activation energy and catalysts",
            body: "**Activation energy (Ea)** = energy needed to start reaction — the 'hump' on the energy diagram.\n**Catalyst** provides alternative pathway with **lower Ea** → more particles have enough energy → faster rate. Catalyst not consumed, doesn't change ΔH.",
            figure: energyProfileFigure({
              exo: true,
              catalyst: true,
              caption:
                "The dashed catalysed pathway has a lower activation-energy peak; the overall ΔH is unchanged.",
            }),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does a catalyst speed up a reaction without being used up?",
          solution:
            "It provides an alternative pathway with lower activation energy; more particles can react per second, but the catalyst itself is regenerated unchanged.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "Catalysed pathway (dashed): lower Ea peak, same reactant and product levels — ΔH unchanged.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u5-bond-energies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Is breaking a chemical bond endothermic or exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Depends on bond" },
              { id: "b", text: "Endothermic" },
              { id: "c", text: "Exothermic" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond breaking",
                statement: "Always endothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{break = endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Endothermic",
            commonErrors: ["Reversing — forming bonds is exothermic."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State how a catalyst affects activation energy and reaction rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Lowers Ea → faster rate; not consumed.",
              },
            ],
            steps: [
              { reasoning: "Lowers Ea.", marks: 1, markCode: "M" },
              { reasoning: "Rate increases.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A catalyst lowers activation energy, so more particles have sufficient energy to react — increasing rate without being consumed.",
            commonErrors: ["Saying catalyst changes ΔH — it doesn't."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a reaction is exothermic in terms of bond energies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bond energies",
                statement:
                  "Exothermic when bonds formed release more than breaking absorbs.",
              },
            ],
            steps: [
              {
                reasoning: "Breaking bonds absorbs energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forming bonds releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Released > absorbed → net exothermic.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "When the energy released forming new bonds exceeds the energy absorbed breaking old bonds, the net energy change is released — exothermic.",
            commonErrors: ["Only mentioning one side of the energy balance."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the energy profile of an exothermic reaction with and without a catalyst.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            caption:
              "Uncatalysed (solid) vs catalysed (dashed) profiles: same ΔH, lower Ea peak with catalyst.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe reactants, products and ΔH on the diagram.",
              marks: 3,
            },
            { label: "b", prompt: "Label activation energy.", marks: 2 },
            {
              label: "c",
              prompt: "Explain the effect of a catalyst on the diagram.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement:
                  "Exothermic: products lower; catalyst lowers Ea peak.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Products lower energy than reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "ΔH negative (downward).",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ea = reactants to peak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Label correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Catalyst gives lower peak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Same ΔH (start/end unchanged).",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Faster rate.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) products lower, ΔH negative (b) Ea=reactants→peak (c) catalyst lowers peak, same ΔH, faster",
            commonErrors: [
              "In (c) showing different ΔH — catalyst doesn't change it.",
            ],
          },
        },
        {
          id: "olchem-u5-bond-energies-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Is forming a chemical bond endothermic or exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Endothermic" },
              { id: "d", text: "Only for ionic bonds" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond forming",
                statement: "Always exothermic — energy released.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{form} = \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Exothermic",
            commonErrors: ["Reversing with bond breaking."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does a catalyst have on the overall enthalpy change ΔH of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It makes ΔH more negative" },
              { id: "b", text: "It makes ΔH zero" },
              { id: "c", text: "It makes ΔH more positive" },
              { id: "d", text: "It does not change ΔH" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Lowers Ea only; ΔH unchanged.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H \\text{ unchanged}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It does not change ΔH",
            commonErrors: ["Thinking catalyst changes energy released."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The H–H bond energy is 436 kJ/mol. How much energy is needed to break 2 mol of H–H bonds?",
          figure: BOND_ENERGY_TABLE,
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 872, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy",
                statement: "E = bond energy × moles.",
              },
            ],
            steps: [
              {
                reasoning: "2 × 436.",
                working: "2 \\times 436 = 872",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "872 kJ",
            commonErrors: [
              "Using kJ/mol as if per molecule — multiply by moles.",
            ],
          },
        },
        {
          id: "olchem-u5-bond-energies-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a catalyst not change the enthalpy change of a reaction?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement:
                  "Same reactants and products → same ΔH; only pathway differs.",
              },
            ],
            steps: [
              {
                reasoning: "ΔH depends only on reactants and products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Catalyst only lowers Ea via different pathway.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "ΔH depends only on the energy difference between reactants and products, which are unchanged — the catalyst only provides a lower-energy pathway.",
            commonErrors: ["Saying catalyst 'uses up' energy."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On an energy profile diagram, activation energy is measured from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Products to the peak only" },
              { id: "b", text: "Peak to products" },
              { id: "c", text: "Reactants to the peak" },
              { id: "d", text: "Reactants to products" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ea",
                statement: "Ea = reactants level to peak.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a = \\text{peak} - \\text{reactants}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Reactants to the peak",
            commonErrors: ["Confusing Ea with ΔH."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a reaction, 800 kJ is absorbed breaking bonds and 1000 kJ is released forming bonds. What is ΔH per mole?",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "Net ΔH = energy absorbed breaking bonds − energy released forming bonds = 800 − 1000 kJ.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -200, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energies",
                statement: "ΔH = energy broken − energy formed.",
              },
            ],
            steps: [
              {
                reasoning: "ΔH = 800 − 1000 = −200 kJ/mol.",
                working: "\\Delta H = 800 - 1000",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−200 kJ/mol",
            commonErrors: ["Reversing the subtraction → +200."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a reaction is endothermic in terms of bond energies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bond energies",
                statement:
                  "Endothermic when bonds broken absorb more than bonds formed release.",
              },
            ],
            steps: [
              {
                reasoning: "Breaking bonds absorbs energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forming bonds releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Absorbed > released → net endothermic.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "When the energy absorbed breaking bonds exceeds the energy released forming new bonds, the net change is absorbed — endothermic.",
            commonErrors: ["Only discussing one side of the balance."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Activation energy is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Minimum energy needed for the reaction to start",
              },
              { id: "b", text: "Energy of the products" },
              { id: "c", text: "Energy released by the reaction" },
              { id: "d", text: "Energy given out to surroundings" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ea",
                statement: "Minimum energy for reaction to occur.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a = \\text{minimum energy}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Minimum energy needed for the reaction to start",
            commonErrors: ["Confusing with ΔH."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the energy profile of an endothermic reaction.",
          figure: energyProfileFigure({
            exo: false,
            catalyst: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "Endothermic profile: products sit higher than reactants (ΔH positive); catalyst lowers the peak only.",
          }),
          parts: [
            {
              label: "a",
              prompt: "State the relative energies of reactants and products.",
              marks: 3,
            },
            { label: "b", prompt: "Label activation energy and ΔH.", marks: 3 },
            {
              label: "c",
              prompt: "Explain the effect of a catalyst.",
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
                reasoning: "Products higher energy than reactants.",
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
                reasoning: "ΔH = products − reactants > 0.",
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
                reasoning: "Lower peak = lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "ΔH unchanged.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Faster rate.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) products higher, ΔH>0 (b) Ea=reactants→peak, ΔH=products−reactants (c) lower peak, same ΔH, faster",
            commonErrors: ["Drawing products lower — that is exothermic."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A catalyst speeds up a reaction by providing:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "More energy to the reactants" },
              {
                id: "b",
                text: "An alternative pathway with lower activation energy",
              },
              { id: "c", text: "Stronger bonds" },
              { id: "d", text: "A larger ΔH" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Alternative pathway, lower Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lower } E_a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** An alternative pathway with lower activation energy",
            commonErrors: ["Saying catalyst adds energy."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "The C–C bond energy is 348 kJ/mol. How much energy is needed to break 3 mol of C–C bonds?",
          figure: BOND_ENERGY_TABLE,
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1044, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy",
                statement: "E = bond energy × moles.",
              },
            ],
            steps: [
              {
                reasoning: "3 × 348.",
                working: "3 \\times 348 = 1044",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1044 kJ",
            commonErrors: ["Dividing by 3 instead of multiplying."],
          },
        },
        {
          id: "olchem-u5-bond-energies-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about bond energies is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Forming bonds releases energy" },
              { id: "b", text: "Forming bonds absorbs energy" },
              { id: "c", text: "Bond energies are always positive changes" },
              { id: "d", text: "Breaking bonds releases energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond energies",
                statement: "Break = endothermic; form = exothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{form bonds} = \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Forming bonds releases energy",
            commonErrors: ["Reversing break/form energy changes."],
          },
        },
        {
          id: "cieolc-u5-bond-energies-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table lists mean bond energies. For the reaction CH₄ + 2O₂ → CO₂ + 2H₂O, calculate: (a) the total energy needed to break all the bonds in the reactants; (b) the total energy released when the bonds in the products form; (c) the enthalpy change ΔH of the reaction.",
          figure: BOND_ENERGY_TABLE,
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2648, unit: "kJ" },
              { label: "b", answer: 3462, unit: "kJ" },
              { label: "c", answer: -814, unit: "kJ/mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energies",
                statement:
                  "ΔH = total bond energy broken − total bond energy formed.",
              },
            ],
            steps: [
              {
                reasoning: "Break 4 C–H + 2 O=O: 4 × 413 + 2 × 498 = 2648 kJ.",
                working: "4 \\times 413 + 2 \\times 498 = 2648",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Form 2 C=O + 4 O–H: 2 × 805 + 4 × 463 = 3462 kJ.",
                working: "2 \\times 805 + 4 \\times 463 = 3462",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH = 2648 − 3462.",
                working: "\\Delta H = 2648 - 3462",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH = −814 kJ/mol (exothermic, negative sign).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2648 kJ (b) 3462 kJ (c) ΔH = −814 kJ/mol",
            commonErrors: [
              "Forgetting to multiply bond energies by the number of bonds broken/formed.",
              "Reversing the subtraction — broken minus formed gives the sign.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u5-energetics-notes",
      title: "Chemical energetics — revision notes",
      summary:
        "Exothermic (ΔH<0) vs endothermic (ΔH>0), bond energies, activation energy, calorimetry.",
      sections: [
        {
          heading: "Key facts",
          body: "Exothermic: releases energy, ΔH negative (combustion, neutralisation). Endothermic: absorbs, ΔH positive (photosynthesis, thermal decomposition). Break bonds = endo; form = exo. Catalyst lowers Ea, not ΔH. q = mcΔT.",
        },
        {
          heading: "Exam technique",
          body: "- Energy level diagram: exothermic = products lower than reactants.\n- Catalyst: lower peak, same overall energy change.",
        },
      ],
    },
  ],
};
