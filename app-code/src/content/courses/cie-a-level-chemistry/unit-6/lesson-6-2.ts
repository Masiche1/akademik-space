import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson612: Lesson = {
  id: "cial-c-u6-lesson-6-2",
  code: "6-2",
  title: "Alcohols, carbonyls and carboxylic acids",
  goal: "I CAN describe reactions of alcohols, aldehydes, ketones and carboxylic acids.",
  standards: ["9701 6.2: oxygen compounds"],
  vocabulary: [
    {
      term: "Alcohol",
      definition:
        "R–OH; classified primary/secondary/tertiary by carbon bearing OH.",
    },
    {
      term: "Oxidation",
      definition:
        "Loss of H / gain of O; alcohols → aldehydes/ketones → acids.",
    },
    { term: "Aldehyde", definition: "R–CHO; oxidises to carboxylic acid." },
    { term: "Ketone", definition: "R–CO–R; resistant to oxidation." },
    {
      term: "Carboxylic acid",
      definition: "R–COOH; acidic, forms esters with alcohols.",
    },
    {
      term: "Esterification",
      definition:
        "Carboxylic acid + alcohol → ester + water (conc H₂SO₄ catalyst).",
    },
  ],
  concepts: [
    {
      id: "cial-c-u6-alcohols-carbonyls",
      title: "Alcohols and carbonyl compounds",
      skill:
        "Describe oxidation of alcohols and reactions of aldehydes/ketones.",
      lesson: {
        sections: [
          {
            heading: "Alcohol classification",
            figure: compareTables(
              {
                title: "Primary (1°)",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Structure", "OH on terminal C"],
                  ["Oxidation", "aldehyde → carboxylic acid"],
                ],
              },
              {
                title: "Secondary (2°) / Tertiary (3°)",
                columns: ["Feature", "Detail"],
                rows: [
                  ["2° product", "ketone only"],
                  ["3° product", "resists oxidation (no H on carbinol C)"],
                ],
              },
              {
                caption:
                  "Test: acidified K₂Cr₂O₇ — orange → green when oxidised.",
              },
            ),
            body: "Primary (1°): OH on terminal C → oxidises to aldehyde then carboxylic acid. Secondary (2°): OH on middle C → oxidises to ketone only. Tertiary (3°): no H on carbinol C → resistant to oxidation. Test: acidified K₂Cr₂O₇ — orange→green when oxidised.",
          },
          {
            heading: "Aldehydes and ketones",
            figure: acctTable(
              ["Test", "Aldehyde (R–CHO)", "Ketone (R–CO–R)"],
              [
                ["Tollens' reagent", "silver mirror forms", "no reaction"],
                [
                  "Fehling's / Benedict's",
                  "red Cu₂O precipitate",
                  "no reaction",
                ],
                ["Oxidation", "→ carboxylic acid", "resists oxidation"],
              ],
              {
                title: "Distinguishing aldehydes from ketones",
                caption:
                  "Both contain C=O; only aldehydes reduce Tollens'/Fehling's.",
              },
            ),
            body: "Both contain C=O. Aldehyde R–CHO oxidises easily to R–COOH (Tollens' reagent [Ag(NH₃)₂]⁺ gives silver mirror; Fehling's/Benedict's give red Cu₂O). Ketone R–CO–R resists oxidation — distinguish aldehyde from ketone with Tollens'.",
          },
          {
            heading: "Reactions",
            figure: acctTable(
              ["Substrate", "Reaction", "Product"],
              [
                ["Alcohol", "dehydration — conc H₂SO₄, heat", "alkene + water"],
                [
                  "Alcohol",
                  "esterification — carboxylic acid",
                  "ester + water",
                ],
                [
                  "Aldehyde / ketone",
                  "nucleophilic addition — HCN, NaBH₄",
                  "hydroxy-nitrile / alcohol",
                ],
                ["Carboxylic acid", "metal or carbonate", "salt + H₂ or CO₂"],
              ],
              {
                title: "Reactions of oxygen compounds",
                caption:
                  "Carbonyls undergo nucleophilic addition; acids donate H⁺.",
              },
            ),
            body: "Alcohols: combustion, dehydration (conc H₂SO₄, heat → alkene), esterification. Carbonyls: nucleophilic addition (HCN, NaBH₄ reduction). Carboxylic acids: acidic (H⁺ donor), react with metals/carbonates (CO₂), form esters.",
          },
        ],
        keyFormulas: [
          {
            name: "Oxidation chain",
            statement:
              "1° alcohol → aldehyde → carboxylic acid; 2° → ketone; 3° resistant.",
          },
          {
            name: "Tollens'",
            statement: "Aldehyde + [Ag(NH₃)₂]⁺ → silver mirror.",
          },
        ],
        workedExample: {
          problem: "What product forms when propan-1-ol is oxidised?",
          figure: processFigure(
            [
              {
                title: "propan-1-ol (1°)",
                subtitle: "CH₃CH₂CH₂OH",
                icon: "flask",
              },
              {
                title: "propanal (aldehyde)",
                subtitle: "limited oxidant",
                icon: "arrow-right",
              },
              {
                title: "propanoic acid",
                subtitle: "excess oxidant",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "Primary alcohols oxidise stepwise: alcohol → aldehyde → acid.",
            },
          ),
          solution:
            "Primary alcohol → propanal (CH₃CH₂CHO), then propanoic acid with excess oxidant.",
        },
      },
      questions: [
        {
          id: "cial-c-u6-ac-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which alcohol class is most resistant to oxidation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tertiary" },
              { id: "b", text: "Secondary" },
              { id: "c", text: "All oxidise equally" },
              { id: "d", text: "Primary" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alcohol oxidation",
                statement: "3° has no H on carbinol C — can't oxidise.",
              },
            ],
            steps: [
              {
                reasoning: "Tertiary alcohols resist oxidation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tertiary",
          },
        },
        {
          id: "cial-c-u6-ac-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for esterification of ethanoic acid with ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Esterification",
                statement: "Acid + alcohol → ester + water (conc H₂SO₄).",
              },
            ],
            steps: [
              {
                reasoning:
                  "$CH_3COOH+C_2H_5OH\\rightleftharpoons CH_3COOC_2H_5+H_2O$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Ethyl ethanoate formed.", marks: 1, markCode: "M" },
              {
                reasoning: "Equation balanced, reversible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$CH_3COOC_2H_5+H_2O$",
          },
        },
        {
          id: "cial-c-u6-ac-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How would you distinguish between ethanal (aldehyde) and propanone (ketone)?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carbonyl tests",
                statement: "Aldehyde oxidises; ketone doesn't.",
              },
            ],
            steps: [
              {
                reasoning: "Use Tollens' reagent [Ag(NH₃)₂]⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethanol→ethanal oxidises: silver mirror forms.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Propanone (ketone) does not react.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Silver mirror = aldehyde confirmed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Tollens' test — silver mirror = aldehyde",
          },
        },
        {
          id: "cial-c-u6-ac-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Oxygen compounds.",
          parts: [
            {
              label: "a",
              prompt:
                "Classify propan-2-ol as 1°, 2° or 3° and predict its oxidation product.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Write the equation for oxidation of ethanol to ethanoic acid.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "What reagent distinguishes aldehydes from ketones?",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Write the equation for ethanoic acid reacting with sodium carbonate.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Oxygen compounds",
                statement:
                  "Alcohol oxidation chain; Tollens' for aldehydes; acids + carbonates → CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Propan-2-ol: OH on middle C = secondary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Oxidises to propanone (ketone).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Cannot go further to acid.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$C_2H_5OH+2[O]\\to CH_3COOH+H_2O$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ethanol → ethanoic acid via aldehyde.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balanced correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Tollens' reagent (or Fehling's/Benedict's).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$2CH_3COOH+Na_2CO_3\\to 2CH_3COONa+H_2O+CO_2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "CO₂ evolved; balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2°→propanone (b) ethanol→ethanoic acid (c) Tollens' (d) CO2 evolved",
          },
        },
        {
          id: "cial-c-u6-ac-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which alcohol is secondary?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Methanol" },
              { id: "b", text: "Propan-2-ol" },
              { id: "c", text: "2-methylpropan-2-ol" },
              { id: "d", text: "Propan-1-ol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alcohol classification",
                statement:
                  "Classification depends on the number of carbon groups attached to the carbinol carbon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propan-2-ol has OH on the middle carbon, which is bonded to two other carbons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propan-2-ol",
          },
        },
        {
          id: "cial-c-u6-ac-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is observed when an aldehyde is warmed with Tollens' reagent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A silver mirror forms" },
              { id: "b", text: "The solution turns green" },
              { id: "c", text: "A blue precipitate forms" },
              { id: "d", text: "No visible change occurs" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tollens' test",
                statement: "Aldehydes reduce Tollens' reagent to silver metal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Silver deposited on the glass gives a mirror-like coating for aldehydes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "A silver mirror forms",
          },
        },
        {
          id: "cial-c-u6-ac-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the mass of ethanoic acid produced by oxidation of $0.20$ mol of ethanol. $M_r$ ethanoic acid = 60.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ethanol class", "primary (CH₃CH₂OH)"],
              ["Amount", "0.20 mol"],
              ["Oxidation product", "ethanoic acid CH₃COOH, Mᵣ = 60"],
              ["Stoichiometry", "1 mol ethanol → 1 mol ethanoic acid"],
            ],
            {
              title: "Ethanol oxidation data",
              caption: "1° alcohol oxidises to carboxylic acid.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(CH3COOH)", answer: 12, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Alcohol oxidation",
                statement:
                  "Primary alcohol oxidises to carboxylic acid in a 1:1 carbon-chain reaction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethanol C$_2$H$_5$OH oxidises to ethanoic acid CH$_3$COOH.",
                working: "C_2H_5OH+2[O]\\to CH_3COOH+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moles of ethanoic acid equal moles of ethanol, $0.20$ mol.",
                working: "1 \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass is $0.20\\times60=12$ g.",
                working: "0.20 \\times 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$ g",
          },
        },
        {
          id: "cial-c-u6-ac-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the products formed when propan-1-ol, propan-2-ol and 2-methylpropan-2-ol are oxidised.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alcohol oxidation",
                statement:
                  "1° alcohols give acids, 2° give ketones, 3° resist oxidation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propan-1-ol is primary and oxidises first to propanal then propanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Propan-2-ol is secondary and oxidises to propanone only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "2-methylpropan-2-ol is tertiary and has no H on the carbinol carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore the tertiary alcohol is resistant to oxidation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "1°→acid, 2°→ketone, 3° resistant",
          },
        },
        {
          id: "cial-c-u6-ac-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What product forms when propan-2-ol is oxidised?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propanal" },
              { id: "b", text: "Propanoic acid" },
              { id: "c", text: "Propene" },
              { id: "d", text: "Propanone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Secondary alcohol oxidation",
                statement: "A secondary alcohol gives a ketone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propan-2-ol is secondary, so oxidation gives propanone.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propanone",
          },
        },
        {
          id: "cial-c-u6-ac-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In esterification, $0.50$ mol ethanoic acid reacts with $0.50$ mol ethanol. Assuming complete reaction, calculate the moles of water formed.",
          figure: acctTable(
            ["Species", "Amount"],
            [
              ["CH₃COOH", "0.50 mol"],
              ["C₂H₅OH", "0.50 mol"],
              [
                "Reaction",
                "$CH_3COOH+C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5+H_2O$",
              ],
            ],
            {
              title: "Esterification data",
              caption: "1:1 ratio — water formed equals limiting reagent.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(H2O)", answer: 0.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Esterification stoichiometry",
                statement: "Acid + alcohol → ester + water in a 1:1:1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each mole of acid and alcohol produces one mole of water.",
                working:
                  "CH_3COOH+C_2H_5OH\\rightleftharpoons CH_3COOC_2H_5+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Limiting amount is $0.50$ mol, so water is also $0.50$ mol.",
                working: "1 \\times 0.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of water is $0.50$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.50$ mol",
          },
        },
        {
          id: "cial-c-u6-ac-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How would you distinguish ethanal from propanone using Fehling's solution?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fehling's test",
                statement:
                  "Aldehydes reduce Fehling's solution on heating; ketones do not.",
              },
            ],
            steps: [
              {
                reasoning: "Warm each compound with Fehling's solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ethanal is an aldehyde and reduces Cu$^{2+}$ in Fehling's solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A brick-red precipitate of Cu$_2$O forms for ethanal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Propanone is a ketone and gives no precipitate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Brick-red Cu$_2$O = aldehyde",
          },
        },
        {
          id: "cial-c-u6-ac-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the percentage by mass of oxygen in ethanol, $C_2H_6O$, $M_r=46$.",
          response: {
            type: "numeric",
            parts: [{ label: "%O", answer: 34.8, unit: "%", tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "% element = mass of element / $M_r$ $\\times100$.",
              },
            ],
            steps: [
              {
                reasoning: "One oxygen atom contributes $16$ to $M_r=46$.",
                working: "1 \\times 16 = 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage oxygen is $\\frac{16}{46}\\times100=34.8\\%$.",
                working: "\\frac{16}{46}\\times100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$34.8\\%$",
          },
        },
        {
          id: "cial-c-u6-ac-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which alcohol can be dehydrated by concentrated sulfuric acid to give but-2-ene as the major alkene product?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Butan-2-ol" },
              { id: "b", text: "Methanol" },
              { id: "c", text: "Butan-1-ol" },
              { id: "d", text: "2-methylpropan-2-ol" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Dehydration",
                statement:
                  "Concentrated H$_2$SO$_4$ removes water from an alcohol to form an alkene.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Butan-2-ol loses water to give the more substituted but-2-ene as major product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Butan-2-ol",
          },
        },
        {
          id: "cial-c-u6-ac-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which carbonyl compound is resistant to oxidation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanal" },
              { id: "b", text: "Methanal" },
              { id: "c", text: "Propanone" },
              { id: "d", text: "Butanal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ketone oxidation",
                statement:
                  "Ketones lack an H on the carbonyl carbon and resist oxidation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propanone is a ketone, so it does not oxidise under normal conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propanone",
          },
        },
        {
          id: "cial-c-u6-ac-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of propanone produced from oxidation of $0.60$ mol propan-2-ol. $M_r$ propanone = 58.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Alcohol class", "secondary (CH₃CHOHCH₃)"],
              ["Amount", "0.60 mol"],
              ["Oxidation product", "propanone (CH₃)₂CO, Mᵣ = 58"],
              ["Stoichiometry", "1 mol propan-2-ol → 1 mol propanone"],
            ],
            {
              title: "Propan-2-ol oxidation data",
              caption: "2° alcohol oxidises to ketone only.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(C3H6O)", answer: 34.8, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Secondary alcohol oxidation",
                statement: "Propan-2-ol oxidises to propanone in a 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Secondary alcohol gives ketone: CH$_3$CHOHCH$_3$ → CH$_3$COCH$_3$.",
                working: "CH_3CHOHCH_3+ [O]\\to CH_3COCH_3+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles propanone = $0.60$ mol.",
                working: "1 \\times 0.60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass is $0.60\\times58=34.8$ g.",
                working: "0.60 \\times 58",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$34.8$ g",
          },
        },
        {
          id: "cial-c-u6-ac-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Alcohols and carbonyl compounds.",
          parts: [
            {
              label: "a",
              prompt:
                "Classify butan-1-ol and state its final oxidation product.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write the equation for oxidation of ethanol to ethanoic acid.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the reagent used to distinguish aldehydes from ketones.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Explain why tertiary alcohols resist oxidation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alcohol oxidation",
                statement:
                  "Oxidation depends on whether the carbinol carbon has hydrogen; Tollens' distinguishes aldehydes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Butan-1-ol is primary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "It oxidises to butanoic acid.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Primary alcohol chain: ethanol → ethanal → ethanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "C$_2$H$_5$OH+2[O] → CH$_3$COOH+H$_2$O.",
                working: "C_2H_5OH+2[O]\\to CH_3COOH+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Equation balanced for carbon, hydrogen and oxygen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Tollens' reagent, Fehling's solution or Benedict's solution.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Tertiary alcohol has no hydrogen on the carbinol carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Oxidation requires removal of H from that carbon or formation of C=O there.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Without that H the required oxidation step cannot occur.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 1°→butanoic acid (b) ethanol→ethanoic acid (c) Tollens'/Fehling's (d) no carbinol H",
          },
        },
      ],
    },
    {
      id: "cial-c-u6-carboxylic",
      title: "Carboxylic acids and esters",
      skill:
        "Describe acidity of carboxylic acids and formation/hydrolysis of esters.",
      lesson: {
        sections: [
          {
            heading: "Carboxylic acid properties",
            figure: acctTable(
              ["Reagent", "Observation / product"],
              [
                ["Active metal (e.g. Mg)", "H₂ gas evolved"],
                ["Carbonate / hydrogencarbonate", "CO₂ evolved"],
                ["NaOH / bases", "carboxylate salt + water"],
                ["Universal indicator", "acidic (weaker than mineral acids)"],
              ],
              {
                title: "Reactions of carboxylic acids",
                caption:
                  "R–COOH donates H⁺ — weaker than HCl but stronger than alcohols/phenols.",
              },
            ),
            body: "R–COOH contains –COOH group: acidic (donates H⁺, weaker than mineral acids but stronger than alcohols/phenols). React with metals → H₂; carbonates → CO₂; bases → salts. Ethanoic acid is the vinegar acid.",
          },
          {
            heading: "Ester formation",
            figure: processFigure(
              [
                {
                  title: "Carboxylic acid + alcohol",
                  subtitle: "e.g. CH₃COOH + C₂H₅OH",
                  icon: "flask-conical",
                },
                {
                  title: "conc H₂SO₄ catalyst",
                  subtitle: "reversible ⇌",
                  icon: "zap",
                },
                {
                  title: "Ester + water",
                  subtitle: "remove water to drive forward",
                  icon: "droplets",
                },
              ],
              {
                layout: "row",
                caption:
                  "Naming: alkyl alkanoate, e.g. ethyl ethanoate (fruity smell).",
              },
            ),
            body: "Carboxylic acid + alcohol ⇌ ester + water, catalysed by conc H₂SO₄ (reversible — remove water to drive forward). Esters have fruity smells — used in flavourings and perfumes. Naming: alkyl alkanoate, e.g. ethyl ethanoate.",
          },
          {
            heading: "Ester hydrolysis",
            figure: compareTables(
              {
                title: "Acid hydrolysis",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Reagents", "dil H₂SO₄, heat"],
                  ["Products", "carboxylic acid + alcohol"],
                  ["Reversible", "yes"],
                ],
              },
              {
                title: "Alkaline hydrolysis",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Reagents", "NaOH, heat"],
                  ["Products", "carboxylate salt + alcohol"],
                  ["Reversible", "no — saponification (soap)"],
                ],
              },
              {
                caption:
                  "Alkaline hydrolysis is irreversible because the carboxylate cannot be protonated.",
              },
            ),
            body: "Reverse of esterification. Acid hydrolysis (dil H₂SO₄, heat): ester + water → acid + alcohol. Alkaline hydrolysis (NaOH, heat): ester + NaOH → carboxylate salt + alcohol — irreversible (soap making = saponification).",
          },
        ],
        keyFormulas: [
          {
            name: "Esterification",
            statement: "$RCOOH+R'OH\\rightleftharpoons RCOOR'+H_2O$",
          },
          {
            name: "Saponification",
            statement: "Ester + NaOH → carboxylate + alcohol (irreversible).",
          },
        ],
        workedExample: {
          problem: "Name the ester formed from methanol and propanoic acid.",
          figure: acctTable(
            ["Component", "Contribution"],
            [
              ["Alcohol", "methanol CH₃OH → 'methyl'"],
              ["Acid", "propanoic acid CH₃CH₂COOH → 'propanoate'"],
              ["Ester", "CH₃CH₂COOCH₃ = methyl propanoate"],
            ],
            {
              title: "Naming esters",
              caption:
                "Alcohol part first ('methyl'), acid part second ('propanoate').",
            },
          ),
          solution:
            "Methyl propanoate: $CH_3OH+CH_3CH_2COOH\\to CH_3CH_2COOCH_3+H_2O$.",
        },
      },
      questions: [
        {
          id: "cial-c-u6-ca-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What functional group defines a carboxylic acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–CHO" },
              { id: "b", text: "–CO–" },
              { id: "c", text: "–COOH" },
              { id: "d", text: "–OH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carboxylic acid",
                statement: "Contains –COOH group.",
              },
            ],
            steps: [
              {
                reasoning: "Carboxylic acids have –COOH.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "–COOH",
          },
        },
        {
          id: "cial-c-u6-ca-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for propanoic acid reacting with sodium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Acid + metal",
                statement: "Carboxylic acid + metal → salt + H₂.",
              },
            ],
            steps: [
              {
                reasoning: "$2CH_3CH_2COOH+2Na\\to 2CH_3CH_2COONa+H_2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sodium propanoate + hydrogen formed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equation balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2CH_3CH_2COONa+H_2$",
          },
        },
        {
          id: "cial-c-u6-ca-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why esterification is reversible and how industrial production drives it forward.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Esterification equilibrium",
                statement: "Reversible; remove water shifts right.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reaction is equilibrium: acid + alcohol ⇌ ester + water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Water is a product — removing it shifts equilibrium right (Le Chatelier).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conc H₂SO₄ catalyst speeds both directions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Continuous removal of water/ester drives completion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Remove water → shifts right",
          },
        },
        {
          id: "cial-c-u6-ca-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Carboxylic acids and esters.",
          parts: [
            {
              label: "a",
              prompt: "What is the functional group of a carboxylic acid?",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Write the equation for ethanoic acid + ethanol → ester.",
              marks: 3,
            },
            { label: "c", prompt: "Name the ester formed.", marks: 1 },
            {
              label: "d",
              prompt:
                "Explain the difference between acid and alkaline hydrolysis of esters.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Esters",
                statement:
                  "Esterification reversible; acid hydrolysis reversible, alkaline irreversible.",
              },
            ],
            steps: [
              { part: "a", reasoning: "–COOH group.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning:
                  "$CH_3COOH+C_2H_5OH\\rightleftharpoons CH_3COOC_2H_5+H_2O$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Conc H₂SO₄ catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Reversible arrow used.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ethyl ethanoate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Acid hydrolysis: ester + water → acid + alcohol (reversible).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Alkaline: ester + NaOH → carboxylate salt + alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Alkaline is irreversible — carboxylate doesn't react with water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Alkaline used in soap-making (saponification).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) -COOH (b) esterification eqn (c) ethyl ethanoate (d) acid rev vs alkaline irrev",
          },
        },
        {
          id: "cial-c-u6-ca-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is observed when ethanoic acid is added to sodium carbonate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide is evolved" },
              { id: "b", text: "An ester forms immediately" },
              { id: "c", text: "Hydrogen is evolved" },
              { id: "d", text: "No reaction occurs" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Acid + carbonate",
                statement:
                  "Carboxylic acid + carbonate → salt + water + CO$_2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethanoic acid is acidic enough to release CO$_2$ from carbonate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Carbon dioxide is evolved",
          },
        },
        {
          id: "cial-c-u6-ca-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the name of the ester formed from methanol and butanoic acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethyl butanoate" },
              { id: "b", text: "Butyl methanoate" },
              { id: "c", text: "Methyl propanoate" },
              { id: "d", text: "Methyl butanoate" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ester naming",
                statement:
                  "Alkyl group from alcohol first, alkanoate from acid second.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Methanol gives methyl and butanoic acid gives butanoate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Methyl butanoate",
          },
        },
        {
          id: "cial-c-u6-ca-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the moles of ethyl ethanoate formed from $0.40$ mol ethanoic acid and excess ethanol.",
          figure: acctTable(
            ["Species", "Amount"],
            [
              ["CH₃COOH", "0.40 mol"],
              ["C₂H₅OH", "excess"],
              [
                "Reaction",
                "$CH_3COOH+C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5+H_2O$",
              ],
            ],
            {
              title: "Esterification data",
              caption: "Acid is limiting — 1 mol acid gives 1 mol ester.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(ester)", answer: 0.4, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Esterification stoichiometry",
                statement: "Acid + alcohol → ester + water in a 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "One mole of ethanoic acid gives one mole of ester.",
                working:
                  "CH_3COOH+C_2H_5OH\\rightleftharpoons CH_3COOC_2H_5+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ethanol is in excess, so acid amount controls product.",
                working: "1 \\times 0.40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of ethyl ethanoate is $0.40$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.40$ mol",
          },
        },
        {
          id: "cial-c-u6-ca-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for methanol reacting with propanoic acid to form an ester, and name the product.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Esterification",
                statement:
                  "Carboxylic acid + alcohol ⇌ ester + water with conc H$_2$SO$_4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Methanol is CH$_3$OH and propanoic acid is CH$_3$CH$_2$COOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CH$_3$OH+CH$_3$CH$_2$COOH ⇌ CH$_3$CH$_2$COOCH$_3$+H$_2$O.",
                working:
                  "CH_3OH+CH_3CH_2COOH\\rightleftharpoons CH_3CH_2COOCH_3+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reaction is reversible and catalysed by concentrated sulfuric acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Name: methyl propanoate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$CH_3CH_2COOCH_3+H_2O$; methyl propanoate",
          },
        },
        {
          id: "cial-c-u6-ca-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance is a carboxylic acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH$_3$CHO" },
              { id: "b", text: "CH$_3$COOCH$_3$" },
              { id: "c", text: "CH$_3$CH$_2$OH" },
              { id: "d", text: "CH$_3$COOH" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carboxylic acid",
                statement: "Contains the –COOH functional group.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CH$_3$COOH contains –COOH; the others are aldehyde, alcohol and ester.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH$_3$COOH",
          },
        },
        {
          id: "cial-c-u6-ca-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of sodium ethanoate formed when $0.30$ mol ethanoic acid reacts with excess NaOH. $M_r$ sodium ethanoate = 82.",
          figure: acctTable(
            ["Species", "Amount"],
            [
              ["CH₃COOH", "0.30 mol"],
              ["NaOH", "excess"],
              ["Product", "sodium ethanoate CH₃COONa, Mᵣ = 82"],
              ["Stoichiometry", "1 mol acid → 1 mol salt"],
            ],
            {
              title: "Neutralisation data",
              caption: "Acid + base → carboxylate salt + water.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(CH3COONa)", answer: 24.6, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Acid + base",
                statement: "CH$_3$COOH+NaOH → CH$_3$COONa+H$_2$O; 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "One mole of acid gives one mole of sodium salt.",
                working: "CH_3COOH+NaOH\\to CH_3COONa+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles of salt = $0.30$ mol.",
                working: "1 \\times 0.30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass is $0.30\\times82=24.6$ g.",
                working: "0.30 \\times 82",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24.6$ g",
          },
        },
        {
          id: "cial-c-u6-ca-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkaline hydrolysis of an ester is irreversible.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkaline hydrolysis",
                statement:
                  "Ester + NaOH → carboxylate salt + alcohol; the salt does not revert to ester.",
              },
            ],
            steps: [
              {
                reasoning:
                  "OH$^-$ attacks the ester and breaks the acyl–oxygen bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products are the carboxylate ion and the alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The carboxylate ion is resonance stabilised and is not basic enough to remove H$^+$ from water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore the reverse esterification cannot occur and the reaction goes to completion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Carboxylate salt prevents reversal",
          },
        },
        {
          id: "cial-c-u6-ca-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the moles of CO$_2$ produced when $0.50$ mol ethanoic acid reacts completely with sodium carbonate.",
          figure: acctTable(
            ["Species", "Amount"],
            [
              ["CH₃COOH", "0.50 mol"],
              ["Na₂CO₃", "excess"],
              ["Reaction", "$2CH_3COOH+Na_2CO_3 \\to 2CH_3COONa+H_2O+CO_2$"],
            ],
            {
              title: "Acid + carbonate data",
              caption: "2 mol acid give 1 mol CO₂.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(CO2)", answer: 0.25, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Acid + carbonate",
                statement:
                  "2CH$_3$COOH+Na$_2$CO$_3$ → 2CH$_3$COONa+CO$_2$+H$_2$O.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two moles of carboxylic acid produce one mole of CO$_2$.",
                working: "2CH_3COOH+Na_2CO_3\\to 2CH_3COONa+CO_2+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles CO$_2$ = $0.50/2=0.25$ mol.",
                working: "0.50 \\div 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount of CO$_2$ is $0.25$ mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.25$ mol",
          },
        },
        {
          id: "cial-c-u6-ca-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the role of concentrated sulfuric acid in esterification?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only a solvent" },
              { id: "b", text: "Reducing agent" },
              { id: "c", text: "Oxidising agent" },
              { id: "d", text: "Catalyst and dehydrating agent" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification conditions",
                statement:
                  "Conc H$_2$SO$_4$ catalyses esterification and absorbs water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It speeds the reversible reaction and removes water to drive it forward.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Catalyst and dehydrating agent",
          },
        },
        {
          id: "cial-c-u6-ca-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which pair gives the products of acid hydrolysis of ethyl ethanoate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanal and ethanol" },
              { id: "b", text: "Ethanoic acid and ethanol" },
              { id: "c", text: "Ethene and ethanoic acid" },
              { id: "d", text: "Sodium ethanoate and ethanol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Ester hydrolysis",
                statement:
                  "Acid hydrolysis reverses esterification to give acid + alcohol.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CH$_3$COOC$_2$H$_5$+H$_2$O → CH$_3$COOH+C$_2$H$_5$OH.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ethanoic acid and ethanol",
          },
        },
        {
          id: "cial-c-u6-ca-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the percentage by mass of carbon in ethanoic acid, $CH_3COOH$, $M_r=60$.",
          response: {
            type: "numeric",
            parts: [{ label: "%C", answer: 40, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "% C = mass of carbon / $M_r$ $\\times100$.",
              },
            ],
            steps: [
              {
                reasoning: "Two carbon atoms contribute $2\\times12=24$.",
                working: "2 \\times 12 = 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage carbon is $\\frac{24}{60}\\times100=40\\%$.",
                working: "\\frac{24}{60}\\times100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40\\%$",
          },
        },
        {
          id: "cial-c-u6-ca-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Carboxylic acids and esters.",
          parts: [
            {
              label: "a",
              prompt: "State the functional group of a carboxylic acid.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Write the equation for propanoic acid reacting with sodium carbonate.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write the esterification equation for methanol and ethanoic acid and name the ester.",
              marks: 4,
            },
            { label: "d", prompt: "State one use of esters.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Carboxylic acids and esters",
                statement:
                  "Acids release CO$_2$ from carbonates; esterification is acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Functional group is –COOH.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "2CH$_3$CH$_2$COOH+Na$_2$CO$_3$ → 2CH$_3$CH$_2$COONa+CO$_2$+H$_2$O.",
                working: "2CH_3CH_2COOH+Na_2CO_3\\to 2CH_3CH_2COONa+CO_2+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "CO$_2$ is evolved and equation is balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CH$_3$OH+CH$_3$COOH ⇌ CH$_3$COOCH$_3$+H$_2$O.",
                working: "CH_3OH+CH_3COOH\\rightleftharpoons CH_3COOCH_3+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Conc H$_2$SO$_4$ catalyst and reversible arrow are required.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ester is methyl ethanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Equation and name are correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Any valid use: flavourings, perfumes or solvents.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Use correctly stated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) -COOH (b) CO2 evolved (c) methyl ethanoate (d) flavour/perfume",
          },
        },
        {
          id: "ciealc-u6-ca-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives data for the alkaline hydrolysis of an ester. (i) Write the equation for the reaction. (ii) Calculate the mass of ethanol produced from $0.25$ mol of the ester. (iii) Explain why alkaline hydrolysis is irreversible.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ester", "ethyl propanoate C₂H₅COOC₂H₅"],
              ["Mᵣ (ester)", "102"],
              ["Amount", "0.25 mol"],
              ["Reagent", "NaOH(aq), heat"],
              ["Products", "sodium propanoate + ethanol"],
            ],
            {
              title: "Alkaline hydrolysis data",
              caption: "Mᵣ(ethanol) = 46; 1 mol ester gives 1 mol alcohol.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Alkaline hydrolysis",
                statement:
                  "Ester + NaOH → carboxylate salt + alcohol; irreversible.",
              },
            ],
            steps: [
              {
                reasoning: "C₂H₅COOC₂H₅ + NaOH → C₂H₅COONa + C₂H₅OH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(ethanol) = 0.25 mol; mass = 0.25 × 46 = 11.5 g.",
                working: "0.25 \\times 46",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "The carboxylate salt cannot be protonated back to the acid, so the equilibrium cannot reverse.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "11.5 g ethanol; carboxylate prevents reversal",
            commonErrors: ["Using Mᵣ of the ester instead of ethanol."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-c-u6-oxygen-compounds-notes",
      title: "Alcohols, carbonyls and carboxylic acids — revision notes",
      summary: "Oxidation of alcohols, carbonyl tests and ester chemistry.",
      sections: [
        {
          heading: "Oxidation chain",
          body: "1° alcohol → aldehyde → carboxylic acid (acidified K₂Cr₂O₇ orange→green). 2° → ketone only. 3° resistant. Tollens' [Ag(NH₃)₂]⁺ gives silver mirror with aldehydes — distinguishes them from ketones.",
        },
        {
          heading: "Esters",
          body: "Acid + alcohol ⇌ ester + water (conc H₂SO₄). Remove water → drives forward. Names: alkyl alkanoate (ethyl ethanoate). Acid hydrolysis reversible; alkaline hydrolysis (NaOH) irreversible → carboxylate + alcohol = saponification (soap).",
        },
        {
          heading: "Exam checklist",
          body: "For oxidation state classification check the carbon bearing –OH: 1°/2°/3° determines product. Always include catalyst and conditions in organic equations.",
        },
      ],
    },
  ],
};
