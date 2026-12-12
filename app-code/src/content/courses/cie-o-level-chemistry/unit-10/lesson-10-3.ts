import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1103: Lesson = {
  id: "olchem-u10-lesson-10-3",
  code: "10-3",
  title: "Polymers and Esters",
  goal: "I CAN describe addition and condensation polymerisation and ester formation.",
  standards: ["5070 10.3"],
  vocabulary: [
    {
      term: "Polymer",
      definition: "Large molecule made of repeating monomer units.",
    },
    {
      term: "Monomer",
      definition: "Small molecule that joins to form polymer.",
    },
    {
      term: "Addition polymerisation",
      definition:
        "Monomers with C=C join without losing atoms (e.g. ethene→polyethene).",
    },
    {
      term: "Condensation polymerisation",
      definition: "Monomers join losing small molecules (H₂O, HCl).",
    },
    { term: "Polyethene", definition: "(C₂H₄)ₙ — most common plastic." },
    {
      term: "PVC",
      definition: "Poly(chloroethene) — pipes, cable insulation.",
    },
    {
      term: "Ester",
      definition:
        "Organic compound from carboxylic acid + alcohol; fruity smell.",
    },
    {
      term: "Esterification",
      definition: "Reaction forming ester + water (acid catalyst).",
    },
  ],
  concepts: [
    {
      id: "olchem-u10-polymers",
      title: "Polymers",
      skill: "Describe addition and condensation polymerisation with examples.",
      lesson: {
        sections: [
          {
            heading: "Addition polymerisation",
            figure: processFigure(
              [
                {
                  title: "Many monomers",
                  subtitle: "alkenes with C=C, e.g. n(C₂H₄)",
                  icon: "atom",
                },
                {
                  title: "C=C bonds open",
                  subtitle: "π bond breaks — bonds rearrange",
                  icon: "repeat",
                },
                {
                  title: "Long chain forms",
                  subtitle: "(C₂H₄)ₙ — no atoms lost",
                  icon: "git-branch",
                },
                {
                  title: "Polymer product",
                  subtitle: "polyethene, PVC, polystyrene",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Addition polymerisation — monomers join without losing any atoms.",
              },
            ),
            body: "Alkene monomers with C=C double bonds open up and join — no atoms lost.\n\nEthene → polyethene: n(C₂H₄) → (C₂H₄)ₙ\nChloroethene → PVC: n(CH₂=CHCl) → (CH₂CHCl)ₙ\n\nUses: polyethene bags/films, PVC pipes, polystyrene.",
          },
          {
            heading: "Condensation polymerisation",
            figure: processFigure(
              [
                {
                  title: "Two monomers",
                  subtitle: "e.g. dicarboxylic acid + diol",
                  icon: "atom",
                },
                {
                  title: "Join together",
                  subtitle: "functional groups react",
                  icon: "git-branch",
                },
                {
                  title: "Small molecule lost",
                  subtitle: "usually H₂O eliminated",
                  icon: "droplets",
                },
                {
                  title: "Polymer chain",
                  subtitle: "e.g. nylon, Terylene, proteins",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Condensation polymerisation — monomers join and a small molecule (water) is eliminated.",
              },
            ),
            body: "Monomers join **losing small molecules** (usually H₂O).\n\nExample: nylon, Terylene (polyester), proteins.\nTwo different monomers typically required.",
          },
          {
            heading: "Identifying polymers",
            figure: compareTables(
              {
                title: "Addition polymer",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Monomer", "single alkene with C=C"],
                  ["By-products", "none — all atoms retained"],
                  ["Examples", "polyethene, PVC, polystyrene"],
                ],
              },
              {
                title: "Condensation polymer",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Monomer", "usually two different monomers"],
                  ["By-products", "small molecule (H₂O) eliminated"],
                  ["Examples", "nylon, Terylene, proteins"],
                ],
              },
              {
                caption:
                  "Check for C=C monomers and whether a small molecule is eliminated.",
              },
            ),
            body: "- Addition: monomers have C=C; no by-products\n- Condensation: small molecule (H₂O) eliminated; often two monomers",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How is polyethene made from ethene?",
          figure: processFigure(
            [
              {
                title: "Ethene monomers",
                subtitle: "n × CH₂=CH₂",
                icon: "atom",
              },
              {
                title: "C=C opens",
                subtitle: "bonds rearrange into chain",
                icon: "repeat",
              },
              {
                title: "Polyethene",
                subtitle: "(CH₂CH₂)ₙ — no atoms lost",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption: "Addition polymerisation of ethene to polyethene.",
            },
          ),
          solution:
            "Addition polymerisation: many ethene molecules (CH₂=CH₂) join as C=C opens, forming long chains (CH₂CH₂)ₙ with no atoms lost.",
        },
      },
      questions: [
        {
          id: "olchem-u10-polymers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a monomer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A type of plastic" },
              { id: "b", text: "Small molecule that forms polymers" },
              { id: "c", text: "A solvent" },
              { id: "d", text: "A catalyst" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Monomer",
                statement: "Building block of polymer.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{building block}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Small molecule that forms polymers",
            commonErrors: ["Confusing with polymer itself."],
          },
        },
        {
          id: "olchem-u10-polymers-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is lost during condensation polymerisation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Condensation",
                statement: "Small molecule (usually H₂O) eliminated.",
              },
            ],
            steps: [
              { reasoning: "Small molecule lost.", marks: 1, markCode: "M" },
              { reasoning: "Usually water.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A small molecule — usually water (H₂O) — is eliminated as the monomers join.",
            commonErrors: ["Saying 'nothing lost' — that's addition."],
          },
        },
        {
          id: "olchem-u10-polymers-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for formation of polyethene from ethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polyethene",
                statement: "n(C₂H₄) → (C₂H₄)ₙ.",
              },
            ],
            steps: [
              { reasoning: "nCH₂=CH₂ → (CH₂CH₂)ₙ.", marks: 1, markCode: "M" },
              {
                reasoning: "Addition polymerisation.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Balanced.", marks: 1, markCode: "M" },
              { reasoning: "State.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "n(C₂H₄) → (C₂H₄)ₙ — addition polymerisation",
            commonErrors: ["Using wrong monomer formula."],
          },
        },
        {
          id: "olchem-u10-polymers-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare addition and condensation polymerisation.",
          figure: compareTables(
            {
              title: "Addition polymerisation",
              columns: ["Feature", "Detail"],
              rows: [
                ["Monomer", "alkene with C=C"],
                ["Atoms lost", "none"],
                ["Example", "ethene → polyethene"],
              ],
            },
            {
              title: "Condensation polymerisation",
              columns: ["Feature", "Detail"],
              rows: [
                ["Monomer", "usually two different monomers"],
                ["Atoms lost", "small molecule (H₂O)"],
                ["Example", "nylon, Terylene"],
              ],
            },
            {
              caption:
                "The key difference: condensation loses a small molecule.",
            },
          ),
          parts: [
            { label: "a", prompt: "Compare monomers.", marks: 3 },
            { label: "b", prompt: "Compare products/by-products.", marks: 3 },
            { label: "c", prompt: "Give one example each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Polymerisation",
                statement:
                  "Addition: C=C monomers no loss; condensation: lose H₂O.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Addition: alkenes with C=C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Condensation: bifunctional monomers.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Addition: no by-product.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Condensation: loses H₂O.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Polyethene/PVC addition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Nylon/Terylene condensation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct examples.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) C=C vs bifunctional (b) no loss vs H₂O (c) PE/PVC vs nylon",
            commonErrors: ["In (a) saying condensation needs C=C."],
          },
        },
        {
          id: "olchem-u10-polymers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the monomer of polyethene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethene" },
              { id: "b", text: "Ethane" },
              { id: "c", text: "Propene" },
              { id: "d", text: "Methane" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Polyethene",
                statement: "Made from ethene monomers.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ethene}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Ethene",
            commonErrors: ["Ethane is saturated and cannot polymerise."],
          },
        },
        {
          id: "olchem-u10-polymers-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "PVC (poly(chloroethene)) is made from which monomer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chloroethene" },
              { id: "b", text: "Ethene" },
              { id: "c", text: "Propene" },
              { id: "d", text: "Ethanoic acid" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "PVC",
                statement: "Poly(chloroethene) from chloroethene.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{chloroethene}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Chloroethene",
            commonErrors: ["The chlorine comes from the monomer."],
          },
        },
        {
          id: "olchem-u10-polymers-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many carbon atoms are in one repeat unit of PVC, (CH₂CHCl)ₙ?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PVC repeat unit",
                statement: "–CH₂–CHCl– contains 2 carbons.",
              },
            ],
            steps: [
              {
                reasoning: "CH₂ + CHCl = 2 C.",
                working: "\\text{CH}_2\\text{-CHCl}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Counting the whole polymer — only the repeat unit matters.",
            ],
          },
        },
        {
          id: "olchem-u10-polymers-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of polymers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Polymer uses",
                statement: "Packaging, pipes, fibres, containers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid use, e.g. plastic bags/films from polyethene.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second use, e.g. PVC pipes or clothing fibres.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Plastic bags and packaging films (polyethene); pipes and cable insulation (PVC); synthetic fibres for clothing.",
            commonErrors: ["Only one use given."],
          },
        },
        {
          id: "olchem-u10-polymers-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens to ethene molecules during addition polymerisation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Addition polymerisation",
                statement:
                  "C=C bonds open; monomers join end-to-end; no atoms lost.",
              },
            ],
            steps: [
              {
                reasoning: "Many ethene molecules approach each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each C=C double bond opens.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They join into a long chain — no atoms lost.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The C=C double bonds of many ethene molecules open and the monomers join end-to-end to form a long polyethene chain; no atoms are lost.",
            commonErrors: [
              "Saying water or another molecule is eliminated — that's condensation.",
            ],
          },
        },
        {
          id: "olchem-u10-polymers-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which polymer is formed by condensation polymerisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Polyethene" },
              { id: "b", text: "PVC" },
              { id: "c", text: "Polystyrene" },
              { id: "d", text: "Nylon" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Condensation polymers",
                statement: "Nylon, Terylene — lose small molecules.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{nylon}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Nylon",
            commonErrors: ["PE, PVC, polystyrene are all addition polymers."],
          },
        },
        {
          id: "olchem-u10-polymers-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for the formation of PVC from chloroethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PVC",
                statement: "n(CH₂=CHCl) → (CH₂CHCl)ₙ.",
              },
            ],
            steps: [
              {
                reasoning: "Write monomer: CH₂=CHCl.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(CH₂=CHCl) → (CH₂CHCl)ₙ.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Addition polymerisation — C=C opens.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "No atoms lost.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "n(CH₂=CHCl) → (CH₂CHCl)ₙ — addition polymerisation",
            commonErrors: [
              "Losing HCl — that would be condensation, not addition.",
            ],
          },
        },
        {
          id: "olchem-u10-polymers-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "During condensation polymerisation, the small molecule usually eliminated is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Hydrogen" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Condensation polymerisation",
                statement: "Small molecule (usually H₂O) eliminated.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H}_2\\text{O}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Water",
            commonErrors: ["Addition polymerisation loses nothing."],
          },
        },
        {
          id: "olchem-u10-polymers-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in one repeat unit of polyethene, (C₂H₄)ₙ?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polyethene repeat unit",
                statement: "–CH₂–CH₂– contains 4 hydrogen atoms.",
              },
            ],
            steps: [
              {
                reasoning: "CH₂ + CH₂ = 4 H.",
                working: "\\text{C}_2\\text{H}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Counting per whole chain — the repeat unit is C₂H₄.",
            ],
          },
        },
        {
          id: "olchem-u10-polymers-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give two examples of condensation polymers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Condensation polymers",
                statement: "Nylon, Terylene, proteins.",
              },
            ],
            steps: [
              {
                reasoning: "Any valid example, e.g. nylon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second example, e.g. Terylene (polyester).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nylon and Terylene (polyester); proteins are also condensation polymers.",
            commonErrors: ["Polyethene/PVC are addition, not condensation."],
          },
        },
        {
          id: "olchem-u10-polymers-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student is given an unknown polymer and wants to find out whether it formed by addition or condensation polymerisation.",
          parts: [
            {
              label: "a",
              prompt:
                "State one feature that indicates addition polymerisation.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State one feature that indicates condensation polymerisation.",
              marks: 3,
            },
            { label: "c", prompt: "Give one example of each type.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Identifying polymerisation",
                statement: "C=C monomers/no by-product vs small molecule lost.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Monomers contain C=C double bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "No atoms are lost — all atoms in monomers appear in polymer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Usually one type of monomer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "A small molecule (usually H₂O) is eliminated.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Typically two different monomers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Monomers have functional groups (e.g. –OH, –COOH).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Addition: polyethene/PVC.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Condensation: nylon/Terylene.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) C=C monomers, no atoms lost (b) H₂O eliminated, two monomers (c) PE/PVC vs nylon",
            commonErrors: [
              "In (a) saying a catalyst is needed — not a distinguishing feature.",
            ],
          },
        },
        {
          id: "olchem-u10-polymers-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why polymers are useful materials.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Polymer properties",
                statement: "Long chains → strong, flexible, durable materials.",
              },
            ],
            steps: [
              {
                reasoning: "Monomers join into very long chains.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Long chains entangle → strength and flexibility.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Properties can be tuned by choosing monomer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude wide range of uses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Polymers consist of very long chains that entangle, giving strength, flexibility and durability; different monomers give different properties, so polymers suit many uses.",
            commonErrors: [
              "Saying polymers are always weak — some are very strong.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u10-esters",
      title: "Esters and esterification",
      skill: "Describe ester formation, properties and uses.",
      lesson: {
        sections: [
          {
            heading: "Esterification",
            figure: processFigure(
              [
                {
                  title: "Carboxylic acid",
                  subtitle: "–COOH, e.g. CH₃COOH",
                  icon: "flask",
                },
                {
                  title: "+ Alcohol",
                  subtitle: "–OH, e.g. C₂H₅OH",
                  icon: "droplets",
                },
                {
                  title: "Ester + water",
                  subtitle: "CH₃COOC₂H₅ + H₂O",
                  icon: "check-circle",
                },
                {
                  title: "Conditions",
                  subtitle: "acid catalyst, heat",
                  icon: "thermometer",
                },
              ],
              {
                layout: "row",
                caption: "Esterification — condensation of acid and alcohol.",
              },
            ),
            body: "Carboxylic acid + alcohol → ester + water (acid catalyst, heat).\n\nCH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O\n(ethanoic acid + ethanol → ethyl ethanoate + water)",
          },
          {
            heading: "Naming",
            figure: acctTable(
              ["Ester formula", "Alcohol part", "Acid part", "Name"],
              [
                [
                  "CH₃COOC₂H₅",
                  "ethyl (C₂H₅OH)",
                  "ethanoate (CH₃COOH)",
                  "ethyl ethanoate",
                ],
                [
                  "HCOOCH₃",
                  "methyl (CH₃OH)",
                  "methanoate (HCOOH)",
                  "methyl methanoate",
                ],
              ],
              {
                caption:
                  "Ester name = alcohol part + 'yl' + acid stem + 'oate'.",
              },
            ),
            body: "Ester name = alcohol part + 'yl' + acid part minus 'ic' + 'oate'.\n- CH₃COOC₂H₅ = ethyl ethanoate\n- HCOOCH₃ = methyl methanoate",
          },
          {
            heading: "Properties and uses",
            figure: acctTable(
              ["Property", "Consequence", "Use"],
              [
                [
                  "Sweet/fruity smell",
                  "pleasant aroma",
                  "food flavourings, perfumes",
                ],
                ["Low boiling point", "volatile", "solvents, medicines"],
                ["Neutral", "no acidic reaction", "safe flavour additives"],
              ],
              {
                caption:
                  "The fruity smell and volatility of esters make them ideal flavourings.",
              },
            ),
            body: "- Sweet/fruity smell → flavourings, perfumes\n- Low boiling → volatile\n- Used in food flavouring, solvents, medicines",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write the esterification of ethanoic acid and methanol.",
          figure: processFigure(
            [
              { title: "CH₃COOH", subtitle: "ethanoic acid", icon: "flask" },
              { title: "+ CH₃OH", subtitle: "methanol", icon: "droplets" },
              {
                title: "CH₃COOCH₃ + H₂O",
                subtitle: "methyl ethanoate",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption: "Acid + alcohol → ester + water.",
            },
          ),
          solution: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O (methyl ethanoate).",
        },
      },
      questions: [
        {
          id: "olchem-u10-esters-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What reacts with an alcohol to form an ester?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Alkane" },
              { id: "b", text: "Alkene" },
              { id: "c", text: "Ketone" },
              { id: "d", text: "Carboxylic acid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Esterification",
                statement: "Acid + alcohol → ester.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{carboxylic acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Carboxylic acid",
            commonErrors: ["Alkene gives alcohol via hydration, not ester."],
          },
        },
        {
          id: "olchem-u10-esters-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What by-product forms during esterification?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Esterification",
                statement: "Water eliminated.",
              },
            ],
            steps: [
              { reasoning: "Water formed.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Water (H₂O) is eliminated as the ester forms.",
            commonErrors: ["Saying 'nothing' — it's condensation."],
          },
        },
        {
          id: "olchem-u10-esters-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Name the ester CH₃COOC₂H₅.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ester naming",
                statement: "Alcohol part + acid part.",
              },
            ],
            steps: [
              { reasoning: "C₂H₅ = ethyl.", marks: 1, markCode: "M" },
              { reasoning: "CH₃COO = ethanoate.", marks: 1, markCode: "M" },
              { reasoning: "Combine.", marks: 1, markCode: "A" },
              { reasoning: "Ethyl ethanoate.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Ethyl ethanoate",
            commonErrors: [
              "Reversing — it's ethyl (alcohol) ethanoate (acid).",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe ester formation and uses.",
          figure: processFigure(
            [
              { title: "Carboxylic acid", subtitle: "–COOH", icon: "flask" },
              { title: "+ Alcohol", subtitle: "–OH", icon: "droplets" },
              {
                title: "Ester + H₂O",
                subtitle: "acid catalyst, warm",
                icon: "check-circle",
              },
              {
                title: "Uses",
                subtitle: "flavourings, perfumes, solvents",
                icon: "leaf",
              },
            ],
            {
              layout: "row",
              caption: "Ester formation and why esters are useful.",
            },
          ),
          parts: [
            { label: "a", prompt: "Write general equation.", marks: 3 },
            { label: "b", prompt: "Name an example.", marks: 2 },
            { label: "c", prompt: "State two uses.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Acid+alcohol→ester+H₂O.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "RCOOH + R'OH → RCOOR' + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Acid catalyst.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Any ester named.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct name.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Flavourings/perfumes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solvents/medicine.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) acid+alcohol→ester+H₂O (b) ethyl ethanoate (c) flavours/perfumes",
            commonErrors: ["In (c) uses must be valid."],
          },
        },
        {
          id: "olchem-u10-esters-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Esterification produces which two products?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ester and hydrogen" },
              { id: "b", text: "Alcohol and acid only" },
              { id: "c", text: "Ester and carbon dioxide" },
              { id: "d", text: "Ester and water" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Esterification",
                statement: "Acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ester} + \\text{H}_2\\text{O}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ester and water",
            commonErrors: [
              "CO₂ comes from acid + carbonate, not esterification.",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the name of the ester CH₃COOCH₃?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethyl methanoate" },
              { id: "b", text: "Methyl methanoate" },
              { id: "c", text: "Ethyl ethanoate" },
              { id: "d", text: "Methyl ethanoate" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ester naming",
                statement: "Alcohol part + acid part.",
              },
            ],
            steps: [
              {
                reasoning: "CH₃O = methyl; CH₃COO = ethanoate.",
                working: "\\text{methyl ethanoate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Methyl ethanoate",
            commonErrors: ["Reversing alcohol and acid parts."],
          },
        },
        {
          id: "olchem-u10-esters-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many carbon atoms are in ethyl ethanoate, CH₃COOC₂H₅?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ethyl ethanoate",
                statement: "CH₃COOC₂H₅ contains 4 carbons.",
              },
            ],
            steps: [
              {
                reasoning: "CH₃ (1) + CO (1) + C₂H₅ (2) = 4.",
                working: "1 + 1 + 2 = 4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Counting only one side of the ester linkage."],
          },
        },
        {
          id: "olchem-u10-esters-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of esters.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ester uses",
                statement: "Flavourings, perfumes, solvents.",
              },
            ],
            steps: [
              {
                reasoning: "Any valid use, e.g. food flavourings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second use, e.g. perfumes or solvents.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Food flavourings and perfumes (fruity smells); solvents and medicines.",
            commonErrors: ["Only one use given."],
          },
        },
        {
          id: "olchem-u10-esters-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why esters are used in food flavourings.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ester properties",
                statement: "Esters have sweet/fruity smells and are volatile.",
              },
            ],
            steps: [
              {
                reasoning: "Esters have characteristic fruity smells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They are volatile, so smells are released easily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Small amounts give strong flavours → used in foods.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Esters have strong fruity smells and are volatile, so tiny amounts flavour food; many natural fruit flavours are esters.",
            commonErrors: [
              "Saying esters taste sweet — it's their smell/flavour that matters.",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which catalyst and conditions are used in esterification?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "UV light" },
              { id: "b", text: "Nickel, room temperature" },
              { id: "c", text: "No catalyst needed" },
              { id: "d", text: "Concentrated sulfuric acid, heat" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Acid catalyst + heat.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{conc. H}_2\\text{SO}_4 + \\text{heat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Concentrated sulfuric acid, heat",
            commonErrors: ["Nickel/UV are for other reactions."],
          },
        },
        {
          id: "olchem-u10-esters-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for the formation of ethyl methanoate from methanoic acid and ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Esterification",
                statement: "HCOOH + C₂H₅OH → HCOOC₂H₅ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Write reactants: HCOOH + C₂H₅OH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products: HCOOC₂H₅ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced equation with acid catalyst and heat.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "HCOOH + C₂H₅OH → HCOOC₂H₅ + H₂O (ethyl methanoate; conc. H₂SO₄, heat)",
            commonErrors: [
              "Swapping reactants — acid provides –COOH, alcohol provides –OH.",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of these is an ester?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₃COOH" },
              { id: "b", text: "CH₃COCl" },
              { id: "c", text: "CH₃CH₂OH" },
              { id: "d", text: "CH₃COOCH₂CH₃" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ester group",
                statement: "Contains –COO– linkage.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-\\text{COO}-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** CH₃COOCH₂CH₃",
            commonErrors: [
              "CH₃COOH is a carboxylic acid; CH₃COCl is an acyl chloride.",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in methyl ethanoate, CH₃COOCH₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Methyl ethanoate",
                statement: "CH₃COOCH₃ contains 6 hydrogen atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Two CH₃ groups = 6 H.",
                working: "3 + 3 = 6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Forgetting the second CH₃."],
          },
        },
        {
          id: "olchem-u10-esters-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for the reaction of propanoic acid with ethanol, and name the ester formed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement:
                  "Acid + alcohol → ester + water; alcohol part first in name.",
              },
            ],
            steps: [
              {
                reasoning: "C₂H₅COOH + C₂H₅OH → C₂H₅COOC₂H₅ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Acid catalyst and heat.", marks: 1, markCode: "M" },
              {
                reasoning: "Ester name: ethyl propanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alcohol part (ethyl) comes first.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "C₂H₅COOH + C₂H₅OH → C₂H₅COOC₂H₅ + H₂O — ethyl propanoate",
            commonErrors: [
              "Naming it 'propyl ethanoate' — propanoic acid gives propanoate.",
            ],
          },
        },
        {
          id: "olchem-u10-esters-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A chemist wants to make an ester in the laboratory.",
          figure: processFigure(
            [
              {
                title: "Mix acid + alcohol",
                subtitle: "e.g. ethanoic acid + ethanol",
                icon: "flask",
              },
              {
                title: "Add acid catalyst",
                subtitle: "conc. H₂SO₄, warm gently",
                icon: "thermometer",
              },
              {
                title: "Ester forms",
                subtitle: "fruity smell indicates success",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "Laboratory esterification — the fruity smell is the tell-tale sign.",
            },
          ),
          parts: [
            { label: "a", prompt: "State the reactants needed.", marks: 2 },
            {
              label: "b",
              prompt: "State the conditions and catalyst.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how to name the ester produced, using an example.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Carboxylic acid + alcohol, acid catalyst, heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A carboxylic acid.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "An alcohol.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Concentrated sulfuric acid catalyst.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Heat.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Alcohol part name + 'yl'.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Acid part minus 'ic' + 'oate'.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Example: ethanoic acid + ethanol → ethyl ethanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct naming.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) acid+alcohol (b) conc H₂SO₄+heat (c) alcohol-yl+acid-oate e.g. ethyl ethanoate",
            commonErrors: ["In (c) reversing alcohol and acid parts."],
          },
        },
        {
          id: "olchem-u10-esters-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a carboxylic acid and an ester in terms of functional group and properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Acid vs ester",
                statement: "–COOH vs –COO–.",
              },
            ],
            steps: [
              {
                reasoning: "Carboxylic acid has –COOH group.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ester has –COO– group (no ionisable H).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Acids are acidic (react with carbonates); esters are neutral.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Esters have fruity smells; acids are pungent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Carboxylic acids contain –COOH (acidic, react with carbonates); esters contain –COO– (neutral, fruity-smelling, used in flavourings).",
            commonErrors: [
              "Saying esters are acidic — the –COO– group has no ionisable hydrogen.",
            ],
          },
        },
        {
          id: "cieolc-u10-esters-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A chemist reacts $6.0$ g of ethanoic acid with excess ethanol to form ethyl ethanoate: $CH_3COOH + C_2H_5OH \\rightarrow CH_3COOC_2H_5 + H_2O$ (Mr ethanoic acid = 60, Mr ester = 88, Mr water = 18). (a) Calculate the moles of ethanoic acid used. (b) Calculate the moles of ester formed. (c) Calculate the mass of ester produced. (d) Calculate the mass of water formed.",
          figure: acctTable(
            ["Species", "Formula", "Mr", "Mole ratio"],
            [
              ["Ethanoic acid", "CH₃COOH", "60", "1 → 1 ester + 1 water"],
              ["Ethanol", "C₂H₅OH", "46", "excess — not limiting"],
              ["Ethyl ethanoate", "CH₃COOC₂H₅", "88", "1 per acid"],
              ["Water", "H₂O", "18", "1 per acid"],
            ],
            {
              title: "Esterification data",
              caption:
                "The equation gives a 1 : 1 : 1 ratio for acid : ester : water.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.1 },
              { label: "b", answer: 0.1 },
              { label: "c", answer: 8.8, unit: "g" },
              { label: "d", answer: 1.8, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Esterification stoichiometry",
                statement:
                  "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O; 1 : 1 : 1 for acid, ester, water.",
              },
            ],
            steps: [
              {
                reasoning: "Moles acid = 6.0 ÷ 60.",
                working: "n = \\frac{6.0}{60} = 0.10\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 0.10 mol ester.",
                working: "n(ester) = 0.10\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass ester = 0.10 × 88 g.",
                working: "m = 0.10 \\times 88 = 8.8\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass water = 0.10 × 18 g.",
                working: "m = 0.10 \\times 18 = 1.8\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.10 mol (b) 0.10 mol (c) 8.8 g (d) 1.8 g",
            commonErrors: [
              "Forgetting ethanol is in excess — the acid is the limiting reactant.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u10-polymers-esters-notes",
      title: "Polymers and esters — revision notes",
      summary:
        "Addition vs condensation polymerisation, esterification, naming.",
      sections: [
        {
          heading: "Key facts",
          body: "Addition: C=C monomers, no loss (PE, PVC). Condensation: lose H₂O (nylon, Terylene). Ester = acid+alcohol→ester+H₂O; fruity smell; ethyl ethanoate.",
        },
        {
          heading: "Exam technique",
          body: "- Identify type: C=C?→addition; loses H₂O?→condensation.\n- Ester name: alcohol-yl + acid-oate.\n- Polymers from alkenes = addition.",
        },
      ],
    },
  ],
};
