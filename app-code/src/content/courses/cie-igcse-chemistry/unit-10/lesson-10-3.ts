import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson1103: Lesson = {
  id: "ciecy-u10-lesson-10-3",
  code: "10-3",
  title: "Polymers and Esters",
  goal: "I CAN describe addition and condensation polymerisation and ester formation.",
  standards: ["0654 10.3"],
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
      id: "ciecy-u10-polymers",
      title: "Polymers",
      skill: "Describe addition and condensation polymerisation with examples.",
      lesson: {
        sections: [
          {
            heading: "Addition polymerisation",
            figure: processFigure(
              [
                {
                  title: "Monomer (alkene)",
                  subtitle: "e.g. ethene CH₂=CH₂",
                  icon: "atom",
                },
                {
                  title: "Break C=C π bond",
                  subtitle: "monomers link head-to-tail",
                  icon: "repeat",
                },
                {
                  title: "Polymer",
                  subtitle: "poly(ethene) — no by-product",
                  icon: "git-branch",
                },
              ],
              {
                layout: "row",
                caption:
                  "Addition polymerisation: monomers join with no atoms lost.",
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
                  icon: "flask",
                },
                {
                  title: "Join + lose small molecule",
                  subtitle: "water eliminated each step",
                  icon: "droplets",
                },
                {
                  title: "Polymer + by-product",
                  subtitle: "e.g. polyester + H₂O",
                  icon: "git-branch",
                },
              ],
              {
                layout: "row",
                caption:
                  "Condensation: monomers join with loss of a small molecule.",
              },
            ),
            body: "Monomers join **losing small molecules** (usually H₂O).\n\nExample: nylon, Terylene (polyester), proteins.\nTwo different monomers typically required.",
          },
          {
            heading: "Identifying polymers",
            figure: acctTable(
              ["Polymer", "Monomer", "Type"],
              [
                ["Poly(ethene)", "Ethene", "Addition"],
                ["Poly(propene)", "Propene", "Addition"],
                ["PVC", "Chloroethene", "Addition"],
                ["Polyesters", "Acid + alcohol", "Condensation"],
              ],
              { caption: "Name: poly(monomer name) — e.g. poly(ethene)." },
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
                title: "n × CH₂=CH₂",
                subtitle: "ethene monomers",
                icon: "atom",
              },
              {
                title: "Polymerise",
                subtitle: "break π bonds, link chains",
                icon: "repeat",
              },
              {
                title: "–(CH₂–CH₂)ₙ–",
                subtitle: "poly(ethene)",
                icon: "git-branch",
              },
            ],
            { layout: "row", caption: "Addition polymerisation of ethene." },
          ),
          solution:
            "Addition polymerisation: many ethene molecules (CH₂=CH₂) join as C=C opens, forming long chains (CH₂CH₂)ₙ with no atoms lost.",
        },
      },
      questions: [
        {
          id: "ciecy-u10-polymers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a monomer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A type of plastic" },
              { id: "b", text: "A solvent" },
              { id: "c", text: "A catalyst" },
              { id: "d", text: "Small molecule that forms polymers" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Small molecule that forms polymers",
            commonErrors: ["Confusing with polymer itself."],
          },
        },
        {
          id: "ciecy-u10-polymers-q2",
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
          id: "ciecy-u10-polymers-q3",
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
          id: "ciecy-u10-polymers-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare addition and condensation polymerisation.",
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
          id: "ciecy-u10-polymers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which monomer is used to make poly(chloroethene) (PVC)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethene" },
              { id: "b", text: "Chloroethene" },
              { id: "c", text: "Methane" },
              { id: "d", text: "Propane" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "PVC",
                statement: "Made by addition polymerisation of chloroethene.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the monomer.",
                working: "\\text{CH}_2=\\text{CHCl}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Chloroethene",
            commonErrors: ["Ethene gives polyethene, not PVC."],
          },
        },
        {
          id: "ciecy-u10-polymers-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of these polymers is made by addition polymerisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Terylene" },
              { id: "b", text: "Polyethene" },
              { id: "c", text: "Protein" },
              { id: "d", text: "Nylon" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Addition polymer",
                statement: "Formed from alkene monomers with no atoms lost.",
              },
            ],
            steps: [
              {
                reasoning: "Polyethene is from ethene (C=C).",
                working:
                  "\\text{n(C}_2\\text{H}_4)\\to(\\text{C}_2\\text{H}_4)_n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Polyethene",
            commonErrors: [
              "Nylon, Terylene and protein are condensation polymers.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What small molecule is usually eliminated during condensation polymerisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Water" },
              { id: "c", text: "Ammonia" },
              { id: "d", text: "Carbon dioxide" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Condensation",
                statement: "Small molecule (usually H₂O) is eliminated.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H}_2\\text{O eliminated}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Water",
            commonErrors: [
              "Confusing with addition polymerisation where nothing is lost.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A polyethene molecule is made from 500 ethene monomers. How many carbon atoms does the polymer contain?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1000, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polyethene",
                statement: "Each C₂H₄ unit contributes 2 carbon atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Each monomer has 2 carbons.",
                working: "500 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total carbon atoms.",
                working: "= 1000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1000 carbon atoms",
            commonErrors: [
              "Using 4 carbons per unit — the repeat unit is C₂H₄.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q9",
          difficulty: "core",
          totalMarks: 3,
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
                reasoning: "Correct monomer formula.",
                working: "\\text{nCH}_2=\\text{CHCl}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Addition polymerisation — no atoms lost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct repeat unit.",
                working: "(\\text{CH}_2\\text{CHCl})_n",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "n(CH₂=CHCl) → (CH₂CHCl)ₙ — addition polymerisation",
            commonErrors: [
              "Losing HCl as a by-product — that would be condensation.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about condensation polymerisation is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The monomers contain C=C double bonds" },
              {
                id: "b",
                text: "A small molecule is eliminated as monomers join",
              },
              { id: "c", text: "Only one type of monomer is needed" },
              { id: "d", text: "No by-product is formed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Condensation",
                statement:
                  "Monomers join with loss of a small molecule such as water.",
              },
            ],
            steps: [
              {
                reasoning: "Condensation eliminates H₂O.",
                working:
                  "\\text{monomer} + \\text{monomer} \\to \\text{polymer} + \\text{H}_2\\text{O}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A small molecule is eliminated as monomers join",
            commonErrors: [
              "C=C monomers and no by-product describe addition polymerisation.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of one repeat unit of PVC, (C₂H₃Cl). (C = 12, H = 1, Cl = 35.5)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 62.5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PVC repeat unit",
                statement: "C₂H₃Cl has Mr = 62.5.",
              },
            ],
            steps: [
              {
                reasoning: "Sum the atomic masses.",
                working: "2(12) + 3(1) + 35.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 62.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "62.5",
            commonErrors: ["Forgetting the chlorine atom."],
          },
        },
        {
          id: "ciecy-u10-polymers-q12",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare addition and condensation polymerisation by examples.",
          parts: [
            { label: "a", prompt: "Name two addition polymers.", marks: 2 },
            { label: "b", prompt: "Name two condensation polymers.", marks: 2 },
            {
              label: "c",
              prompt: "State how to tell the two types apart.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Polymerisation types",
                statement:
                  "Addition: C=C monomers, no loss; condensation: lose H₂O.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Polyethene and PVC (or polystyrene).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Nylon and Terylene (or protein).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Addition: monomers have C=C, nothing lost.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Condensation: small molecule (H₂O) eliminated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) polyethene, PVC (b) nylon, Terylene (c) C=C/no loss vs H₂O loss",
            commonErrors: ["Naming a condensation polymer as addition."],
          },
        },
        {
          id: "ciecy-u10-polymers-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Proteins are examples of which type of polymer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Monomer" },
              { id: "b", text: "Addition polymer" },
              { id: "c", text: "Synthetic polymer" },
              { id: "d", text: "Condensation polymer" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural polymers",
                statement: "Proteins and carbohydrates form by condensation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{protein} = \\text{condensation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Condensation polymer",
            commonErrors: [
              "Proteins are natural but still condensation polymers.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "During addition polymerisation of ethene, answer the following.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1, unit: "" },
              { label: "b", answer: 0, unit: "" },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Addition",
                statement: "C=C opens; no atoms are lost.",
              },
            ],
            steps: [
              {
                reasoning: "One C=C bond per ethene monomer opens.",
                working: "\\text{C}=\\text{C} \\to \\text{C}-\\text{C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No atoms are lost in addition polymerisation.",
                working: "\\text{atoms lost} = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 C=C bond broken per monomer (b) 0 atoms lost",
            commonErrors: [
              "Thinking water or HCl is eliminated — that is condensation.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of the polyethene repeat unit C₂H₄. (C = 12, H = 1)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 28, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polyethene unit",
                statement: "C₂H₄ has Mr = 28.",
              },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "2(12) + 4(1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28",
            commonErrors: [
              "Doubling again for two carbons — 2(12)+4(1) is already correct.",
            ],
          },
        },
        {
          id: "ciecy-u10-polymers-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe addition and condensation polymerisation.",
          parts: [
            {
              label: "a",
              prompt: "Describe addition polymerisation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe condensation polymerisation.",
              marks: 3,
            },
            { label: "c", prompt: "Give one example of each type.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Polymerisation",
                statement:
                  "Addition: C=C monomers, no loss; condensation: lose H₂O.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alkene monomers with C=C double bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Double bonds open and monomers join.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No atoms/by-products lost.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Monomers join losing a small molecule.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Usually water is eliminated.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Often two different monomers required.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Polyethene or PVC for addition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Nylon or Terylene for condensation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) C=C monomers join, nothing lost (b) lose H₂O (c) PE/PVC vs nylon/Terylene",
            commonErrors: ["In (b) saying nothing is lost — that is addition."],
          },
        },
      ],
    },
    {
      id: "ciecy-u10-esters",
      title: "Esters and esterification",
      skill: "Describe ester formation, properties and uses.",
      lesson: {
        sections: [
          {
            heading: "Esterification",
            figure: acctTable(
              ["Reactant pair", "Ester formed"],
              [
                ["Ethanoic acid + ethanol", "Ethyl ethanoate"],
                ["Methanoic acid + methanol", "Methyl methanoate"],
                ["Propanoic acid + propanol", "Propyl propanoate"],
              ],
              {
                caption:
                  "Ester name: alcohol part first ('yl') + acid part ('oate').",
              },
            ),
            body: "Carboxylic acid + alcohol → ester + water (acid catalyst, heat).\n\nCH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O\n(ethanoic acid + ethanol → ethyl ethanoate + water)",
          },
          {
            heading: "Naming",
            figure: acctTable(
              ["Ester", "From acid + alcohol"],
              [
                ["Methyl ethanoate", "Ethanoic acid + methanol"],
                ["Ethyl propanoate", "Propanoic acid + ethanol"],
                ["Propyl butanoate", "Butanoic acid + propanol"],
              ],
              { caption: "Pattern: [alcohol-yl] [acid-oate]." },
            ),
            body: "Ester name = alcohol part + 'yl' + acid part minus 'ic' + 'oate'.\n- CH₃COOC₂H₅ = ethyl ethanoate\n- HCOOCH₃ = methyl methanoate",
          },
          {
            heading: "Properties and uses",
            figure: compareTables(
              {
                title: "Esters",
                columns: ["", ""],
                rows: [
                  ["Smell", "Fruity — used in flavourings"],
                  ["Boiling", "Low — volatile"],
                  ["Solvents", "Good organic solvents"],
                ],
              },
              {
                title: "Uses",
                columns: ["", ""],
                rows: [
                  ["Food flavourings", "Esters mimic fruit smells"],
                  ["Perfumes", "Volatile esters"],
                  ["Solvents", "Paints, glues"],
                ],
              },
            ),
            body: "- Sweet/fruity smell → flavourings, perfumes\n- Low boiling → volatile\n- Used in food flavouring, solvents, medicines",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write the esterification of ethanoic acid and methanol.",
          figure: acctTable(
            ["Reactants", "Products"],
            [
              ["CH₃COOH + CH₃OH", "CH₃COOCH₃ + H₂O"],
              ["Name", "Methyl ethanoate"],
            ],
            { caption: "Concentrated H₂SO₄ catalyst; water eliminated." },
          ),
          solution: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O (methyl ethanoate).",
        },
      },
      questions: [
        {
          id: "ciecy-u10-esters-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What reacts with an alcohol to form an ester?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carboxylic acid" },
              { id: "b", text: "Ketone" },
              { id: "c", text: "Alkane" },
              { id: "d", text: "Alkene" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Carboxylic acid",
            commonErrors: ["Alkene gives alcohol via hydration, not ester."],
          },
        },
        {
          id: "ciecy-u10-esters-q2",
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
          id: "ciecy-u10-esters-q3",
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
          id: "ciecy-u10-esters-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe ester formation and uses.",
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
          id: "ciecy-u10-esters-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which catalyst is used in esterification?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water" },
              { id: "b", text: "Concentrated sulfuric acid" },
              { id: "c", text: "Sodium chloride" },
              { id: "d", text: "Sodium hydroxide" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Concentrated H₂SO₄ catalyst, heat.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{conc. H}_2\\text{SO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Concentrated sulfuric acid",
            commonErrors: ["NaOH is alkaline and would hydrolyse the ester."],
          },
        },
        {
          id: "ciecy-u10-esters-q6",
          difficulty: "core",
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
                statement: "Alcohol part + 'yl' + acid part + 'oate'.",
              },
            ],
            steps: [
              {
                reasoning: "CH₃OH part = methyl; CH₃COOH part = ethanoate.",
                working: "\\text{methyl ethanoate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Methyl ethanoate",
            commonErrors: ["Reversing the alcohol and acid parts."],
          },
        },
        {
          id: "ciecy-u10-esters-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What characteristic smell do esters have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sweet and fruity" },
              { id: "b", text: "Fishy" },
              { id: "c", text: "Pungent like vinegar" },
              { id: "d", text: "Bitter" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Esters",
                statement: "Sweet/fruity smell — used in flavourings.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fruity smell}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Sweet and fruity",
            commonErrors: ["Vinegary smell is ethanoic acid, not an ester."],
          },
        },
        {
          id: "ciecy-u10-esters-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pair of reactants forms ethyl ethanoate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propanoic acid and methanol" },
              { id: "b", text: "Methanoic acid and ethanol" },
              { id: "c", text: "Ethanoic acid and propanol" },
              { id: "d", text: "Ethanoic acid and ethanol" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Carboxylic acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                reasoning: "Ethyl = ethanol; ethanoate = ethanoic acid.",
                working:
                  "\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ethanoic acid and ethanol",
            commonErrors: ["Matching acid and alcohol parts incorrectly."],
          },
        },
        {
          id: "ciecy-u10-esters-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Ethyl propanoate has the formula C₅H₁₀O₂. How many carbon atoms are in one molecule?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ethyl propanoate",
                statement: "C₅H₁₀O₂ contains 5 carbons.",
              },
            ],
            steps: [
              {
                reasoning: "Read the carbon subscript.",
                working: "\\text{C}_5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Number of carbon atoms.",
                working: "= 5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 carbon atoms",
            commonErrors: ["Counting oxygen atoms instead of carbon."],
          },
        },
        {
          id: "ciecy-u10-esters-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for the formation of methyl ethanoate from ethanoic acid and methanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Esterification",
                statement: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Correct reactants.",
                working: "\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{OH}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ester + water products.",
                working:
                  "\\to \\text{CH}_3\\text{COOCH}_3 + \\text{H}_2\\text{O}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation balanced and correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O (methyl ethanoate)",
            commonErrors: ["Writing H₂ as a by-product instead of H₂O."],
          },
        },
        {
          id: "ciecy-u10-esters-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Ethyl ethanoate has the formula C₄H₈O₂. How many oxygen atoms are in one molecule?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "atoms" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ester formula",
                statement: "Esters contain two oxygen atoms.",
              },
            ],
            steps: [
              {
                reasoning: "O₂ subscript in C₄H₈O₂.",
                working: "\\text{O}_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Number of oxygen atoms.",
                working: "= 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 oxygen atoms",
            commonErrors: [
              "Counting the 'COO' group as one oxygen — it has two.",
            ],
          },
        },
        {
          id: "ciecy-u10-esters-q12",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Answer the following about esters.",
          parts: [
            { label: "a", prompt: "Define esterification.", marks: 2 },
            { label: "b", prompt: "Name the ester CH₃CH₂COOCH₃.", marks: 2 },
            { label: "c", prompt: "State two uses of esters.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esters",
                statement:
                  "Acid + alcohol → ester + water; fruity smell; flavourings/solvents.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Carboxylic acid reacts with alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Forms ester + water.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "CH₃O part = methyl; CH₃CH₂COOH = propanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Name is methyl propanoate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Flavourings or perfumes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solvents or medicines (second use).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) acid+alcohol→ester+H₂O (b) methyl propanoate (c) flavourings/solvents",
            commonErrors: [
              "In (b) writing 'propyl methanoate' — parts are reversed.",
            ],
          },
        },
        {
          id: "ciecy-u10-esters-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a use of esters?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Food flavourings and perfumes" },
              { id: "b", text: "Fuel for cars" },
              { id: "c", text: "Making glass" },
              { id: "d", text: "Fertiliser" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ester uses",
                statement: "Flavourings, perfumes, solvents, medicines.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{flavourings/perfumes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Food flavourings and perfumes",
            commonErrors: ["Esters are not fuels or fertilisers."],
          },
        },
        {
          id: "ciecy-u10-esters-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many water molecules are formed for each ester molecule during esterification?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Esterification",
                statement: "One H₂O per ester formed.",
              },
            ],
            steps: [
              {
                reasoning: "One water eliminated per ester.",
                working: "\\text{ester} + \\text{H}_2\\text{O}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 water molecule",
            commonErrors: [
              "Thinking two waters form — only one is eliminated.",
            ],
          },
        },
        {
          id: "ciecy-u10-esters-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe esterification in detail.",
          parts: [
            { label: "a", prompt: "Write the general equation.", marks: 3 },
            {
              label: "b",
              prompt: "State the naming rule for esters.",
              marks: 3,
            },
            { label: "c", prompt: "State the conditions needed.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "RCOOH + R'OH → RCOOR' + H₂O; acid catalyst, heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Carboxylic acid + alcohol reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ester + water products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct general equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alcohol part gives first name + 'yl'.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Acid part (minus -ic) + 'oate' gives second name.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rule stated correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Concentrated sulfuric acid catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Heat required.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) RCOOH+R'OH→RCOOR'+H₂O (b) alcohol-yl + acid-oate (c) conc. H₂SO₄, heat",
            commonErrors: ["In (c) omitting the acid catalyst."],
          },
        },
        {
          id: "ciecy-u10-esters-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of ethyl ethanoate, C₄H₈O₂. (C = 12, H = 1, O = 16)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 88, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ethyl ethanoate",
                statement: "C₄H₈O₂ has Mr = 88.",
              },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "4(12) + 8(1) + 2(16)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 88",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "88",
            commonErrors: ["Using only one oxygen atom."],
          },
        },
        {
          id: "ciecy-u10-esters-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the ester formed from ethanoic acid and ethanol. Using the figure and your knowledge of naming rules, (a) write the displayed formula; (b) name the ester; (c) state the two reactants needed to make it.",
          figure: ballStickFigure({
            atoms: [
              { x: 90, y: 130, label: "CH₃", fill: "#334155", r: 18 },
              { x: 160, y: 130, label: "C=O", fill: "#fca5a5", r: 18 },
              { x: 230, y: 130, label: "O", fill: "#93c5fd", r: 14 },
              { x: 300, y: 130, label: "CH₂CH₃", fill: "#334155", r: 18 },
            ],
            bonds: [
              [0, 1],
              [1, 2],
              [2, 3],
            ],
            width: 380,
            height: 200,
            labels: [
              { text: "ester linkage –COO–", at: [160, 90], anchor: "middle" },
            ],
            caption: "Ethyl ethanoate: CH₃COOCH₂CH₃.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Esterification",
                statement:
                  "Carboxylic acid + alcohol → ester + water (H₂SO₄ catalyst); name = [alcohol-yl][acid-oate].",
              },
            ],
            steps: [
              {
                reasoning: "Displayed formula: CH₃COOCH₂CH₃.",
                working: "CH_3COOCH_2CH_3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Alcohol part is ethyl (C₂H₅), acid part is ethanoate → ethyl ethanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactants: ethanoic acid + ethanol.",
                working:
                  "CH_3COOH + C_2H_5OH \\rightarrow CH_3COOC_2H_5 + H_2O",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "CH₃COOCH₂CH₃, ethyl ethanoate, from ethanoic acid + ethanol.",
            commonErrors: [
              "Reversing the name — alcohol part first, acid part second.",
              "Writing the ester without the oxygen bridge (–COO–).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u10-polymers-esters-notes",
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
