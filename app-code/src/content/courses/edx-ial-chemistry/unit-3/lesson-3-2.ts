import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  processFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "edialchem-u3-lesson-3-2",
  code: "3-2",
  title: "Alcohols, Carboxylic Acids and Esters",
  goal: "I CAN describe properties and reactions of alcohols, carboxylic acids and esters.",
  standards: ["IC3 Organic chemistry I", "Oxygen compounds"],
  vocabulary: [
    {
      term: "Alcohol",
      definition: "Organic compound with –OH group (e.g. ethanol).",
    },
    {
      term: "Carboxylic acid",
      definition: "Organic acid with –COOH group (e.g. ethanoic acid).",
    },
    {
      term: "Ester",
      definition: "Compound from carboxylic acid + alcohol (sweet smell).",
    },
    {
      term: "Fermentation",
      definition: "Yeast converting glucose to ethanol + CO₂ without oxygen.",
    },
  ],
  concepts: [
    {
      id: "edialchem-u3-alcohols",
      title: "Alcohols",
      skill: "Describe alcohol structure, properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Alcohols",
            figure: ballStickFigure({
              atoms: [
                { x: 90, y: 130, label: "C", fill: "url(#g-violet)", r: 17 },
                { x: 150, y: 130, label: "C", fill: "url(#g-violet)", r: 17 },
                { x: 205, y: 130, label: "O", fill: "url(#g-rose)", r: 17 },
                { x: 60, y: 185, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 120, y: 185, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 180, y: 185, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 150, y: 55, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 235, y: 130, label: "H", fill: "url(#g-slate)", r: 11 },
              ],
              bonds: [
                [0, 1],
                [1, 2],
                [0, 3],
                [0, 4],
                [1, 5],
                [1, 6],
                [2, 7],
              ],
              labels: [
                {
                  text: "ethanol CH₃CH₂OH — the –OH group makes it polar and H-bonding",
                  at: [160, 220],
                  anchor: "middle",
                },
              ],
              caption:
                "Ethanol: C₂H₅OH — polar –OH group gives water solubility.",
            }),
            body: "General formula CₙH₂ₙ₊₁OH. Functional group –OH. Methanol, ethanol, propan-1-ol, propan-2-ol. Polar → soluble in water (H-bonding). Uses: fuels, solvents, antiseptic (ethanol), alcoholic drinks.",
          },
          {
            heading: "Reactions",
            figure: processFigure(
              [
                {
                  title: "Primary alcohol",
                  subtitle: "e.g. ethanol CH₃CH₂OH",
                  icon: "flask",
                },
                {
                  title: "Aldehyde → acid",
                  subtitle: "K₂Cr₂O₇/H₂SO₄ oxidation",
                  icon: "arrow-right",
                },
                {
                  title: "Secondary → ketone",
                  subtitle: "dehydration → alkene + H₂O",
                  icon: "droplets",
                },
              ],
              {
                caption:
                  "Alcohol reactions: oxidation depends on 1°/2°/3°, plus dehydration and esterification.",
              },
            ),
            body: "Oxidation: primary alcohol → aldehyde → carboxylic acid (K₂Cr₂O₇/H₂SO₄); secondary → ketone; tertiary → no reaction. Dehydration: conc. H₂SO₄ → alkene + water (elimination). Esterification: alcohol + carboxylic acid → ester + water (conc. H₂SO₄ catalyst).",
          },
          {
            heading: "Fermentation",
            figure: processFigure(
              [
                {
                  title: "Glucose solution",
                  subtitle: "C₆H₁₂O₆ + yeast, ~30 °C",
                  icon: "flask-conical",
                },
                {
                  title: "Anaerobic respiration",
                  subtitle: "no O₂ — zymase enzymes act",
                  icon: "repeat",
                },
                {
                  title: "Ethanol + CO₂",
                  subtitle: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Fermentation: yeast converts glucose to ethanol and carbon dioxide anaerobically.",
              },
            ),
            body: "Yeast: glucose → ethanol + CO₂ (anaerobic, ~30°C). Used for bread (CO₂ raises dough) and brewing. Ethanol purified by fractional distillation. Biofuel — renewable carbon source.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (yeast, anaerobic)",
          },
        ],
        workedExample: {
          problem: "What is produced when ethanol is oxidised?",
          figure: processFigure(
            [
              {
                title: "Ethanol",
                subtitle: "CH₃CH₂OH — primary alcohol",
                icon: "flask",
              },
              {
                title: "Ethanal",
                subtitle: "aldehyde — distil off",
                icon: "arrow-right",
              },
              {
                title: "Ethanoic acid",
                subtitle: "excess oxidant, reflux",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Oxidation of a primary alcohol proceeds alcohol → aldehyde → carboxylic acid.",
            },
          ),
          solution:
            "Ethanol (primary alcohol) → ethanal (aldehyde) → ethanoic acid (carboxylic acid) with excess oxidising agent.",
        },
      },
      questions: [
        {
          id: "edialchem-alc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of alcohols?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–COOH" },
              { id: "b", text: "–COO–" },
              { id: "c", text: "–OH" },
              { id: "d", text: "–CHO" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alcohol",
                statement: "–OH functional group.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** –OH",
          },
        },
        {
          id: "edialchem-alc-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the products of ethanol oxidation.",
          figure: processFigure(
            [
              {
                title: "Ethanol",
                subtitle: "primary alcohol",
                icon: "flask",
              },
              {
                title: "Ethanal",
                subtitle: "mild oxidant — distils off",
                icon: "arrow-right",
              },
              {
                title: "Ethanoic acid",
                subtitle: "excess oxidant — reflux",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Primary alcohols oxidise stepwise: alcohol → aldehyde → carboxylic acid.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Alcohol oxidation",
                statement: "Primary → aldehyde → acid.",
              },
            ],
            steps: [
              {
                reasoning: "Ethanol → ethanal (aldehyde) with mild oxidant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Further oxidation → ethanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distillation can separate aldehyde intermediate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ethanol → ethanal → ethanoic acid",
            commonErrors: ["Saying directly to acid."],
          },
        },
        {
          id: "edialchem-alc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ethanol is soluble in water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solubility",
                statement: "H-bonding with water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethanol has –OH group forming hydrogen bonds with water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Hydrophobic ethyl group limits solubility vs methanol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Miscible in all proportions (small molecule).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Larger alcohols less soluble (longer non-polar chain).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "H-bonds with water → soluble",
            commonErrors: ["Saying alcohols are non-polar."],
          },
        },
        {
          id: "edialchem-alc-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the fermentation process and its industrial uses.",
          parts: [
            { label: "a", prompt: "Equation and conditions.", marks: 3 },
            { label: "b", prompt: "Role of yeast.", marks: 3 },
            { label: "c", prompt: "Industrial applications.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fermentation",
                statement: "Yeast: glucose → ethanol + CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Anaerobic conditions, ~30°C, yeast present.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Enzyme zymase catalyses.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Yeast provides enzymes for anaerobic respiration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Converts glucose to ethanol without oxygen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "CO₂ produced → bread rising.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Bread: CO₂ leavens dough.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Brewing: ethanol for beer/wine/spirits.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Biofuel: ethanol as renewable fuel.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pharmaceuticals/solvents.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Yeast fermentation → ethanol + CO₂ for bread/biofuel",
            commonErrors: ["Saying it needs oxygen."],
          },
        },
      ],
    },
    {
      id: "edialchem-u3-acids-esters",
      title: "Carboxylic acids and esters",
      skill:
        "Describe properties of carboxylic acids, esterification and ester uses.",
      lesson: {
        sections: [
          {
            heading: "Carboxylic acids",
            figure: acctTable(
              ["Acid", "Formula", "Where found / use"],
              [
                ["Methanoic acid", "HCOOH", "ant sting, preservative"],
                ["Ethanoic acid", "CH₃COOH", "vinegar"],
                ["Propanoic acid", "CH₃CH₂COOH", "food preservative E280"],
                ["Benzoic acid", "C₆H₅COOH", "preservative in foods"],
              ],
              {
                title: "Common carboxylic acids",
                caption:
                  "–COOH group; weak acids that partially ionise.",
              },
            ),
            body: "Functional group –COOH. Weak acids (partially ionise): RCOOH ⇌ RCOO⁻ + H⁺. Methanoic, ethanoic (vinegar), propanoic. React with metals → H₂, with carbonates → CO₂, with bases → salts. Higher acids have unpleasant odours.",
          },
          {
            heading: "Esterification",
            figure: processFigure(
              [
                {
                  title: "RCOOH + R′OH",
                  subtitle: "carboxylic acid + alcohol",
                  icon: "flask-conical",
                },
                {
                  title: "Conc. H₂SO₄, heat",
                  subtitle: "reversible — remove water",
                  icon: "thermometer",
                },
                {
                  title: "Ester + H₂O",
                  subtitle: "–COO– group, fruity smell",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Esterification: acid + alcohol ⇌ ester + water, catalysed by conc. H₂SO₄.",
              },
            ),
            body: "Carboxylic acid + alcohol ⇌ ester + water (conc. H₂SO₄ catalyst, reversible). Ester = –COO– group. Named alcohol + acid: methyl ethanoate (methanol + ethanoic acid), ethyl ethanoate. Esters have sweet/fruity smells.",
          },
          {
            heading: "Uses of esters",
            figure: acctTable(
              ["Use", "Example ester / product"],
              [
                ["Food flavourings", "isoamyl acetate (banana)"],
                ["Perfumes", "benzyl acetate, linalyl acetate"],
                ["Solvents", "ethyl ethanoate — paints, varnish"],
                ["Fats and oils", "triglycerides (glycerol + fatty acids)"],
              ],
              {
                title: "Ester applications",
                caption:
                  "Esters give fruity smells and are used as flavourings, perfumes and solvents.",
              },
            ),
            body: "Flavourings and perfumes (fruity smells), solvents (paint thinners, nail varnish), fats/oils (triglycerides = esters of glycerol + fatty acids). Fats solid vs oils liquid — saturation.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "RCOOH + R'OH ⇌ RCOOR' + H₂O" },
        ],
        workedExample: {
          problem:
            "Write the esterification equation for ethanoic acid and methanol.",
          figure: processFigure(
            [
              {
                title: "CH₃COOH + CH₃OH",
                subtitle: "ethanoic acid + methanol",
                icon: "flask-conical",
              },
              {
                title: "H₂SO₄ catalyst",
                subtitle: "heat, reversible",
                icon: "thermometer",
              },
              {
                title: "CH₃COOCH₃ + H₂O",
                subtitle: "methyl ethanoate",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Esterification joins the –COOH and –OH groups, releasing water.",
            },
          ),
          solution: "CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O (methyl ethanoate).",
        },
      },
      questions: [
        {
          id: "edialchem-ester-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of carboxylic acids?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–COO–" },
              { id: "b", text: "–CHO" },
              { id: "c", text: "–OH" },
              { id: "d", text: "–COOH" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carboxylic acid",
                statement: "–COOH group.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** –COOH",
          },
        },
        {
          id: "edialchem-ester-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for esterification of ethanoic acid with ethanol.",
          figure: acctTable(
            ["Reactant", "Role", "Fragment contributed"],
            [
              ["CH₃COOH", "carboxylic acid", "CH₃CO– (ethanoate)"],
              ["C₂H₅OH", "alcohol", "–OC₂H₅ (ethyl)"],
              ["H₂O", "byproduct", "–OH from acid + –H from alcohol"],
            ],
            {
              title: "Esterification fragments",
              caption:
                "The alcohol supplies the alkyl group; the acid supplies the acyl group.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Esterification",
                statement: "Acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                reasoning: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Product: ethyl ethanoate.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conc. H₂SO₄ catalyst, reversible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",
            commonErrors: ["Missing water or wrong product."],
          },
        },
        {
          id: "edialchem-ester-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why carboxylic acids are weak acids.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weak acid",
                statement: "Partial ionisation.",
              },
            ],
            steps: [
              {
                reasoning: "RCOOH ⇌ RCOO⁻ + H⁺ — equilibrium lies left.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only small fraction ionised at any time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Unlike strong acids (HCl) which fully ionise.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Still acidic — pH < 7, reacts with carbonates/metals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Partial ionisation → weak acid",
            commonErrors: ["Saying they're not acidic."],
          },
        },
        {
          id: "edialchem-ester-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe esterification and uses of esters.",
          parts: [
            {
              label: "a",
              prompt: "Reaction conditions and equation.",
              marks: 3,
            },
            { label: "b", prompt: "Naming esters.", marks: 3 },
            { label: "c", prompt: "Uses.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Esterification",
                statement: "Acid + alcohol ⇌ ester + water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Conc. H₂SO₄ catalyst, heat, reversible.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "RCOOH + R'OH ⇌ RCOOR' + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Water removed to drive forward.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alcohol part first: methyl, ethyl, propyl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Acid part: ethanoate, propanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "E.g. methyl ethanoate = methanol + ethanoic acid.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Flavourings/perfumes — fruity smells.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Solvents — paints, nail varnish.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Fats/oils = triglyceride esters.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Plastics (polyesters) e.g. PET.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Esterification → fruity esters for flavours/solvents",
            commonErrors: ["Wrong naming order."],
          },
        },
        {
          id: "edialchem-ester-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows four esterification reactions. Using the figure, (a) write the structural formula of each ester product, (b) name the ester formed from methanol and propanoic acid, and (c) state the condition needed for each reaction.",
          figure: acctTable(
            ["Carboxylic acid", "Alcohol", "Ester product"],
            [
              ["CH₃COOH (ethanoic)", "CH₃OH (methanol)", "CH₃COOCH₃"],
              ["CH₃COOH (ethanoic)", "C₂H₅OH (ethanol)", "CH₃COOC₂H₅"],
              ["C₂H₅COOH (propanoic)", "CH₃OH (methanol)", "C₂H₅COOCH₃"],
              ["CH₃COOH (ethanoic)", "C₃H₇OH (propan-1-ol)", "CH₃COOC₃H₇"],
            ],
            {
              title: "Esterification reactions",
              caption:
                "Ester name = alcohol part + 'oate' from acid part; all need conc. H₂SO₄.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Esterification",
                statement: "Acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Products: methyl ethanoate, ethyl ethanoate, methyl propanoate, propyl ethanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Methanol + propanoic acid → methyl propanoate (CH₃OH + C₂H₅COOH → C₂H₅COOCH₃ + H₂O).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Name follows alcohol-first convention.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conc. H₂SO₄ catalyst, heat; reversible — remove water to drive forward.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Methyl propanoate; conc. H₂SO₄, heat, reversible",
            commonErrors: ["Naming acid part first (propanoate methyl)."],
          },
        },
      ],
    },
  ],
};
