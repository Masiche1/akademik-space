import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "olec-u2-lesson-2-3",
  code: "2-3",
  title: "Government Intervention",
  goal: "I CAN explain taxes, subsidies and price controls in markets.",
  standards: ["2281 2.3"],
  vocabulary: [
    {
      term: "Indirect tax",
      definition: "Tax on goods/services (VAT, excise duty).",
    },
    {
      term: "Subsidy",
      definition: "Government payment to producers to lower costs.",
    },
    {
      term: "Price ceiling",
      definition: "Maximum legal price (rent control).",
    },
    { term: "Price floor", definition: "Minimum legal price (minimum wage)." },
    {
      term: "Incidence of tax",
      definition: "Who actually bears the tax burden.",
    },
    {
      term: "Deadweight loss",
      definition: "Loss of total surplus from market distortion.",
    },
  ],
  concepts: [
    {
      id: "olec-u2-intervention",
      title: "Taxes and subsidies",
      skill: "Explain how indirect taxes and subsidies affect markets.",
      lesson: {
        sections: [
          {
            heading: "Indirect tax",
            body: "Tax on goods (VAT, fuel duty). Shifts supply left → higher price, lower quantity. Burden shared between consumers (higher price) and producers (lower revenue).",
          },
          {
            heading: "Subsidy",
            body: "Government payment to producers. Shifts supply right → lower price, higher quantity. Burden on government; benefits consumers and producers.",
          },
          {
            heading: "Incidence",
            body: "Who bears the tax depends on elasticity — more inelastic side bears more burden.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Government imposes VAT on cigarettes. Who bears most of the burden if demand is inelastic?",
          solution:
            "Consumers — inelastic demand means they can't reduce consumption much, so they pay most of the tax.",
        },
      },
      questions: [
        {
          id: "olec-u2-int-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An indirect tax is levied on…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Goods and services" },
              { id: "b", text: "Wealth only" },
              { id: "c", text: "Profits only" },
              { id: "d", text: "Income only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Indirect tax",
                statement: "On goods.",
              },
            ],
            steps: [
              { reasoning: "Goods/services tax.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-int-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does a subsidy affect supply?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Supply shift.",
              },
            ],
            steps: [
              {
                reasoning: "Lowers costs → supply increases → rightward shift.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Subsidy increases supply — curve shifts right.",
          },
        },
        {
          id: "olec-u2-int-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how an indirect tax affects price and quantity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indirect tax",
                statement: "Market effect.",
              },
            ],
            steps: [
              {
                reasoning: "Supply shifts left (higher costs).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Price rises, quantity falls.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Burden shared between consumers and producers.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Tax shifts supply left → higher price, lower quantity.",
          },
        },
        {
          id: "olec-u2-int-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Government intervention review.",
          parts: [
            { label: "a", prompt: "Define indirect tax.", marks: 1 },
            { label: "b", prompt: "Define subsidy.", marks: 1 },
            { label: "c", prompt: "Tax effect on supply?", marks: 1 },
            { label: "d", prompt: "Subsidy effect on supply?", marks: 1 },
            { label: "e", prompt: "Who bears tax burden?", marks: 2 },
            { label: "f", prompt: "Price ceiling vs floor?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Intervention",
                statement: "Taxes, subsidies, controls.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tax on goods/services.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Payment to producers.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Supply shifts left.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Supply shifts right.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Shared; depends on elasticity.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning:
                  "Ceiling=max price→shortage; floor=min price→surplus.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning: "Both stated.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear contrast.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) tax def (b) subsidy def (c) tax→left (d) sub→right (e) shared (f) ceiling/floor",
          },
        },
        {
          id: "olec-u2-int-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an example of an indirect tax?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "VAT on a restaurant meal" },
              { id: "b", text: "Income tax on wages" },
              { id: "c", text: "National insurance contributions" },
              { id: "d", text: "Corporation tax on profits" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Indirect tax",
                statement: "Tax on goods/services.",
              },
            ],
            steps: [
              {
                reasoning: "VAT is levied on the sale of goods and services.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-int-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A subsidy paid to producers will shift the supply curve…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To the left — less supplied at each price" },
              { id: "b", text: "To the right — more supplied at each price" },
              { id: "c", text: "Not at all" },
              { id: "d", text: "Upwards only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Supply increases.",
              },
            ],
            steps: [
              {
                reasoning: "Subsidy lowers costs, increasing supply.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-int-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Who bears most of the burden of an indirect tax depends mainly on…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The relative price elasticity of demand and supply",
              },
              { id: "b", text: "The exchange rate" },
              { id: "c", text: "The number of firms in the market" },
              { id: "d", text: "The size of the government" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tax incidence",
                statement: "Elasticity determines burden.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The less elastic side of the market bears more of the tax.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-int-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "An indirect tax imposed on a good will, ceteris paribus…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lower the price and raise quantity" },
              { id: "b", text: "Have no effect on the market" },
              {
                id: "c",
                text: "Raise the price and reduce the quantity traded",
              },
              { id: "d", text: "Increase supply" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indirect tax",
                statement: "Market effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tax shifts supply left: price rises, quantity falls.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u2-int-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If demand for a good is perfectly inelastic, an indirect tax will be borne…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Entirely by consumers" },
              { id: "b", text: "Equally by both" },
              { id: "c", text: "Entirely by producers" },
              { id: "d", text: "By the government" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tax incidence",
                statement: "Inelastic side bears burden.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Consumers cannot reduce quantity, so they pay the whole tax.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-int-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A good originally sells for $8. An indirect tax of $2 per unit is imposed. If producers continue to receive $8, what price will consumers pay?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indirect tax",
                statement: "Consumer price includes tax.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Consumer price = producer price + tax = 8 + 2 = $10.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "$10",
          },
        },
        {
          id: "olec-u2-int-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A subsidy of $3 per unit lowers the market price from $12 to $10. (a) What price do consumers pay? (b) What does each producer effectively receive per unit?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 10, unit: "$" },
              { label: "b", answer: 13, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Producer receives price plus subsidy.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Consumers pay the new market price of $10.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Producer receives 10 + 3 = $13 per unit.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $10 (b) $13",
          },
        },
        {
          id: "olec-u2-int-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An indirect tax raises the consumer price from $8 to $9.50 and quantity falls from 40 to 30 units. (a) Calculate the tax burden per unit on consumers. (b) Calculate the percentage fall in quantity demanded.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1.5, unit: "$" },
              { label: "b", answer: 25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tax incidence",
                statement: "Burden and quantity response.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Consumer burden = 9.50 - 8 = $1.50 per unit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "(40 - 30)/40 × 100 = 25% fall.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $1.50 (b) 25%",
          },
        },
        {
          id: "olec-u2-int-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A subsidy of $2 per unit causes the market price to fall from $15 to $13.50. (a) Calculate the percentage fall in the consumer price. (b) Calculate what each producer effectively receives per unit.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 10 },
              { label: "b", answer: 15.5, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Price fall and producer receipts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "(15 - 13.5)/15 × 100 = 10% fall.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Producer receives 13.50 + 2 = $15.50 per unit.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 10% (b) $15.50",
          },
        },
        {
          id: "olec-u2-int-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why the burden of an indirect tax is shared between consumers and producers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tax incidence",
                statement: "Shared burden.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Consumers pay a higher price while producers receive less after tax.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The split depends on the relative elasticities of demand and supply.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Both sides share the burden; the less elastic side bears more.",
          },
        },
        {
          id: "olec-u2-int-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the elasticity of demand affects who bears the burden of an indirect tax.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tax incidence and elasticity",
                statement: "Elasticity determines burden.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If demand is inelastic, consumers cannot easily reduce quantity.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "So consumers bear most of the tax through higher prices.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If demand is elastic, consumers switch away and producers bear more.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The less elastic side of the market bears more of the tax.",
          },
        },
        {
          id: "olec-u2-int-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Taxes, subsidies and incidence extended review.",
          parts: [
            {
              label: "a",
              prompt: "Define an indirect tax and give one example.",
              marks: 2,
            },
            { label: "b", prompt: "Define a subsidy.", marks: 1 },
            {
              label: "c",
              prompt:
                "Explain the effect of an indirect tax on price and quantity.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain the effect of a subsidy on price and quantity.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain what determines the incidence of a tax.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Intervention",
                statement: "Taxes, subsidies, incidence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tax on goods/services, e.g. VAT or fuel duty.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Correct example given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Government payment to producers lowering costs.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Supply shifts left; price rises, quantity falls.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct effects stated.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Supply shifts right; price falls, quantity rises.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct effects stated.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "e",
                reasoning: "Relative price elasticities of demand and supply.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Less elastic side bears more burden.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) def+example (b) def (c) tax effects (d) subsidy effects (e) incidence",
          },
        },
      ],
    },
    {
      id: "olec-u2-controls",
      title: "Price Controls",
      skill: "Explain price ceilings, price floors and their consequences.",
      lesson: {
        sections: [
          {
            heading: "Price ceiling",
            body: "Maximum legal price below equilibrium — e.g. rent control. Causes shortage: quantity demanded > supplied. May lead to black markets and reduced quality.",
          },
          {
            heading: "Price floor",
            body: "Minimum legal price above equilibrium — e.g. minimum wage, agricultural price supports. Causes surplus: quantity supplied > demanded.",
          },
          {
            heading: "Consequences",
            body: "Both create inefficiency — shortages or surpluses, misallocation of resources, and may require further government intervention.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Government sets minimum wage above equilibrium. What happens?",
          solution:
            "Labour supply exceeds demand → unemployment (surplus of workers).",
        },
      },
      questions: [
        {
          id: "olec-u2-pc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A price ceiling is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Minimum legal price" },
              { id: "b", text: "Maximum legal price" },
              { id: "c", text: "Equilibrium price" },
              { id: "d", text: "Market price" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price ceiling",
                statement: "Max price.",
              },
            ],
            steps: [
              { reasoning: "Ceiling = maximum.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a price floor cause?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "Price floor", statement: "Surplus." },
            ],
            steps: [
              {
                reasoning: "Minimum price above equilibrium → surplus.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Surplus — supply exceeds demand.",
          },
        },
        {
          id: "olec-u2-pc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why rent control (price ceiling) may cause housing shortages.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rent control",
                statement: "Shortage.",
              },
            ],
            steps: [
              {
                reasoning: "Low rent → high demand for housing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Landlords have less incentive to supply/maintain.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Supply falls → shortage.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Low prices → excess demand + reduced supply → shortage.",
          },
        },
        {
          id: "olec-u2-pc-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Price controls review.",
          parts: [
            { label: "a", prompt: "Define price ceiling.", marks: 1 },
            { label: "b", prompt: "Define price floor.", marks: 1 },
            { label: "c", prompt: "Ceiling effect?", marks: 1 },
            { label: "d", prompt: "Floor effect?", marks: 1 },
            { label: "e", prompt: "Example of each?", marks: 2 },
            {
              label: "f",
              prompt: "Why are controls often problematic?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price controls",
                statement: "Types and effects.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum legal price.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Minimum legal price.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "c", reasoning: "Shortage.", marks: 1, markCode: "AO1" },
              { part: "d", reasoning: "Surplus.", marks: 1, markCode: "AO1" },
              {
                part: "e",
                reasoning: "Ceiling=rent control; floor=minimum wage.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Both examples.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning:
                  "Creates shortages/surpluses, black markets, inefficiency.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Distorts market signals.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear problems.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) ceiling (b) floor (c) shortage (d) surplus (e) rent/min wage (f) distortions",
          },
        },
        {
          id: "olec-u2-pc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an example of a price floor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A maximum price for bread" },
              { id: "b", text: "A minimum wage" },
              { id: "c", text: "A price ceiling on fuel" },
              { id: "d", text: "Rent control" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price floor",
                statement: "Minimum legal price.",
              },
            ],
            steps: [
              {
                reasoning: "Minimum wage sets a floor on the price of labour.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an example of a price ceiling?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Minimum wage" },
              { id: "b", text: "A minimum price for milk" },
              { id: "c", text: "Rent control" },
              { id: "d", text: "Agricultural price supports" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price ceiling",
                statement: "Maximum legal price.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rent control caps the maximum rent landlords may charge.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A price ceiling set below the equilibrium price will cause…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A surplus" },
              { id: "b", text: "No change" },
              { id: "c", text: "Lower demand only" },
              { id: "d", text: "A shortage" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price ceiling",
                statement: "Below equilibrium.",
              },
            ],
            steps: [
              {
                reasoning: "Low price → excess demand → shortage.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A price floor set above the equilibrium price will cause…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Higher demand only" },
              { id: "b", text: "No change" },
              { id: "c", text: "A surplus" },
              { id: "d", text: "A shortage" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price floor",
                statement: "Above equilibrium.",
              },
            ],
            steps: [
              {
                reasoning: "High minimum price → excess supply → surplus.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A binding price ceiling on housing may lead to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perfect allocative efficiency" },
              { id: "b", text: "Lower demand for housing" },
              { id: "c", text: "An immediate increase in housing supply" },
              {
                id: "d",
                text: "A black market where rents are paid illegally",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Black markets",
                statement: "Consequence of ceilings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shortages and excess demand encourage illegal trading at higher prices.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u2-pc-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A price ceiling of $3 is imposed. At that price, quantity demanded is 120 units and quantity supplied is 80 units. Calculate the shortage.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 40, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price ceiling",
                statement: "Shortage = Qd - Qs.",
              },
            ],
            steps: [
              {
                reasoning: "Shortage = 120 - 80 = 40 units.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "40 units",
          },
        },
        {
          id: "olec-u2-pc-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A price floor of $10 is imposed. At that price, quantity supplied is 150 units and quantity demanded is 90 units. (a) Calculate the surplus. (b) How many units will actually be traded?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 60, unit: "units" },
              { label: "b", answer: 90, unit: "units" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price floor",
                statement: "Surplus = Qs - Qd.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Surplus = 150 - 90 = 60 units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Only the 90 units demanded will be traded.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 60 units (b) 90 units",
          },
        },
        {
          id: "olec-u2-pc-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "The minimum wage is set at $12 per hour. At this wage, 500 workers want jobs but only 420 are hired. Calculate the unemployment (surplus of labour).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "workers" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Minimum wage",
                statement: "Labour surplus.",
              },
            ],
            steps: [
              { reasoning: "Surplus = 500 - 420.", marks: 1, markCode: "AO2" },
              {
                reasoning: "Unemployment = 80 workers.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "80 workers",
          },
        },
        {
          id: "olec-u2-pc-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A rent ceiling of $600 per month is imposed. At this rent, 300 people want to rent but only 180 properties are available. Calculate the housing shortage.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 120, unit: "properties" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rent control",
                statement: "Shortage = Qd - Qs.",
              },
            ],
            steps: [
              { reasoning: "Shortage = 300 - 180.", marks: 1, markCode: "AO2" },
              {
                reasoning: "Shortage = 120 properties.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "120 properties",
          },
        },
        {
          id: "olec-u2-pc-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain one consequence of a price floor for farmers when a surplus of a crop develops.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price floor",
                statement: "Surplus consequence.",
              },
            ],
            steps: [
              {
                reasoning: "Surplus means more is produced than consumers buy.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Farmers may need government to buy the excess or waste follows.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Surplus leads to unsold stock and may require government intervention.",
          },
        },
        {
          id: "olec-u2-pc-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a binding price ceiling on rented housing can lead to a black market.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Black market",
                statement: "Ceiling consequence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ceiling creates excess demand — more tenants than properties.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Landlords lose incentive to maintain or supply property.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Illegal deals at higher rents become attractive to both sides.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Shortage + landlord disincentive → illegal renting at market-clearing rents.",
          },
        },
        {
          id: "olec-u2-pc-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Price controls extended review.",
          parts: [
            {
              label: "a",
              prompt: "Define a price ceiling and give one example.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define a price floor and give one example.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain the effect of a binding price ceiling on quantity traded.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Explain the effect of a binding price floor on quantity traded.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Explain two problems caused by price controls.",
              marks: 2,
            },
            {
              label: "f",
              prompt:
                "Suggest one alternative to a price ceiling for helping poor renters.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price controls",
                statement: "Types, effects, problems.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum legal price, e.g. rent control.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Correct example.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Minimum legal price, e.g. minimum wage.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct example.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning:
                  "Shortage — quantity traded falls below equilibrium.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Surplus — quantity traded falls below equilibrium.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning:
                  "Black markets, reduced quality, inefficiency, misallocation.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Two problems named.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning:
                  "E.g. housing benefit or subsidies instead of rent caps.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a)-(f) definitions, effects, problems, alternative",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u2-2-3-notes",
      title: "Government intervention — notes",
      summary: "Taxes, subsidies and price controls.",
      sections: [
        {
          heading: "Taxes/subsidies",
          body: "Tax shifts supply left (P↑,Q↓); subsidy shifts right (P↓,Q↑); incidence depends on elasticity.",
        },
        {
          heading: "Price controls",
          body: "Ceiling→shortage; floor→surplus; distort markets and create inefficiency.",
        },
      ],
    },
  ],
};
