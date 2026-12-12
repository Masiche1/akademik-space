import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
} from "../figures.ts";

export const lesson43: Lesson = {
  id: "edialchem-u4-lesson-4-3",
  code: "4-3",
  title: "Organic Synthesis",
  goal: "I CAN plan and describe multi-step organic synthesis routes.",
  standards: ["IC4 Organic chemistry II", "Organic synthesis"],
  vocabulary: [
    {
      term: "Synthesis",
      definition: "Building complex molecules from simpler ones via reactions.",
    },
    {
      term: "Route",
      definition:
        "Sequence of reactions converting starting material to product.",
    },
    {
      term: "Protecting group",
      definition: "Temporary group preventing unwanted reaction at site.",
    },
    {
      term: "Retrosynthesis",
      definition: "Working backwards from target to plan synthesis.",
    },
  ],
  concepts: [
    {
      id: "edialchem-u4-synthesis",
      title: "Planning organic syntheses",
      skill:
        "Identify functional group interconversions and design synthesis routes.",
      lesson: {
        sections: [
          {
            heading: "Functional group interconversions",
            figure: processFigure(
              [
                {
                  title: "Alkane → alkene",
                  subtitle: "cracking / dehydrogenation",
                  icon: "arrow-right",
                },
                {
                  title: "Alkene → alcohol → acid",
                  subtitle: "hydration, then oxidation",
                  icon: "flask",
                },
                {
                  title: "Alcohol → ester",
                  subtitle: "esterification with acid",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Each step changes one functional group — the backbone of synthesis planning.",
              },
            ),
            body: "Key transformations: alkane → alkene (cracking) → alcohol (hydration) → aldehyde/acid (oxidation) → ester (esterification). Alcohol → alkene (dehydration). Alkene → halogenoalkane (addition). Haloalkane → alcohol (hydrolysis). Each step changes one functional group.",
          },
          {
            heading: "Multi-step synthesis",
            figure: processFigure(
              [
                {
                  title: "Target: propanoic acid",
                  subtitle: "needs –COOH group",
                  icon: "book-open",
                },
                {
                  title: "Work backwards",
                  subtitle: "acid ← primary alcohol ← alkene",
                  icon: "arrow-right",
                },
                {
                  title: "Propene → … → acid",
                  subtitle: "each step known reaction",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Retrosynthesis: start from the target and work back to a feasible starting material.",
              },
            ),
            body: "Plan backwards from target: identify needed functional groups → work back to available starting material. E.g. make propanoic acid from propene: propene → propan-2-ol (hydration) → propanone (oxidation) → ... or propene → 1-bromopropane → propan-1-ol → propanoic acid.",
          },
          {
            heading: "Green chemistry",
            figure: acctTable(
              ["Principle", "In practice"],
              [
                ["Atom economy", "choose reactions with few/no byproducts"],
                ["Catalysis", "less energy, fewer side reactions"],
                ["Renewable feedstocks", "biomass instead of petroleum"],
                ["Waste prevention", "design out waste at source"],
              ],
              {
                title: "Green chemistry principles",
                caption:
                  "Industrial synthesis balances yield, cost and environmental impact.",
              },
            ),
            body: "Minimise waste, use renewable feedstocks, atom economy (mass of desired product/total mass). Industrial synthesis optimised for yield, cost, environmental impact. Catalysts reduce waste vs stoichiometric reagents.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement:
              "Atom economy = (M_r desired product / Σ M_r all products) × 100%",
          },
        ],
        workedExample: {
          problem: "Plan synthesis of ethyl ethanoate from ethene.",
          figure: processFigure(
            [
              {
                title: "CH₂=CH₂",
                subtitle: "ethene starting material",
                icon: "atom",
              },
              {
                title: "→ C₂H₅OH → CH₃COOH",
                subtitle: "hydration then oxidation",
                icon: "arrow-right",
              },
              {
                title: "CH₃COOC₂H₅",
                subtitle: "ethyl ethanoate via esterification",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Ethene → ethanol → ethanoic acid → esterify with ethanol.",
            },
          ),
          solution:
            "Ethene → ethanol (hydration) → ethanoic acid (oxidation) → esterification with ethanol → ethyl ethanoate.",
        },
      },
      questions: [
        {
          id: "edialchem-syn-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is retrosynthesis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Planning backwards from target molecule" },
              { id: "b", text: "Measuring yield" },
              { id: "c", text: "Breaking down molecules" },
              { id: "d", text: "Making polymers" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Retrosynthesis",
                statement: "Work backwards to plan route.",
              },
            ],
            steps: [
              {
                reasoning: "Identify target → work back to starting material.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Planning backwards",
          },
        },
        {
          id: "edialchem-syn-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "What reagent converts an alkene to an alcohol?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Hydration",
                statement: "Alkene + steam/H₃PO₄ → alcohol.",
              },
            ],
            steps: [
              {
                reasoning: "Steam with H₃PO₄ catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Addition across C=C → alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethene → ethanol industrially.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Steam + H₃PO₄ → alcohol",
            commonErrors: ["Saying H₂ only."],
          },
        },
        {
          id: "edialchem-syn-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Outline a synthesis of ethanoic acid from ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Oxidation",
                statement: "Primary alcohol → carboxylic acid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethanol + oxidising agent (K₂Cr₂O₇/H₂SO₄ or KMnO₄).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethanol → ethanal → ethanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reflux to ensure complete oxidation.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Distillation separates product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ethanol →(oxidation)→ ethanoic acid",
            commonErrors: ["Stopping at aldehyde."],
          },
        },
        {
          id: "edialchem-syn-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Plan a synthesis of propyl ethanoate from ethene.",
          parts: [
            {
              label: "a",
              prompt: "Identify target functional groups.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Plan steps for alcohol precursor.",
              marks: 4,
            },
            { label: "c", prompt: "Complete synthesis route.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Synthesis planning",
                statement: "Ester needs alcohol + acid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Target: ester propyl ethanoate = propanol + ethanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Need to make both components.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Propan-1-ol from propene: propene → 1-bromopropane → propan-1-ol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Or propene → propan-2-ol (hydration) → ... need 1-ol.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Hydrolysis of halogenoalkane gives alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Propene + HBr → 1-bromopropane (Markovnikov gives 2-bromo actually).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ethanol from ethene hydration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ethanol → ethanoic acid oxidation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Propan-1-ol + ethanoic acid → propyl ethanoate (esterification).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conc. H₂SO₄ catalyst.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ethene→ethanol→ethanoic acid; propene→propanol; esterify",
            commonErrors: ["Wrong alcohol position."],
          },
        },
      ],
    },
    {
      id: "edialchem-u4-green",
      title: "Green chemistry and yield",
      skill:
        "Calculate percentage yield and atom economy and discuss green chemistry principles.",
      lesson: {
        sections: [
          {
            heading: "Percentage yield",
            figure: acctTable(
              ["Quantity", "Mass / g"],
              [
                ["Theoretical yield", "10.0"],
                ["Actual yield", "8.0"],
                ["% yield", "80%"],
              ],
              {
                title: "Percentage yield",
                caption:
                  "%yield = (actual ÷ theoretical) × 100 — losses from side reactions and purification.",
              },
            ),
            body: "Yield = (actual mass/theoretical mass) × 100%. Always less than 100% due to side reactions, incomplete reaction, product loss during purification. High yield = efficient process.",
          },
          {
            heading: "Atom economy",
            figure: acctTable(
              ["Term", "Meaning"],
              [
                ["Atom economy", "M_r of desired product ÷ Σ M_r of all products × 100%"],
                ["100% economy", "addition reaction — every atom ends up in product"],
                ["Low economy", "substitution/elimination — waste byproducts"],
                ["Green choice", "higher atom economy = less waste"],
              ],
              {
                title: "Atom economy",
                caption:
                  "Measures how much of the reactant mass becomes the desired product.",
              },
            ),
            body: "Atom economy = (M_r desired product / Σ M_r all products) × 100%. 100% = all atoms in desired product, no waste. Addition reactions have 100%; substitution/elimination less. Green chemistry prefers high atom economy.",
          },
          {
            heading: "Green chemistry principles",
            figure: processFigure(
              [
                {
                  title: "Prevent waste",
                  subtitle: "design out byproducts",
                  icon: "leaf",
                },
                {
                  title: "Atom economy + catalysis",
                  subtitle: "efficient, low-energy routes",
                  icon: "zap",
                },
                {
                  title: "Renewable & safe",
                  subtitle: "biomass feedstocks, safe solvents",
                  icon: "globe",
                },
              ],
              {
                caption:
                  "Twelve green chemistry principles — minimise waste, energy and hazard.",
              },
            ),
            body: "12 principles: prevent waste, atom economy, less hazardous synthesis, renewable feedstocks, catalysis, energy efficiency, safer solvents, reduce derivatives, catalysis, degradation, real-time pollution prevention, accident prevention. Industrial chemistry balancing cost, yield, environment.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "%yield = (actual/theoretical) × 100%",
          },
          {
            name: "Key formula",
            statement: "Atom economy = M_r(product)/ΣM_r(products) × 100%",
          },
        ],
        workedExample: {
          problem: "Calculate atom economy for CH₄ + Cl₂ → CH₃Cl + HCl.",
          figure: acctTable(
            ["Product", "M_r / g mol⁻¹", "Mass in equation / g"],
            [
              ["CH₃Cl", "50.5", "50.5"],
              ["HCl", "36.5", "36.5"],
              ["Total products", "87.0", "87.0"],
            ],
            {
              title: "Atom economy data",
              caption:
                "Atom economy uses the mass of desired product divided by the total mass of all products.",
            },
          ),
          solution:
            "M_r products: CH₃Cl=50.5, HCl=36.5, total=87. Atom economy = 50.5/87 = 58%.",
        },
      },
      questions: [
        {
          id: "edialchem-green-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 100% atom economy mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fastest reaction" },
              { id: "b", text: "All atoms in desired product, no waste" },
              { id: "c", text: "100% yield" },
              { id: "d", text: "Cheapest process" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Atom economy",
                statement: "All atoms → desired product.",
              },
            ],
            steps: [
              { reasoning: "No byproduct waste.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** All atoms → product",
          },
        },
        {
          id: "edialchem-green-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate percentage yield if 8 g expected but 6 g obtained.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 75, tolerance: 0.1, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Yield",
                statement: "actual/theoretical × 100%.",
              },
            ],
            steps: [
              { reasoning: "%yield = 6/8 × 100.", marks: 1, markCode: "M" },
              { reasoning: "= 75%.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "75%",
            commonErrors: ["Inverting ratio."],
          },
        },
        {
          id: "edialchem-green-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why addition reactions have 100% atom economy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Atom economy",
                statement: "All atoms incorporated into product.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Addition: all reactant atoms end up in single product.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "No byproduct formed.", marks: 1, markCode: "M" },
              {
                reasoning: "E.g. C₂H₄ + Br₂ → C₂H₄Br₂ — all atoms used.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Contrast substitution producing HX waste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "All atoms → product; no waste",
            commonErrors: ["Saying yield = atom economy."],
          },
        },
        {
          id: "edialchem-green-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Discuss green chemistry principles in industrial synthesis.",
          parts: [
            { label: "a", prompt: "Atom economy.", marks: 3 },
            { label: "b", prompt: "Catalysis.", marks: 3 },
            { label: "c", prompt: "Other principles.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Green chemistry",
                statement: "Reduce waste, energy, hazard.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximise atom economy → less waste.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Choose reactions with few byproducts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reduces disposal costs/environmental impact.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Catalysts speed reactions without being consumed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Lower activation energy → less energy needed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Often more selective → fewer side products.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Renewable feedstocks (biomass vs petroleum).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Safer solvents (water vs organic).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Energy efficiency — room temp vs high temp/pressure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Design for degradation — biodegradable products.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Atom economy + catalysis + renewable + safe solvents",
            commonErrors: ["Only mentioning recycling."],
          },
        },
        {
          id: "edialchem-green-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Using the figure, calculate the atom economy for the reaction shown and state whether the process is atom-efficient. Explain why atom economy and percentage yield are different measures.",
          figure: acctTable(
            ["Product", "M_r / g mol⁻¹", "Amount / mol"],
            [
              ["CH₃CH₂Br", "109", "1"],
              ["H₂O", "18", "1"],
              ["Total products", "127", "2"],
            ],
            {
              title: "Reaction product data",
              caption:
                "CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O. The desired product is bromoethane.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
            {
              kind: "method",
              name: "Atom economy",
              statement:
                "Atom economy = mass of desired product / total mass of products × 100%.",
            },
          ],
          steps: [
            {
              reasoning: "Desired product mass = 109 g; total product mass = 109 + 18 = 127 g.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning: "Atom economy = (109 / 127) × 100 = 85.8%.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning: "85.8% is below 100%, so some atoms form the H₂O byproduct and the process is not fully atom-efficient.",
              marks: 1,
              markCode: "A",
            },
            {
              reasoning: "Atom economy measures waste from the equation; percentage yield measures how much actual product was obtained after losses.",
              marks: 1,
              markCode: "R",
            },
          ],
          finalAnswer: "Atom economy = 85.8%; not fully atom-efficient",
          commonErrors: ["Using only the desired product mass in the denominator."],
          },
        },
      ],
    },
  ],
};
