import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "edialchem-u3-lesson-3-1",
  code: "3-1",
  title: "Organic Chemistry — Introduction and Alkanes",
  goal: "I CAN describe organic compounds, homologous series and reactions of alkanes.",
  standards: ["IC3 Organic chemistry I", "Introduction to organic"],
  vocabulary: [
    {
      term: "Homologous series",
      definition:
        "Family of compounds with same general formula and similar chemistry, differing by CH₂.",
    },
    {
      term: "Saturated / unsaturated",
      definition: "Only single C–C bonds / contains C=C or C≡C.",
    },
    {
      term: "Functional group",
      definition: "Atom/group determining chemical properties of a molecule.",
    },
    {
      term: "Isomerism",
      definition: "Same molecular formula, different structural arrangement.",
    },
  ],
  concepts: [
    {
      id: "edialchem-u3-organic-intro",
      title: "Organic compounds and alkanes",
      skill:
        "Identify functional groups, name simple organic compounds and describe alkane reactions.",
      lesson: {
        sections: [
          {
            heading: "Introduction to organic chemistry",
            figure: acctTable(
              ["Homologous series", "General formula", "Functional group", "Example"],
              [
                ["Alkanes", "CₙH₂ₙ₊₂", "none (C–C, C–H only)", "methane CH₄"],
                ["Alkenes", "CₙH₂ₙ", "C=C double bond", "ethene C₂H₄"],
                ["Alcohols", "CₙH₂ₙ₊₁OH", "–OH", "ethanol C₂H₅OH"],
                ["Carboxylic acids", "CₙH₂ₙ₊₁COOH", "–COOH", "ethanoic acid"],
              ],
              {
                title: "Homologous series",
                caption:
                  "Same general formula and similar chemistry; members differ by CH₂.",
              },
            ),
            body: "Organic = carbon compounds (except CO, CO₂, carbonates). Carbon forms 4 bonds → chains, branches, rings. Structural formulae: displayed (all atoms/bonds), skeletal (lines = bonds, carbons at ends/corners implied). Homologous series: same general formula, similar reactions, trend in properties.",
          },
          {
            heading: "Alkanes",
            figure: processFigure(
              [
                {
                  title: "Complete combustion",
                  subtitle: "excess O₂ → CO₂ + H₂O",
                  icon: "flask",
                },
                {
                  title: "Incomplete combustion",
                  subtitle: "limited O₂ → CO or C + H₂O",
                  icon: "droplets",
                },
                {
                  title: "Free-radical substitution",
                  subtitle: "Cl₂/Br₂ + UV light → haloalkane",
                  icon: "zap",
                },
              ],
              {
                caption:
                  "Alkane reactions: combustion (complete/incomplete) and UV-initiated substitution.",
              },
            ),
            body: "General formula CₙH₂ₙ₊₂. Saturated — only single bonds. Names: methane, ethane, propane, butane… (first 10). Low reactivity (non-polar C–C/C–H bonds). Reactions: combustion (complete → CO₂+H₂O; incomplete → CO/C), substitution with halogens (UV light). Boiling point increases with chain length.",
          },
          {
            heading: "Isomerism",
            figure: compareTables(
              {
                title: "Butane (straight chain)",
                columns: ["Property", "Value"],
                rows: [
                  ["Formula", "C₄H₁₀"],
                  ["Structure", "CH₃CH₂CH₂CH₃"],
                  ["Boiling point", "≈ −0.5 °C"],
                  ["Shape", "unbranched chain"],
                ],
              },
              {
                title: "2-methylpropane (branched)",
                columns: ["Property", "Value"],
                rows: [
                  ["Formula", "C₄H₁₀"],
                  ["Structure", "(CH₃)₃CH"],
                  ["Boiling point", "≈ −11.7 °C"],
                  ["Shape", "branched"],
                ],
              },
              {
                caption:
                  "Chain isomers of C₄H₁₀ — same formula, different arrangement and boiling point.",
              },
            ),
            body: "Structural isomers: same formula different arrangement — chain (butane vs 2-methylpropane), position (propan-1-ol vs propan-2-ol), functional group. Stereoisomers: same connectivity, different 3D arrangement (cis/trans for C=C).",
          },
        ],
        keyFormulas: [
          { name: "Alkanes", statement: "CₙH₂ₙ₊₂" },
          {
            name: "Complete combustion",
            statement: "CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O",
          },
        ],
        workedExample: {
          problem: "Write the equation for complete combustion of propane.",
          figure: acctTable(
            ["Species", "Coefficient", "C", "H", "O"],
            [
              ["C₃H₈", "1", "3", "8", "0"],
              ["O₂", "5", "0", "0", "10"],
              ["CO₂", "3", "3", "0", "6"],
              ["H₂O", "4", "0", "8", "4"],
            ],
            {
              title: "Balancing C₃H₈ + O₂ → CO₂ + H₂O",
              caption:
                "Atoms balance: 3 C, 8 H, 10 O on each side → C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.",
            },
          ),
          solution: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.",
        },
      },
      questions: [
        {
          id: "edialchem-org-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkanes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₋₂" },
              { id: "b", text: "CₙH₂ₙ" },
              { id: "c", text: "CₙHₙ" },
              { id: "d", text: "CₙH₂ₙ₊₂" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alkanes",
                statement: "Saturated CₙH₂ₙ₊₂.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** CₙH₂ₙ₊₂",
          },
        },
        {
          id: "edialchem-org-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State two properties of a homologous series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homologous series",
                statement: "Same general formula + similar chemistry.",
              },
            ],
            steps: [
              {
                reasoning: "Same general molecular formula.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Similar chemical properties/reactions.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Gradual trend in physical properties (bp rises with chain length).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Same formula, similar reactions, trend in bp",
            commonErrors: ["Saying identical properties."],
          },
        },
        {
          id: "edialchem-org-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkanes are relatively unreactive.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkane reactivity",
                statement: "Non-polar bonds, no functional group.",
              },
            ],
            steps: [
              {
                reasoning: "C–C and C–H bonds are strong and non-polar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No functional group or polar bonds → few reaction sites.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only react under harsh conditions (UV for substitution, high T for combustion).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conclude low reactivity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Non-polar strong bonds → low reactivity",
            commonErrors: ["Saying alkanes don't react at all."],
          },
        },
        {
          id: "edialchem-org-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the reactions of alkanes.",
          parts: [
            {
              label: "a",
              prompt: "Complete and incomplete combustion.",
              marks: 4,
            },
            { label: "b", prompt: "Free radical substitution.", marks: 3 },
            { label: "c", prompt: "Why UV light is needed.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Alkane reactions",
                statement: "Combustion + substitution.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Complete: excess O₂ → CO₂ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Incomplete: limited O₂ → CO or C (soot) + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Combustion exothermic → fuels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Equation example: CH₄ + 2O₂ → CO₂ + 2H₂O.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Halogen (Cl₂/Br₂) substitutes H under UV.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Chain reaction: initiation, propagation, termination.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Produces halogenoalkane + HX.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "UV provides energy to break Cl–Cl bond homolytically.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Generates Cl· radicals initiating chain.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Without UV substitution doesn't occur.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Combustion + UV substitution",
            commonErrors: ["Saying substitution needs heat not UV."],
          },
        },
      ],
    },
    {
      id: "edialchem-u3-alkenes",
      title: "Alkenes and unsaturation",
      skill:
        "Describe alkene structure, addition reactions and test for unsaturation.",
      lesson: {
        sections: [
          {
            heading: "Alkenes",
            figure: ballStickFigure({
              atoms: [
                { x: 120, y: 110, label: "C", fill: "url(#g-violet)", r: 18 },
                { x: 200, y: 110, label: "C", fill: "url(#g-violet)", r: 18 },
                { x: 90, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 150, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 170, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
                { x: 230, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              ],
              bonds: [
                [0, 1],
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 4],
                [1, 5],
              ],
              labels: [
                {
                  text: "C=C double bond (σ + π) — the π bond is weak",
                  at: [160, 45],
                  anchor: "middle",
                },
              ],
              caption:
                "Ethene: a C=C double bond makes alkenes unsaturated and reactive towards electrophiles.",
            }),
            body: "General formula CₙH₂ₙ. Contain C=C double bond → unsaturated. More reactive than alkanes — π bond is weak. Names: ethene, propene, but-1-ene, but-2-ene (position of double bond indicated).",
          },
          {
            heading: "Addition reactions",
            figure: processFigure(
              [
                {
                  title: "C=C π bond attacks",
                  subtitle: "Br₂ polarised → Br⁺ electrophile",
                  icon: "zap",
                },
                {
                  title: "σ complex",
                  subtitle: "carbocation intermediate forms",
                  icon: "atom",
                },
                {
                  title: "Br⁻ adds",
                  subtitle: "→ 1,2-dibromoethane; orange colour gone",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Electrophilic addition of Br₂ to ethene — the orange bromine colour disappears.",
              },
            ),
            body: "Electrophilic addition: π bond breaks, two atoms/groups add across C=C. With Br₂: orange bromine water decolourised (test for unsaturation). With H₂ (Ni catalyst): hydrogenation → alkane. With steam (H₃PO₄): hydration → alcohol. With HBr: Markovnikov's rule — H adds to C with more H.",
          },
          {
            heading: "Cis-trans isomerism",
            figure: compareTables(
              {
                title: "cis-but-2-ene (Z)",
                columns: ["Property", "Value"],
                rows: [
                  ["Structure", "CH₃ groups same side of C=C"],
                  ["Dipole", "polar — groups on same side"],
                  ["Boiling point", "≈ 3.7 °C"],
                  ["Melting point", "≈ −139 °C"],
                ],
              },
              {
                title: "trans-but-2-ene (E)",
                columns: ["Property", "Value"],
                rows: [
                  ["Structure", "CH₃ groups opposite sides of C=C"],
                  ["Dipole", "non-polar — symmetric"],
                  ["Boiling point", "≈ 1.0 °C"],
                  ["Melting point", "≈ −106 °C"],
                ],
              },
              {
                caption:
                  "Cis-trans (E/Z) isomerism: same formula, different 3D arrangement and physical properties.",
              },
            ),
            body: "C=C is rigid — groups can be same side (cis/Z) or opposite (trans/E). Only when each C has two different groups. Different physical properties; cis/trans affect biological activity (e.g. oestrogen vs diethylstilbestrol).",
          },
        ],
        keyFormulas: [
          { name: "Alkenes", statement: "CₙH₂ₙ" },
          { name: "Addition", statement: "C=C + X₂ → C–C with X on each C" },
        ],
        workedExample: {
          problem: "What happens when ethene reacts with bromine water?",
          figure: ballStickFigure({
            atoms: [
              { x: 120, y: 110, label: "C", fill: "url(#g-violet)", r: 18 },
              { x: 200, y: 110, label: "C", fill: "url(#g-violet)", r: 18 },
              { x: 90, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 150, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 170, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 230, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 60, y: 60, label: "Br", fill: "url(#g-amber)", r: 14 },
              { x: 260, y: 60, label: "Br", fill: "url(#g-amber)", r: 14 },
            ],
            bonds: [
              [0, 1],
              [0, 1],
              [0, 2],
              [0, 3],
              [1, 4],
              [1, 5],
            ],
            labels: [
              {
                text: "Br₂ adds across the C=C → colourless 1,2-dibromoethane",
                at: [160, 215],
                anchor: "middle",
              },
            ],
            caption:
              "Orange bromine water is decolourised — the test for a C=C bond.",
          }),
          solution:
            "Orange Br₂ adds across C=C → colourless 1,2-dibromoethane — test for unsaturation.",
        },
      },
      questions: [
        {
          id: "edialchem-alk-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkenes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₋₂" },
              { id: "b", text: "CₙHₙ" },
              { id: "c", text: "CₙH₂ₙ₊₂" },
              { id: "d", text: "CₙH₂ₙ" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alkenes",
                statement: "Unsaturated CₙH₂ₙ.",
              },
            ],
            steps: [
              {
                reasoning: "One C=C reduces H count by 2 vs alkane.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** CₙH₂ₙ",
          },
        },
        {
          id: "edialchem-alk-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for unsaturation using bromine water.",
          figure: processFigure(
            [
              {
                title: "Orange Br₂(aq)",
                subtitle: "add to the compound",
                icon: "droplets",
              },
              {
                title: "C=C present?",
                subtitle: "electrophilic addition occurs",
                icon: "git-branch",
              },
              {
                title: "Colourless product",
                subtitle: "orange decolourised = unsaturated",
                icon: "check-circle",
              },
            ],
            {
              caption:
                "Bromine water test: orange → colourless indicates a C=C double bond.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Bromine test",
                statement: "Orange → colourless = unsaturation.",
              },
            ],
            steps: [
              {
                reasoning: "Add orange bromine water to compound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "If unsaturated (C=C), Br₂ adds across double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Orange colour disappears → positive test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Orange bromine water decolourised = unsaturation",
            commonErrors: ["Saying colour turns brown."],
          },
        },
        {
          id: "edialchem-alk-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkenes are more reactive than alkanes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkene reactivity",
                statement: "Weak π bond breaks easily.",
              },
            ],
            steps: [
              {
                reasoning: "C=C has σ + π bond; π bond is weak.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "π electrons exposed → attacked by electrophiles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Addition reactions break π bond → new σ bonds form.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Alkanes lack π bond → only substitution under harsh conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weak π bond → electrophilic addition",
            commonErrors: ["Saying alkenes are saturated."],
          },
        },
        {
          id: "edialchem-alk-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the addition reactions of alkenes.",
          parts: [
            { label: "a", prompt: "With bromine.", marks: 3 },
            { label: "b", prompt: "With hydrogen (hydrogenation).", marks: 3 },
            { label: "c", prompt: "With steam (hydration).", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Alkene addition",
                statement: "π bond breaks → atoms add across C=C.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Br₂ adds across C=C → 1,2-dibromoalkane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Mechanism: Br₂ polarised → Br⁺ attacks → carbocation → Br⁻ adds.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Test for unsaturation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "H₂ + Ni catalyst → alkane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Hydrogenation — used to harden oils.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Syn addition.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Steam + H₃PO₄ catalyst → alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ethene → ethanol (industrial).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Markovnikov: OH adds to more substituted C.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Propene → propan-2-ol (major).",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Addition across C=C: Br₂, H₂, H₂O",
            commonErrors: ["Saying substitution occurs."],
          },
        },
        {
          id: "edialchem-alk-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows propene (CH₃CH=CH₂) reacting with hydrogen bromide. Using the figure, (a) state the type of reaction, (b) give the equation, and (c) name the major product and explain the orientation using Markovnikov's rule.",
          figure: ballStickFigure({
            atoms: [
              { x: 130, y: 110, label: "C", fill: "url(#g-violet)", r: 17 },
              { x: 195, y: 110, label: "C", fill: "url(#g-violet)", r: 17 },
              { x: 230, y: 60, label: "C", fill: "url(#g-violet)", r: 17 },
              { x: 100, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 160, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 215, y: 165, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 230, y: 25, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 265, y: 60, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 60, y: 60, label: "H", fill: "url(#g-slate)", r: 11 },
              { x: 290, y: 120, label: "Br", fill: "url(#g-amber)", r: 13 },
            ],
            bonds: [
              [0, 1],
              [1, 2],
              [0, 3],
              [0, 8],
              [1, 4],
              [1, 5],
              [2, 6],
              [2, 7],
            ],
            labels: [
              {
                text: "propene — C=C shown between C1 and C2",
                at: [160, 210],
                anchor: "middle",
              },
              {
                text: "HBr adds across the double bond",
                at: [290, 165],
                target: [292, 132],
              },
            ],
            caption:
              "Electrophilic addition of HBr to propene — major product follows Markovnikov's rule.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Markovnikov addition",
                statement: "H adds to the C bearing more H atoms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Electrophilic addition across the C=C bond (π bond breaks).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CH₃CH=CH₂ + HBr → CH₃CHBrCH₃ (2-bromopropane).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "H adds to the terminal CH₂ carbon (more H atoms); Br to the middle carbon → more stable secondary carbocation.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Major product: 2-bromopropane.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Addition; CH₃CH=CH₂ + HBr → CH₃CHBrCH₃; major = 2-bromopropane (Markovnikov)",
            commonErrors: ["Giving 1-bromopropane as the major product."],
          },
        },
      ],
    },
  ],
};
