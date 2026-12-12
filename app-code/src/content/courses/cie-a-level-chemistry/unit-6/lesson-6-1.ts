import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson611: Lesson = {
  id: "cial-c-u6-lesson-6-1",
  code: "6-1",
  title: "Hydrocarbons and halogenoalkanes",
  goal: "I CAN describe reactions of alkanes, alkenes and halogenoalkanes.",
  standards: ["9701 6.1: hydrocarbons"],
  vocabulary: [
    {
      term: "Alkane",
      definition: "Saturated hydrocarbon, C$_n$H$_{2n+2}$; only single bonds.",
    },
    {
      term: "Alkene",
      definition:
        "Unsaturated hydrocarbon with C=C; general formula C$_n$H$_{2n}$.",
    },
    {
      term: "Addition reaction",
      definition: "Two molecules combine across a double bond.",
    },
    {
      term: "Halogenoalkane",
      definition: "Alkane with one or more H replaced by halogen.",
    },
    {
      term: "Nucleophile",
      definition: "Electron-pair donor attacking δ+ carbon.",
    },
    {
      term: "Electrophile",
      definition: "Electron-pair acceptor attacked by nucleophiles.",
    },
  ],
  concepts: [
    {
      id: "cial-c-u6-hydrocarbons",
      title: "Alkanes and alkenes",
      skill: "Describe combustion, substitution and addition reactions.",
      lesson: {
        sections: [
          {
            heading: "Alkanes",
            figure: acctTable(
              ["Reaction", "Equation / conditions"],
              [
                [
                  "Free-radical substitution",
                  "$CH_4+Cl_2 \\to CH_3Cl+HCl$ (UV light)",
                ],
                [
                  "Complete combustion",
                  "$C_xH_y+(x+\\tfrac{y}{4})O_2 \\to xCO_2+\\tfrac{y}{2}H_2O$",
                ],
                ["Incomplete combustion", "CO and/or C formed instead of CO₂"],
              ],
              {
                title: "Alkane reactions",
                caption:
                  "Alkanes are saturated — they substitute rather than add.",
              },
            ),
            body: "General formula C$_n$H$_{2n+2}$; saturated (single bonds only). React by substitution with halogens (UV light): $CH_4+Cl_2\\to CH_3Cl+HCl$. Complete combustion: $C_xH_y+(x+\\frac y4)O_2\\to xCO_2+\\frac y2H_2O$. Unreactive — used as fuels.",
          },
          {
            heading: "Alkenes",
            figure: acctTable(
              ["Reagent", "Catalyst / conditions", "Product"],
              [
                ["H₂", "Ni", "alkane (addition)"],
                ["Br₂", "—", "dibromoalkane — decolourises bromine water"],
                ["H₂O", "H₃PO₄", "alcohol"],
                ["HX", "—", "halogenoalkane (Markovnikov)"],
              ],
              {
                title: "Alkene addition reactions",
                caption:
                  "The C=C π bond breaks easily — all reactions are additions.",
              },
            ),
            body: "C=C double bond makes them reactive. Addition reactions: $+H_2$ (Ni catalyst) → alkane; $+Br_2$ → dibromoalkane (bromine water decolourised — test for unsaturation); $+H_2O$ (H₃PO₄) → alcohol; $+HX$ → halogenoalkane. Markovnikov: H adds to C with more H.",
          },
          {
            heading: "Isomerism",
            figure: compareTables(
              {
                title: "Chain isomerism",
                columns: ["Feature", "Example"],
                rows: [
                  ["Same formula", "C₄H₁₀"],
                  ["Different skeleton", "butane vs 2-methylpropane"],
                ],
              },
              {
                title: "Position isomerism",
                columns: ["Feature", "Example"],
                rows: [
                  ["Same formula", "C₃H₈O"],
                  ["Group at different position", "propan-1-ol vs propan-2-ol"],
                ],
              },
              {
                caption:
                  "Geometric (cis/trans) isomerism also occurs where rotation around C=C is restricted.",
              },
            ),
            body: "Chain isomerism: same formula different skeleton (butane vs 2-methylpropane). Position isomerism: functional group at different positions (propan-1-ol vs propan-2-ol). Geometric (cis/trans) for restricted rotation around C=C.",
          },
        ],
        keyFormulas: [
          { name: "Alkane formula", statement: "C$_n$H$_{2n+2}$" },
          {
            name: "Alkene test",
            statement: "Br$_2$ water decolourises — addition across C=C.",
          },
        ],
        workedExample: {
          problem:
            "Write the equation for complete combustion of propane C$_3$H$_8$.",
          figure: acctTable(
            ["Species", "Coefficient"],
            [
              ["C₃H₈", "1"],
              ["O₂", "?"],
              ["CO₂", "3 (from 3 C)"],
              ["H₂O", "4 (from 8 H)"],
            ],
            {
              title: "Balancing combustion of propane",
              caption: "Balance C first, then H, then O.",
            },
          ),
          solution:
            "$C_3H_8+5O_2\\to3CO_2+4H_2O$ (balanced: 3 C, 8 H → 4 H₂O; O: 10 → 6+4).",
        },
      },
      questions: [
        {
          id: "cial-c-u6-hc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of an alkane?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C$_n$H$_{2n-2}$" },
              { id: "b", text: "C$_n$H$_n$" },
              { id: "c", text: "C$_n$H$_{2n}$" },
              { id: "d", text: "C$_n$H$_{2n+2}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alkane formula",
                statement: "Saturated: C$_n$H$_{2n+2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Alkanes have formula C$_n$H$_{2n+2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C$_n$H$_{2n+2}$",
          },
        },
        {
          id: "cial-c-u6-hc-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for complete combustion of methane.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combustion",
                statement: "Hydrocarbon + O₂ → CO₂ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "$CH_4+2O_2\\to CO_2+2H_2O$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "C: 1→1, H: 4→2H₂O, O: 4→2+2=4 balanced.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation correct and balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$CH_4+2O_2\\to CO_2+2H_2O$",
          },
        },
        {
          id: "cial-c-u6-hc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkenes are more reactive than alkanes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "C=C bond",
                statement: "π bond is weaker — breaks easily for addition.",
              },
            ],
            steps: [
              {
                reasoning: "Alkanes have only strong σ single bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alkenes have a C=C with a weaker π bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "π bond breaks easily — electrophiles attack the double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So alkenes undergo addition; alkanes only substitution.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Weaker π bond allows addition",
          },
        },
        {
          id: "cial-c-u6-hc-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Hydrocarbons.",
          parts: [
            {
              label: "a",
              prompt: "Give the general formulae of alkanes and alkenes.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write the equation for bromine reacting with ethene.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How is an alkene distinguished from an alkane?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write the equation for the substitution of methane with chlorine.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hydrocarbon reactions",
                statement: "Alkene addition; alkane substitution; Br₂ test.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alkane C$_n$H$_{2n+2}$; alkene C$_n$H$_{2n}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$C_2H_4+Br_2\\to C_2H_4Br_2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "1,2-dibromoethane formed; balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Bromine water decolourises with alkene only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Alkane gives no reaction (needs UV for substitution).",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$CH_4+Cl_2\\to CH_3Cl+HCl$ (UV light).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Conditions stated (UV).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Equation balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) CnH2n+2/CnH2n (b) C2H4+Br2→C2H4Br2 (c) Br2 test (d) CH4+Cl2→CH3Cl+HCl",
          },
        },
        {
          id: "cial-c-u6-hc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the general formula of an alkene with $n$ carbon atoms?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C$_n$H$_{n}$" },
              { id: "b", text: "C$_n$H$_{2n}$" },
              { id: "c", text: "C$_n$H$_{2n-2}$" },
              { id: "d", text: "C$_n$H$_{2n+2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alkene formula",
                statement:
                  "Unsaturated hydrocarbon C$_n$H$_{2n}$ contains one C=C bond.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alkenes have one degree of unsaturation, giving C$_n$H$_{2n}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C$_n$H$_{2n}$",
          },
        },
        {
          id: "cial-c-u6-hc-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What observation shows that a hydrocarbon is an alkene rather than an alkane?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bromine water remains orange" },
              { id: "b", text: "Limewater turns milky" },
              { id: "c", text: "Bromine water is decolourised" },
              { id: "d", text: "The solution becomes acidic" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine water test",
                statement:
                  "Alkenes add Br$_2$ across C=C and decolourise bromine water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The orange bromine colour disappears only when Br$_2$ adds to the double bond.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Bromine water is decolourised",
          },
        },
        {
          id: "cial-c-u6-hc-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Complete combustion of $0.20$ mol propane produces how many moles of carbon dioxide?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Propane", "C₃H₈"],
              ["Amount", "0.20 mol"],
              ["Combustion", "$C_3H_8+5O_2 \\to 3CO_2+4H_2O$"],
            ],
            {
              title: "Propane combustion data",
              caption: "Each mole of C₃H₈ gives 3 mol CO₂.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(CO2)", answer: 0.6, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combustion stoichiometry",
                statement:
                  "C$_3$H$_8+5O_2\\to3CO_2+4H_2O$; 1 mol propane gives 3 mol CO$_2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propane has three carbon atoms, so each mole gives three moles of CO$_2$.",
                working: "3 \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of CO$_2$ is $0.60$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.60$ mol",
            commonErrors: [
              "Using the O$_2$ coefficient instead of the CO$_2$ coefficient.",
            ],
          },
        },
        {
          id: "cial-c-u6-hc-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for the complete combustion of ethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Complete combustion",
                statement: "Hydrocarbon + O$_2$ → CO$_2$ + H$_2$O.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethene is C$_2$H$_4$, so products are CO$_2$ and H$_2$O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "C$_2$H$_4+3O_2\\to2CO_2+2H_2O$.",
                working: "C_2H_4+3O_2\\to2CO_2+2H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Atoms balance: C 2=2, H 4=4, O 6=6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$C_2H_4+3O_2\\to2CO_2+2H_2O$",
          },
        },
        {
          id: "cial-c-u6-hc-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which compound is a structural isomer of but-1-ene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2-methylpropene" },
              { id: "b", text: "But-1-yne" },
              { id: "c", text: "Pent-1-ene" },
              { id: "d", text: "2-methylbut-1-ene" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Structural isomer",
                statement:
                  "Same molecular formula, different structural arrangement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "But-1-ene is C$_4$H$_8$; 2-methylpropene is also C$_4$H$_8$ with a branched chain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2-methylpropene",
          },
        },
        {
          id: "cial-c-u6-hc-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the amount, in moles, of oxygen needed for complete combustion of $0.40$ mol of butane.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Butane", "C₄H₁₀"],
              ["Amount", "0.40 mol"],
              ["Combustion", "$C_4H_{10}+6.5O_2 \\to 4CO_2+5H_2O$"],
            ],
            {
              title: "Butane combustion data",
              caption: "Each mole of C₄H₁₀ needs 6.5 mol O₂.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(O2)", answer: 2.6, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combustion equation",
                statement: "C$_4$H$_{10}+6.5O_2\\to4CO_2+5H_2O$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Balance butane combustion to obtain the O$_2$ coefficient.",
                working: "C_4H_{10}+6.5O_2\\to4CO_2+5H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each mole of butane needs $6.5$ mol O$_2$.",
                working: "6.5 \\times 0.40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxygen required is $2.60$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.60$ mol",
            commonErrors: [
              "Forgetting that butane requires 6.5 rather than 6 mol O$_2$.",
            ],
          },
        },
        {
          id: "cial-c-u6-hc-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Propene reacts with hydrogen bromide. Predict the major organic product and write an equation for the reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Markovnikov addition",
                statement:
                  "In HX addition to an unsymmetrical alkene, H adds to the carbon with more hydrogen atoms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propene is unsymmetrical, so Markovnikov's rule decides the major product.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "H adds to the terminal CH$_2$ carbon and Br adds to the middle carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Major product is 2-bromopropane: C$_3$H$_6+HBr\\to CH_3CHBrCH_3$.",
                working: "C_3H_6+HBr\\to CH_3CHBrCH_3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation is balanced and gives the major product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$C_3H_6+HBr\\to CH_3CHBrCH_3$; 2-bromopropane",
          },
        },
        {
          id: "cial-c-u6-hc-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the percentage by mass of carbon in ethene, $M_r=28$.",
          response: {
            type: "numeric",
            parts: [{ label: "%C", answer: 85.7, unit: "%", tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement:
                  "% element = (mass of element in formula / $M_r$) $\\times100$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two carbon atoms contribute $2\\times12=24$ to $M_r=28$.",
                working: "2 \\times 12 = 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage carbon is $\\frac{24}{28}\\times100=85.7\\%$.",
                working: "\\frac{24}{28}\\times100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$85.7\\%$",
          },
        },
        {
          id: "cial-c-u6-hc-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which substance is produced when a hydrocarbon burns incompletely in limited oxygen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon monoxide" },
              { id: "b", text: "Hydrogen" },
              { id: "c", text: "Carbon dioxide" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Incomplete combustion",
                statement: "Limited O$_2$ gives CO rather than CO$_2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Incomplete combustion of carbon compounds produces carbon monoxide.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Carbon monoxide",
          },
        },
        {
          id: "cial-c-u6-hc-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which condition is needed for free-radical substitution of methane with chlorine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nickel catalyst" },
              { id: "b", text: "Ultraviolet light" },
              { id: "c", text: "Aqueous sodium hydroxide" },
              { id: "d", text: "Concentrated sulfuric acid" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Free-radical substitution",
                statement:
                  "UV light initiates radical chain reactions between alkanes and halogens.",
              },
            ],
            steps: [
              {
                reasoning:
                  "UV radiation provides energy for homolytic fission and radical formation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ultraviolet light",
          },
        },
        {
          id: "cial-c-u6-hc-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many moles of water are produced by complete combustion of $0.30$ mol of butane?",
          response: {
            type: "numeric",
            parts: [{ label: "n(H2O)", answer: 1.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combustion stoichiometry",
                statement:
                  "C$_4$H$_{10}+6.5O_2\\to4CO_2+5H_2O$; 1 mol butane gives 5 mol H$_2$O.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Butane has ten hydrogen atoms, so five water molecules form per mole.",
                working: "5 \\times 0.30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of water is $1.50$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.50$ mol",
          },
        },
        {
          id: "cial-c-u6-hc-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Hydrocarbons.",
          parts: [
            {
              label: "a",
              prompt:
                "Distinguish between the bonding in an alkane and an alkene.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write the equation for the addition of water to ethene.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why some alkenes show geometrical isomerism.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hydrocarbon structure",
                statement:
                  "Alkanes have only sigma bonds; alkenes contain a rigid C=C allowing addition and cis-trans isomerism.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alkanes contain only single C-C sigma bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Alkenes contain a C=C double bond with restricted rotation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Hydration uses steam with an acid catalyst such as H$_3$PO$_4$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "C$_2$H$_4+H_2O\\to C_2H_5OH$.",
                working: "C_2H_4+H_2O\\to C_2H_5OH",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ethanol is formed and the equation is balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each carbon of C=C has two different groups attached.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Restricted rotation prevents interconversion of cis and trans forms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Therefore geometric isomers exist, e.g. cis- and trans-but-2-ene.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) single vs double bond (b) hydration to ethanol (c) restricted C=C rotation",
          },
        },
      ],
    },
    {
      id: "cial-c-u6-haloalkanes",
      title: "Halogenoalkanes",
      skill: "Describe nucleophilic substitution and elimination reactions.",
      lesson: {
        sections: [
          {
            heading: "Structure and polarity",
            figure: acctTable(
              ["Halogenoalkane", "C–X bond", "Reactivity"],
              [
                ["R–I", "weakest C–X bond", "most reactive"],
                ["R–Br", "weak", "—"],
                ["R–Cl", "stronger", "—"],
                ["R–F", "strongest C–X bond", "least reactive"],
              ],
              {
                title: "Reactivity order",
                caption:
                  "Reactivity: R–I > R–Br > R–Cl > R–F — weaker bond breaks easier.",
                strongRows: [0, 3],
              },
            ),
            body: "C–X bond is polar (X more electronegative). Carbon is δ+, halogen δ−. This makes carbon susceptible to nucleophilic attack. Reactivity: R–I > R–Br > R–Cl > R–F (weaker C–X bond breaks easier).",
          },
          {
            heading: "Nucleophilic substitution",
            figure: processFigure(
              [
                {
                  title: "Nu⁻ attacks δ⁺ carbon",
                  subtitle: "nucleophile",
                  icon: "zap",
                },
                {
                  title: "Nu–C bond forms",
                  subtitle: "transition state",
                  icon: "atom",
                },
                {
                  title: "X⁻ leaves",
                  subtitle: "leaving group",
                  icon: "arrow-right",
                },
                {
                  title: "R–Nu product",
                  subtitle: "substitution",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption: "General: R–X + Nu⁻ → R–Nu + X⁻.",
              },
            ),
            body: "Nu⁻ attacks δ+ carbon, displacing X⁻: $R-X+Nu^-\\to R-Nu+X^-$. With aqueous NaOH → alcohol; with alcoholic KCN → nitrile (R–CN, adds one C); with NH₃ → amine.",
          },
          {
            heading: "Elimination",
            figure: compareTables(
              {
                title: "Substitution",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Reagent", "aqueous NaOH / KOH"],
                  ["Product", "alcohol (R–OH)"],
                ],
              },
              {
                title: "Elimination",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Reagent", "alcoholic KOH"],
                  ["Product", "alkene + HX (e.g. CH₂=CH₂)"],
                ],
              },
              {
                caption:
                  "Conditions decide the pathway: aqueous → substitution, alcoholic → elimination.",
              },
            ),
            body: "With alcoholic KOH, halogenoalkane loses HX to form alkene: $CH_3CH_2Br+KOH\\to CH_2=CH_2+KBr+H_2O$. Substitution vs elimination depends on conditions (aqueous vs alcoholic KOH).",
          },
        ],
        keyFormulas: [
          { name: "Substitution", statement: "$R-X+Nu^-\\to R-Nu+X^-$" },
          { name: "Reactivity", statement: "R–I > R–Br > R–Cl > R–F" },
        ],
        workedExample: {
          problem:
            "What product forms when bromoethane reacts with aqueous NaOH?",
          figure: acctTable(
            ["Reagent", "Conditions", "Product"],
            [
              ["aqueous NaOH", "H₂O solvent", "alcohol (C₂H₅OH)"],
              ["alcoholic KCN", "ethanol solvent", "nitrile (adds 1 C)"],
              ["NH₃", "—", "amine"],
            ],
            {
              title: "Substitution products",
              caption: "Aqueous NaOH favours substitution to the alcohol.",
            },
          ),
          solution:
            "Nucleophilic substitution: $C_2H_5Br+OH^-\\to C_2H_5OH+Br^-$ — ethanol.",
        },
      },
      questions: [
        {
          id: "cial-c-u6-ha-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which halogenoalkane is most reactive toward nucleophilic substitution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "R–Cl" },
              { id: "b", text: "R–F" },
              { id: "c", text: "R–Br" },
              { id: "d", text: "R–I" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "C–X bond strength",
                statement: "Weaker bond = more reactive: I weakest.",
              },
            ],
            steps: [
              {
                reasoning: "C–I bond weakest, breaks easiest.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "R–I",
          },
        },
        {
          id: "cial-c-u6-ha-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What product forms when 1-bromopropane reacts with aqueous NaOH?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Substitution",
                statement: "$OH^-$ replaces Br → alcohol.",
              },
            ],
            steps: [
              {
                reasoning: "$CH_3CH_2CH_2Br+OH^-\\to CH_3CH_2CH_2OH+Br^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Propan-1-ol formed (nucleophilic substitution).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propan-1-ol",
          },
        },
        {
          id: "cial-c-u6-ha-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between substitution and elimination for halogenoalkanes, including conditions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sub vs elim",
                statement:
                  "Aqueous KOH → substitution; alcoholic KOH → elimination.",
              },
            ],
            steps: [
              {
                reasoning: "Aqueous NaOH/KOH: OH⁻ substitutes Br → alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alcoholic KOH: eliminates HBr → alkene.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same reactant, different conditions give different products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both are nucleophilic/base reactions of C–X.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Aqueous→alcohol, alcoholic→alkene",
          },
        },
        {
          id: "cial-c-u6-ha-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Halogenoalkanes.",
          parts: [
            {
              label: "a",
              prompt: "Why is the C–X bond polar and reactive?",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write the substitution reaction of chloroethane with aqueous NaOH.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write the elimination reaction of bromoethane with alcoholic KOH.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Rank R–F, R–Cl, R–Br, R–I by reactivity and explain.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Halogenoalkane reactions",
                statement:
                  "Polar C–X; substitution vs elimination by conditions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "X more electronegative — C is δ+, X is δ−.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "δ+ carbon attacked by nucleophiles.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$C_2H_5Cl+OH^-\\to C_2H_5OH+Cl^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ethanol formed; balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$C_2H_5Br+KOH\\to C_2H_4+KBr+H_2O$ (alcoholic).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ethene formed via elimination.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conditions and products correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "R–I > R–Br > R–Cl > R–F.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "C–I weakest bond, breaks easiest.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) polar C-X (b) ethanol (c) ethene (d) I>Br>Cl>F",
          },
        },
        {
          id: "cial-c-u6-ha-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "1-bromobutane reacts with aqueous sodium hydroxide. What is the organic product?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Butanenitrile" },
              { id: "b", text: "But-1-ene" },
              { id: "c", text: "Butanoic acid" },
              { id: "d", text: "Butan-1-ol" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Substitution",
                statement:
                  "Aqueous OH$^-$ replaces halogen to give an alcohol.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Aqueous NaOH causes nucleophilic substitution, giving butan-1-ol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Butan-1-ol",
          },
        },
        {
          id: "cial-c-u6-ha-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reagent favours elimination rather than substitution in a halogenoalkane?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cold water" },
              { id: "b", text: "Aqueous sodium hydroxide" },
              { id: "c", text: "Alcoholic potassium hydroxide" },
              { id: "d", text: "Dilute hydrochloric acid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution vs elimination",
                statement:
                  "Aqueous base substitutes; alcoholic base eliminates HX.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alcoholic KOH promotes loss of HX and formation of an alkene.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Alcoholic potassium hydroxide",
          },
        },
        {
          id: "cial-c-u6-ha-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the moles of ethanol formed when $0.40$ mol of chloroethane reacts completely with aqueous NaOH.",
          response: {
            type: "numeric",
            parts: [{ label: "n(C2H5OH)", answer: 0.4, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Substitution stoichiometry",
                statement:
                  "C$_2$H$_5$Cl+OH$^-$ → C$_2$H$_5$OH+Cl$^-$; 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hydroxide substitutes chloride in a 1:1 nucleophilic substitution.",
                working: "C_2H_5Cl+OH^-\\to C_2H_5OH+Cl^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles of ethanol equal moles of chloroethane.",
                working: "1 \\times 0.40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of ethanol is $0.40$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.40$ mol",
          },
        },
        {
          id: "cial-c-u6-ha-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for the reaction of 1-bromobutane with KCN in ethanol, and name the product.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "KCN substitution",
                statement:
                  "CN$^-$ substitutes Br to form a nitrile and increases the carbon chain by one.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CN$^-$ is the nucleophile and Br is the leaving group.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "C$_4$H$_9$Br+KCN → C$_4$H$_9$CN+KBr.",
                working: "C_4H_9Br+KCN\\to C_4H_9CN+KBr",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The product has five carbon atoms and contains a –CN group.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Name: pentanenitrile.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$C_4H_9Br+KCN\\to C_4H_9CN+KBr$; pentanenitrile",
          },
        },
        {
          id: "cial-c-u6-ha-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which reagent converts a halogenoalkane into a nitrile?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "KCN in ethanol" },
              { id: "b", text: "Aqueous NaOH" },
              { id: "c", text: "Hydrochloric acid" },
              { id: "d", text: "Alcoholic KOH" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Nitrile formation",
                statement: "CN$^-$ replaces the halogen to give R–CN.",
              },
            ],
            steps: [
              {
                reasoning:
                  "KCN supplies the cyanide nucleophile needed for nitrile formation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "KCN in ethanol",
          },
        },
        {
          id: "cial-c-u6-ha-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of ethanol formed from $0.25$ mol of bromoethane with aqueous NaOH. $A_r$: C=12, H=1, O=16, Br=80.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Halogenoalkane", "bromoethane C₂H₅Br"],
              ["Amount", "0.25 mol"],
              ["Reagent", "aqueous NaOH → substitution"],
              ["Product", "ethanol C₂H₅OH, Mᵣ = 46"],
            ],
            {
              title: "Ethanol production data",
              caption: "1 mol C₂H₅Br gives 1 mol C₂H₅OH.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(C2H5OH)", answer: 11.5, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass from moles",
                statement: "$m=nM$; ethanol $M_r=46$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitution is 1:1, so $0.25$ mol bromoethane gives $0.25$ mol ethanol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$M_r(C_2H_5OH)=2(12)+6(1)+16=46$ g/mol.",
                working: "2(12)+6(1)+16=46",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass is $0.25\\times46=11.5$ g.",
                working: "0.25 \\times 46",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11.5$ g",
          },
        },
        {
          id: "cial-c-u6-ha-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Outline the mechanism of nucleophilic substitution in a halogenoalkane.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nucleophilic substitution",
                statement:
                  "Nu$^-$ attacks the polar $\\delta^+$ carbon and displaces X$^-$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The C–X bond is polar: carbon is $\\delta^+$ and halogen is $\\delta^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The nucleophile donates a lone pair to the carbon atom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The C–X bond breaks heterolytically and X$^-$ leaves.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Overall: R–X + Nu$^-$ → R–Nu + X$^-$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Nu attacks $\\delta^+$ carbon; X leaves",
          },
        },
        {
          id: "cial-c-u6-ha-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the mass of propene formed when $0.30$ mol of 2-bromopropane undergoes elimination with alcoholic KOH. $A_r$: C=12, H=1, Br=80.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Halogenoalkane", "2-bromopropane C₃H₇Br"],
              ["Amount", "0.30 mol"],
              ["Reagent", "alcoholic KOH → elimination"],
              ["Product", "propene C₃H₆, Mᵣ = 42"],
            ],
            {
              title: "Propene production data",
              caption: "1 mol C₃H₇Br gives 1 mol C₃H₆.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(C3H6)", answer: 12.6, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elimination stoichiometry",
                statement:
                  "C$_3$H$_7$Br+KOH → C$_3$H$_6$+KBr+H$_2$O; 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Alcoholic KOH removes HBr to form propene.",
                working: "C_3H_7Br+KOH\\to C_3H_6+KBr+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$M_r(C_3H_6)=3(12)+6(1)=42$ g/mol and moles propene = $0.30$ mol.",
                working: "3(12)+6(1)=42",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass is $0.30\\times42=12.6$ g.",
                working: "0.30 \\times 42",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12.6$ g",
          },
        },
        {
          id: "cial-c-u6-ha-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is formed when 1-chloropropane reacts with excess ammonia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propanenitrile" },
              { id: "b", text: "Propanoic acid" },
              { id: "c", text: "Propan-1-ol" },
              { id: "d", text: "Propan-1-amine" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Amine formation",
                statement:
                  "NH$_3$ substitutes halogen to give a primary amine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ammonia acts as a nucleophile, replacing Cl to form propan-1-amine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propan-1-amine",
          },
        },
        {
          id: "cial-c-u6-ha-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about halogenoalkanes is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The polar C–X bond makes carbon susceptible to nucleophiles",
              },
              { id: "b", text: "The C–X bond is non-polar" },
              {
                id: "c",
                text: "Carbon is $\\delta^-$ and attacked by electrophiles",
              },
              { id: "d", text: "Reactivity order is R–F > R–Cl > R–Br > R–I" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halogenoalkane polarity",
                statement:
                  "X is more electronegative, so carbon is $\\delta^+$ and is attacked by nucleophiles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only the polar-bond/nucleophile statement is consistent with the mechanism.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Polar C–X carbon attacked by nucleophiles",
          },
        },
        {
          id: "cial-c-u6-ha-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Complete combustion of $0.80$ mol of chloromethane produces how many moles of hydrogen chloride?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Halogenoalkane", "chloromethane CH₃Cl"],
              ["Amount", "0.80 mol"],
              ["Combustion", "$2CH_3Cl+3O_2 \\to 2CO_2+2H_2O+2HCl$"],
            ],
            {
              title: "Chloromethane combustion data",
              caption: "Each mole of CH₃Cl gives 1 mol HCl.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(HCl)", answer: 0.8, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combustion of chloromethane",
                statement:
                  "CH$_3$Cl+1.5O$_2$ → CO$_2$+HCl+H$_2$O; one Cl gives one HCl.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each chloromethane molecule contains one chlorine atom, so one HCl forms per molecule.",
                working: "1 \\times 0.80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of HCl is $0.80$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.80$ mol",
          },
        },
        {
          id: "cial-c-u6-ha-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Halogenoalkanes.",
          parts: [
            {
              label: "a",
              prompt:
                "Write the substitution product of 2-bromopropane with aqueous KOH.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write the elimination product of the same reaction with alcoholic KOH.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why aqueous and alcoholic KOH give different products.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "State the reactivity order of R–F, R–Cl, R–Br and R–I and explain it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Halogenoalkane reactions",
                statement:
                  "Aqueous base substitutes; alcoholic base eliminates; weaker C–X bonds react faster.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "OH$^-$ replaces Br to give propan-2-ol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Product is (CH$_3$)$_2$CHOH.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alcoholic KOH removes HBr to give propene.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Product is CH$_2$=CHCH$_3$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Both reactions start with attack/removal involving the polar C–Br bond.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Water present in aqueous KOH favours substitution to the alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Alcoholic KOH favours elimination because base removes H and Br leaves as HBr.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Reactivity: R–I > R–Br > R–Cl > R–F.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "C–I is weakest and breaks most easily; C–F is strongest.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) propan-2-ol (b) propene (c) solvent controls substitution/elimination (d) I>Br>Cl>F",
          },
        },
        {
          id: "ciealc-u6-ha-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows two reactions of 1-bromobutane. (i) Identify which reaction is substitution and which is elimination, giving the organic product of each. (ii) Calculate the mass of the organic product formed in reaction 2 if $0.40$ mol of 1-bromobutane reacts completely. $A_r$: C=12, H=1, Br=80.",
          figure: acctTable(
            ["Reaction", "Reagent / conditions", "Organic product"],
            [
              ["1", "aqueous NaOH", "butan-1-ol C₄H₉OH"],
              ["2", "alcoholic KOH", "but-1-ene C₄H₈"],
            ],
            {
              title: "Reactions of 1-bromobutane",
              caption:
                "Solvent decides substitution vs elimination; Mᵣ(but-1-ene) = 56.",
              strongRows: [1],
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Substitution vs elimination",
                statement:
                  "Aqueous base → substitution (alcohol); alcoholic base → elimination (alkene).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reaction 1 (aqueous NaOH) is nucleophilic substitution → butan-1-ol; reaction 2 (alcoholic KOH) is elimination → but-1-ene.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "1 mol C₄H₉Br gives 1 mol C₄H₈; n(product) = 0.40 mol.",
                working: "1 \\times 0.40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "mass = 0.40 × 56 = 22.4 g.",
                working: "0.40 \\times 56 = 22.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(i) sub→butan-1-ol, elim→but-1-ene (ii) 22.4 g",
            commonErrors: [
              "Using Mᵣ of the halogenoalkane instead of the alkene product.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-c-u6-hydrocarbons-halo-notes",
      title: "Hydrocarbons and halogenoalkanes — revision notes",
      summary:
        "Alkane/alkene reactions and halogenoalkane substitution vs elimination.",
      sections: [
        {
          heading: "Hydrocarbons",
          body: "Alkanes C$_n$H$_{2n+2}$: combustion + free-radical substitution (UV). Alkenes C$_n$H$_{2n}$: addition across C=C — H₂/Ni, Br₂ (decolourises bromine water), H₂O/H₃PO₄, HX. π bond weaker → more reactive.",
        },
        {
          heading: "Halogenoalkanes",
          body: "Polar C–δ+ carbon attacked by nucleophiles. Reactivity R–I>R–Br>R–Cl>R–F (weaker C–X). Aqueous OH⁻ → alcohol (substitution); alcoholic OH⁻ → alkene (elimination). KCN → nitrile (+1 C).",
        },
        {
          heading: "Exam checklist",
          body: "Check conditions: aqueous vs alcoholic KOH changes product completely. For mechanism questions show Nu⁻ attacking δ+ carbon and X⁻ leaving.",
        },
      ],
    },
  ],
};
