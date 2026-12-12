import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson21: Lesson = {
  id: "esc11-u2-lesson-2-1",
  code: "2-1",
  title: "Quantitative Chemistry: The Mole",
  goal: "I CAN use the mole concept for calculations involving masses, solutions and gases.",
  standards: ["Edexcel IGCSE Combined Science 4SC0 — Chemistry (Y11)"],
  vocabulary: [
    {
      term: "Mole",
      definition:
        "Amount of substance — 6.02×10²³ particles (Avogadro's number).",
    },
    {
      term: "Molar mass",
      definition: "Mass of one mole in grams — from relative atomic mass.",
    },
    {
      term: "Concentration",
      definition: "Amount of solute per volume — mol/dm³.",
    },
    {
      term: "Avogadro's hypothesis",
      definition: "Equal gas volumes at same T,P contain equal moles.",
    },
  ],
  concepts: [
    {
      id: "esc11-u2-mole",
      title: "Moles and Calculations",
      skill: "Calculate moles from mass, concentration and gas volumes.",
      lesson: {
        sections: [
          {
            heading: "The mole concept",
            body: "**Mole** bridges particle count and mass: moles = mass ÷ molar mass (Mr). Molar mass = sum of relative atomic masses (H₂O = 18, CO₂ = 44, NaCl = 58.5). **Avogadro's number** = 6.02×10²³ particles per mole — same for atoms, molecules, ions.\n\n**Concentration** = moles ÷ volume (mol/dm³); rearrange for moles or volume. **Titrations**: moles acid = moles base at endpoint (for 1:1 reactions) → find unknown concentration. Indicator shows endpoint.",
            figure: acctTable(
              ["Quantity", "Formula", "Example"],
              [
                ["Amount (mol)", "$n = \\dfrac{mass}{M_r}$", "18 g H₂O ÷ 18 = 1 mol"],
                ["Concentration", "$c = \\dfrac{n}{V}$  (mol/dm³)", "1 mol in 0.5 dm³ → 2 mol/dm³"],
                ["Gas volume (RTP)", "$n = \\dfrac{V}{24}$", "48 dm³ ÷ 24 = 2 mol"],
                ["Particles", "$N = n \\times 6.02 \\times 10^{23}$", "1 mol = Avogadro's number"],
              ],
              {
                caption:
                  "The mole links mass, volume, concentration and particle count.",
              },
            ),
          },
          {
            heading: "Gas volumes and formulae",
            body: "**Gas molar volume**: at RTP (room temp & pressure) 1 mole gas = 24 dm³. Moles = volume ÷ 24. Ideal gas: PV = nRT (advanced).\n\n**Empirical formula**: simplest whole-number ratio of atoms — from % composition or masses. **Molecular formula**: actual atom counts — empirical × n where n = Mr ÷ empirical Mr. **Reacting masses**: use balanced equation ratios + Mr to predict masses — e.g., 2H₂ + O₂ → 2H₂O means 4g H₂ + 32g O₂ → 36g H₂O.",
            figure: acctTable(
              ["Formula type", "How to find it", "Example"],
              [
                ["Empirical", "Simplest whole-number ratio from % or masses", "CH₂O for glucose data"],
                ["Molecular", "Empirical × n, where $n = \\frac{M_r}{M_{r\\,empirical}}$", "C₆H₁₂O₆ = CH₂O × 6"],
                ["Structural", "Shows atom arrangement", "CH₃CH₂OH vs CH₃OCH₃"],
              ],
              {
                caption:
                  "Empirical gives the ratio; molecular gives the actual atom counts.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Moles", statement: "n = mass ÷ Mr; concentration = n ÷ V." },
          { name: "Gas volume", statement: "At RTP, 1 mol gas = 24 dm³." },
        ],
        workedExample: {
          problem:
            "What mass of CO₂ is produced from 12 g of carbon (Mr C=12, CO₂=44)?",
          solution: "C + O₂ → CO₂; 12g C = 1 mol → 1 mol CO₂ = 44 g.",
          figure: acctTable(
            ["Species", "Mass (g)", "Mᵣ", "Moles"],
            [
              ["C", "12", "12", "1"],
              ["O₂", "32", "32", "1"],
              ["CO₂", "44", "44", "1"],
            ],
            {
              caption:
                "C + O₂ → CO₂: 1 mol of each species — 12 g C makes 44 g CO₂.",
            },
          ),
        },
      },
      questions: [
        {
          id: "esc11-u2-mole-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is the molar mass of H₂SO₄ (H=1, S=32, O=16)?",
          response: {
            type: "numeric",
            parts: [{ label: "Molar mass (g/mol)", answer: 98 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "Sum of atomic masses: 2(1)+32+4(16)=98.",
              },
            ],
            steps: [
              { reasoning: "2+32+64 = 98 g/mol.", marks: 2, markCode: "M" },
            ],
            finalAnswer: "98 g/mol",
            commonErrors: ["Forgetting ×4 oxygens."],
          },
        },
        {
          id: "esc11-u2-mole-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "How many moles are in 0.5 dm³ of 2.0 mol/dm³ NaOH?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Concentration c", "2.0 mol/dm³"],
              ["Volume V", "0.5 dm³"],
              ["n = c × V", "? mol"],
            ],
            {
              caption: "Concentration × volume gives amount in moles.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "Moles", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "n = c × V.",
              },
            ],
            steps: [
              { reasoning: "n = 2.0 × 0.5 = 1 mol.", marks: 3, markCode: "M" },
            ],
            finalAnswer: "1 mol",
            commonErrors: ["Volume in cm³ not converted.", "Inverted formula."],
          },
        },
        {
          id: "esc11-u2-mole-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas occupies 48 dm³ at RTP. Calculate moles.",
          response: { type: "numeric", parts: [{ label: "Moles", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gas molar volume",
                statement: "1 mol = 24 dm³ at RTP.",
              },
            ],
            steps: [
              { reasoning: "n = 48 ÷ 24 = 2 mol.", marks: 4, markCode: "M" },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Used STP volume.", "Not divided by 24."],
          },
        },
        {
          id: "esc11-u2-mole-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "25.0 cm³ of 0.100 mol/dm³ HCl neutralises 20.0 cm³ NaOH.",
          parts: [
            { label: "a", prompt: "Calculate moles of HCl.", marks: 3 },
            {
              label: "b",
              prompt: "Find NaOH concentration (1:1 reaction).",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n_acid = n_base at endpoint for 1:1.",
              },
            ],
            steps: [
              {
                reasoning: "(a) n = c × V = 0.100 × 0.025 = 0.0025 mol.",
                marks: 3,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "(b) Moles NaOH = 0.0025 (1:1).",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "(b) V = 0.020 dm³.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "(b) c = n/V = 0.0025/0.020 = 0.125 mol/dm³.",
                marks: 2,
                markCode: "A",
                part: "b",
              },
            ],
            finalAnswer: "(a) 0.0025 mol (b) 0.125 mol/dm³",
            commonErrors: ["cm³ not converted.", "Wrong ratio assumed."],
          },
        },
      ],
    },
    {
      id: "esc11-u2-organic",
      title: "Organic Chemistry",
      skill:
        "Describe homologous series, hydrocarbons and key organic reactions.",
      lesson: {
        sections: [
          {
            heading: "Hydrocarbons and series",
            body: "**Hydrocarbons**: contain only C and H. **Alkanes** (single bonds, CₙH₂ₙ₊₂): methane, ethane, propane — saturated, unreactive, fuels. **Alkenes** (double bond, CₙH₂ₙ): ethene, propene — unsaturated, reactive (test: decolourise bromine water).\n\n**Functional groups**: -OH alcohols (ethanol — fermentation/fermentation), -COOH carboxylic acids (ethanoic acid — vinegar), ester (-COO- — fruity smells), halogenoalkanes. **Polymers**: addition polymers (polyethene — monomers join, no byproduct), condensation polymers (nylon, polyester — join with water loss).",
            figure: acctTable(
              ["Series", "General formula", "Example", "Key feature"],
              [
                ["Alkanes", "CₙH₂ₙ₊₂", "Methane CH₄", "Saturated — single bonds only"],
                ["Alkenes", "CₙH₂ₙ", "Ethene C₂H₄", "Unsaturated — C=C double bond"],
                ["Alcohols", "CₙH₂ₙ₊₁OH", "Ethanol C₂H₅OH", "–OH functional group"],
                ["Carboxylic acids", "CₙH₂ₙ₊₁COOH", "Ethanoic acid", "–COOH group — vinegar"],
                ["Esters", "CₙH₂ₙ₊₁COOCₘH₂ₘ₊₁", "Ethyl ethanoate", "Fruity smells — flavourings"],
              ],
              {
                caption:
                  "Homologous series differ by CH₂; functional groups define the series.",
              },
            ),
          },
          {
            heading: "Organic reactions",
            body: "**Cracking**: long alkanes → shorter alkanes + alkenes (heat/catalyst — makes petrol + plastics feedstock). **Combustion**: complete → CO₂ + H₂O; incomplete → CO + soot (carbon). **Addition**: alkenes + Br₂/H₂ across double bond. **Fermentation**: glucose → ethanol + CO₂ (yeast, 30-40°C). **Esterification**: carboxylic acid + alcohol → ester + water.\n\n**Uses**: ethanol fuel/solvent, esters flavourings/fragrances, polymers packaging/textiles. Crude oil → fractional distillation separates by boiling point.",
            figure: acctTable(
              ["Reaction", "Word equation", "Industrial use"],
              [
                ["Cracking", "Long alkane → short alkane + alkene", "Petrol + plastics feedstock"],
                ["Combustion (complete)", "Fuel + O₂ → CO₂ + H₂O", "Engines, heating"],
                ["Combustion (incomplete)", "Fuel + limited O₂ → CO + soot", "Dangerous — CO poisoning"],
                ["Addition", "Alkene + Br₂ → dibromoalkane", "Testing for unsaturation"],
                ["Fermentation", "Glucose → ethanol + CO₂", "Alcohol, bread"],
                ["Esterification", "Acid + alcohol → ester + water", "Flavourings, fragrances"],
              ],
              {
                caption:
                  "Key organic reactions — note incomplete combustion produces toxic CO.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Alkanes vs alkenes",
            statement:
              "Alkanes CₙH₂ₙ₊₂ saturated; alkenes CₙH₂ₙ unsaturated (C=C).",
          },
          {
            name: "Bromine test",
            statement: "Alkenes decolourise bromine water; alkanes don't.",
          },
        ],
        workedExample: {
          problem: "Ethene (C₂H₄) + bromine water. What happens?",
          solution:
            "Bromine water decolourises — addition across C=C → 1,2-dibromoethane.",
          figure: acctTable(
            ["Substance", "Role", "Observation"],
            [
              ["Ethene C₂H₄", "Unsaturated reactant", "Decolourises orange bromine water"],
              ["Br₂ (bromine water)", "Test reagent", "Orange → colourless"],
              ["1,2-dibromoethane", "Product", "Forms by addition across C=C"],
            ],
            {
              caption:
                "The bromine test: alkenes decolourise bromine water, alkanes do not.",
            },
          ),
        },
      },
      questions: [
        {
          id: "esc11-u2-organic-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is the general formula of alkanes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₊₂" },
              { id: "b", text: "CₙH₂ₙ" },
              { id: "c", text: "CₙH₂ₙ₋₂" },
              { id: "d", text: "CₙHₙ" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Alkanes",
                statement: "Saturated: CₙH₂ₙ₊₂.",
              },
            ],
            steps: [
              { reasoning: "Alkanes = CₙH₂ₙ₊₂.", marks: 2, markCode: "AO1" },
            ],
            finalAnswer: "**(a)** CₙH₂ₙ₊₂",
            commonErrors: ["Alkenes formula confused."],
          },
        },
        {
          id: "esc11-u2-organic-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why does an alkene decolourise bromine water but an alkane doesn't?",
          figure: acctTable(
            ["Hydrocarbon", "Bonding", "Bromine water result"],
            [
              ["Alkene (C=C)", "Unsaturated — double bond", "Decolourised — Br₂ adds across C=C"],
              ["Alkane (C–C)", "Saturated — single bonds", "Stays orange — no reaction"],
            ],
            {
              caption:
                "Only unsaturated hydrocarbons react with bromine water.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bromine test",
                statement: "Alkenes have C=C → addition reaction consumes Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Alkene has double bond.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Br₂ adds across C=C — consumed.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Alkane saturated — no reaction.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Alkene C=C reacts with Br₂ (addition) → orange colour lost; alkane has no double bond → unchanged.",
            commonErrors: ["Colour change wrong direction.", "No mechanism."],
          },
        },
        {
          id: "esc11-u2-organic-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why cracking is important in the oil industry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cracking",
                statement:
                  "Breaks long alkanes into shorter alkanes + alkenes.",
              },
            ],
            steps: [
              {
                reasoning: "Demand: short chains (petrol) > long.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Cracking produces shorter alkanes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Also produces alkenes → polymers/plastics.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Coherent explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Cracking converts surplus long-chain fractions into needed short-chain fuels + alkene feedstock for plastics.",
            commonErrors: ["Only fuel mention.", "No alkene link."],
          },
        },
        {
          id: "esc11-u2-organic-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Ethanol can be produced by fermentation or hydration of ethene.",
          parts: [
            {
              label: "a",
              prompt: "Write the equation for fermentation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Compare the two production methods.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ethanol production",
                statement:
                  "Fermentation (renewable, slow) vs hydration (fossil fuel, fast).",
              },
            ],
            steps: [
              {
                reasoning: "(a) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (yeast).",
                marks: 3,
                markCode: "AO1",
                part: "a",
              },
              {
                reasoning: "(b) Fermentation: renewable glucose, slow, dilute.",
                marks: 2,
                markCode: "AO2",
                part: "b",
              },
              {
                reasoning: "(b) Hydration: ethene + steam, fast, fossil fuel.",
                marks: 2,
                markCode: "AO2",
                part: "b",
              },
              {
                reasoning:
                  "(b) Both yield ethanol; choice depends on cost/sustainability.",
                marks: 1,
                markCode: "AO3",
                part: "b",
              },
            ],
            finalAnswer:
              "(a) glucose→ethanol+CO₂ (b) fermentation renewable/slow vs hydration fast/fossil",
            commonErrors: ["Wrong equation.", "No comparison."],
          },
        },
      ],
    },
    {
      id: "esc11-u2-analysis",
      title: "Metals, Analysis and Energetics",
      skill:
        "Describe metal reactions, qualitative analysis and energy changes.",
      lesson: {
        sections: [
          {
            heading: "Metal properties and reactions",
            body: "**Reactivity**: K most reactive → Au least. **Extraction**: electrolysis (K-Na-Ca), carbon reduction (Zn-Fe), native/heat (Cu-Ag-Au). **Reactions**: metal + acid → salt + H₂ (above H only); metal + oxygen → oxide; metal carbonate + acid → salt + CO₂ + water.\n\n**Qualitative analysis**: flame tests (Li crimson, Na yellow, K lilac, Ca brick-red, Cu blue-green); precipitation (Cl⁻ + AgNO₃ → white AgCl; SO₄²⁻ + BaCl₂ → white BaSO₄; OH⁻ + Fe³⁺ → brown precipitate).",
            figure: compareTables(
              {
                title: "Flame tests",
                columns: ["Ion", "Flame colour"],
                rows: [
                  ["Li⁺", "Crimson"],
                  ["Na⁺", "Yellow"],
                  ["K⁺", "Lilac"],
                  ["Ca²⁺", "Brick-red"],
                  ["Cu²⁺", "Blue-green"],
                ],
              },
              {
                title: "Precipitation tests",
                columns: ["Ion", "Reagent", "Result"],
                rows: [
                  ["Cl⁻", "AgNO₃", "White AgCl — dissolves in ammonia"],
                  ["Br⁻", "AgNO₃", "Cream AgBr"],
                  ["I⁻", "AgNO₃", "Yellow AgI"],
                  ["SO₄²⁻", "BaCl₂", "White BaSO₄"],
                  ["Fe³⁺ + OH⁻", "NaOH", "Brown Fe(OH)₃"],
                ],
              },
              {
                caption:
                  "Qualitative tests identify ions by colour — flame for metals, precipitation for anions.",
              },
            ),
          },
          {
            heading: "Energetics and equilibrium",
            body: "**Exothermic**: releases heat (ΔH negative) — combustion, respiration, neutralisation. **Endothermic**: absorbs heat (ΔH positive) — photosynthesis, thermal decomposition. **Energy profile**: activation energy peak; catalysts lower it.\n\n**Bond energies**: breaking bonds absorbs energy, forming releases — net = reaction enthalpy. **Industrial equilibrium**: Haber (N₂+3H₂⇌2NH₃ — compromise temp), Contact (SO₂+½O₂⇌SO₃). Le Chatelier already covered Y10 — apply to industrial conditions.",
            figure: acctTable(
              ["Type", "ΔH sign", "Heat flow", "Examples"],
              [
                ["Exothermic", "ΔH < 0", "Released to surroundings", "Combustion, respiration, neutralisation"],
                ["Endothermic", "ΔH > 0", "Absorbed from surroundings", "Photosynthesis, thermal decomposition"],
              ],
              {
                caption:
                  "Energy profiles: exothermic reactions fall in energy; endothermic rise.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Exo/endothermic",
            statement: "Exo releases heat (ΔH<0); endo absorbs (ΔH>0).",
          },
          {
            name: "Flame test",
            statement:
              "Li=crimson, Na=yellow, K=lilac, Ca=brick-red, Cu=blue-green.",
          },
        ],
        workedExample: {
          problem: "A reaction releases 50 kJ heat. Exo or endothermic?",
          solution: "Exothermic — heat released to surroundings (ΔH = −50 kJ).",
          figure: acctTable(
            ["Quantity", "Energy (kJ)"],
            [
              ["Reactants", "200"],
              ["Products", "150"],
              ["ΔH = products − reactants", "−50"],
            ],
            {
              caption:
                "Products sit lower than reactants — the 50 kJ released heats the surroundings.",
            },
          ),
        },
      },
      questions: [
        {
          id: "esc11-u2-analysis-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What colour flame does sodium produce?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yellow" },
              { id: "b", text: "Crimson" },
              { id: "c", text: "Lilac" },
              { id: "d", text: "Brick-red" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Flame test",
                statement: "Na = yellow flame.",
              },
            ],
            steps: [
              { reasoning: "Sodium → yellow.", marks: 2, markCode: "AO1" },
            ],
            finalAnswer: "**(a)** Yellow",
            commonErrors: ["Lithium confused — crimson."],
          },
        },
        {
          id: "esc11-u2-analysis-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A solution forms a white precipitate with AgNO₃ that dissolves in ammonia. What ion is present?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Halide tests",
                statement:
                  "Cl⁻ + AgNO₃ → white AgCl (soluble in ammonia); Br⁻ → cream; I⁻ → yellow.",
              },
            ],
            steps: [
              { reasoning: "White ppt = AgCl.", marks: 1, markCode: "AO2" },
              {
                reasoning: "Ammonia soluble confirms chloride.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Ion = chloride (Cl⁻).", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "Chloride ions (Cl⁻)",
            commonErrors: [
              "Bromide assumed — cream not white.",
              "Sulfate confused.",
            ],
          },
        },
        {
          id: "esc11-u2-analysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the Haber process uses a compromise temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Haber compromise",
                statement:
                  "Exothermic — high T speeds rate but lowers yield; moderate T balances.",
              },
            ],
            steps: [
              {
                reasoning: "Reaction exothermic — heat favours reactants.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "High temp → faster rate but lower equilibrium yield.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Low temp → high yield but too slow.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "~450°C compromise + catalyst.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Moderate temp balances rate vs yield — exothermic reaction needs heat for speed but loses yield.",
            commonErrors: ["Max temp assumed.", "No rate-yield tradeoff."],
          },
        },
        {
          id: "esc11-u2-analysis-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Copper(II) sulfate solution is tested with sodium hydroxide.",
          parts: [
            {
              label: "a",
              prompt: "Describe the observation and write the ionic equation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how you'd confirm it's copper.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Why is NaOH used rather than NH₃ for this test?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Precipitation",
                statement: "Cu²⁺ + 2OH⁻ → blue Cu(OH)₂ precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "(a) Blue precipitate forms.",
                marks: 1,
                markCode: "AO1",
                part: "a",
              },
              {
                reasoning: "(a) Cu²⁺ + 2OH⁻ → Cu(OH)₂.",
                marks: 2,
                markCode: "AO2",
                part: "a",
              },
              {
                reasoning: "(b) Blue colour = copper hydroxide.",
                marks: 2,
                markCode: "AO2",
                part: "b",
              },
              {
                reasoning: "(b) Confirm with excess NH₃ → deep blue solution.",
                marks: 1,
                markCode: "AO3",
                part: "b",
              },
              {
                reasoning: "(c) NH₃ forms soluble complex — no precipitate.",
                marks: 2,
                markCode: "AO2",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) blue ppt, Cu²⁺+2OH⁻→Cu(OH)₂ (b) blue colour + NH₃ test (c) NH₃ dissolves it",
            commonErrors: ["Wrong colour.", "No confirmation."],
          },
        },
        {
          id: "esc11-u2-analysis-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives bond energies for the reaction CH₄ + 2O₂ → CO₂ + 2H₂O. Use the table to calculate the energy change.",
          figure: acctTable(
            ["Bonds broken", "Energy each (kJ/mol)", "Bonds formed", "Energy each (kJ/mol)"],
            [
              ["4 × C–H", "400", "2 × C=O", "800"],
              ["2 × O=O", "500", "4 × O–H", "460"],
            ],
            {
              caption:
                "Bond energies: breaking absorbs energy, forming releases it — ΔH = broken − formed.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Calculate the total energy needed to break all bonds.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the total energy released forming all bonds.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Calculate ΔH (broken − formed).",
              marks: 1,
            },
            {
              label: "d",
              prompt: "State the magnitude of energy released per mole of reaction.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2600, unit: "kJ/mol" },
              { label: "b", answer: 3440, unit: "kJ/mol" },
              { label: "c", answer: -840, unit: "kJ/mol" },
              { label: "d", answer: 840, unit: "kJ/mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energies",
                statement: "ΔH = energy to break − energy released forming.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Broken = 4×400 + 2×500 = 1600 + 1000 = 2600 kJ/mol.",
                working: "4\\times400+2\\times500 = 2600",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Formed = 2×800 + 4×460 = 1600 + 1840 = 3440 kJ/mol.",
                working: "2\\times800+4\\times460 = 3440",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "ΔH = 2600 − 3440 = −840 kJ/mol.",
                working: "2600-3440 = -840",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Magnitude = 840 kJ/mol released (exothermic).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2600 (b) 3440 (c) −840 kJ/mol (d) 840 kJ/mol released",
            commonErrors: [
              "Adding instead of subtracting for ΔH.",
              "Sign error — negative = exothermic.",
            ],
          },
        },
      ],
    },
  ],
};
