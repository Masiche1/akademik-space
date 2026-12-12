import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "olec-u1-lesson-1-3",
  code: "1-3",
  title: "Economic Systems",
  goal: "I CAN compare free market, planned and mixed economic systems.",
  standards: ["2281 1.3"],
  vocabulary: [
    {
      term: "Free market economy",
      definition: "Economy where decisions are made by individuals and firms.",
    },
    {
      term: "Planned economy",
      definition: "Economy where government controls all production decisions.",
    },
    {
      term: "Mixed economy",
      definition:
        "Economy combining market forces and government intervention.",
    },
    {
      term: "Price mechanism",
      definition: "System where prices coordinate production and consumption.",
    },
    {
      term: "Command economy",
      definition: "Another name for planned economy.",
    },
    {
      term: "Invisible hand",
      definition:
        "Adam Smith's idea that self-interest leads to social benefit.",
    },
  ],
  concepts: [
    {
      id: "olec-u1-systems",
      title: "Types of economic systems",
      skill: "Compare free market, planned and mixed economies.",
      lesson: {
        sections: [
          {
            heading: "Free market",
            body: "Decisions made by consumers and producers through prices. Advantages: efficiency, innovation, choice. Disadvantages: inequality, market failure, no public goods.",
          },
          {
            heading: "Planned economy",
            body: "Government controls what/how to produce and for whom. Advantages: equality, no unemployment, public goods provided. Disadvantages: inefficiency, lack of choice, no incentives.",
          },
          {
            heading: "Mixed economy",
            body: "Most real economies combine both — market forces with government intervention for equity and market failures. Most countries are mixed.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A country has private businesses but also public healthcare and education. What system?",
          solution:
            "Mixed economy — combines market forces with government provision.",
        },
      },
      questions: [
        {
          id: "olec-u1-es-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A free market economy is characterised by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No choice" },
              { id: "b", text: "Government control" },
              { id: "c", text: "No prices" },
              { id: "d", text: "Decisions made by individuals and firms" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Free market",
                statement: "Individual decisions.",
              },
            ],
            steps: [
              {
                reasoning: "Decentralised decisions.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u1-es-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two advantages of a free market economy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free market",
                statement: "Benefits.",
              },
            ],
            steps: [
              {
                reasoning: "Efficiency, innovation, consumer choice.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: efficiency, innovation, choice, competition.",
          },
        },
        {
          id: "olec-u1-es-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why most countries have mixed economies rather than pure systems.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mixed economy",
                statement: "Combination.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pure markets create inequality and market failures.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Pure planning creates inefficiency and lack of choice.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Mixed combines benefits of both.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Mixed economies balance market efficiency with government correction of failures.",
          },
        },
        {
          id: "olec-u1-es-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Economic systems review.",
          parts: [
            { label: "a", prompt: "Define free market.", marks: 1 },
            { label: "b", prompt: "Define planned economy.", marks: 1 },
            { label: "c", prompt: "Define mixed economy.", marks: 1 },
            { label: "d", prompt: "Two advantages of free market?", marks: 2 },
            {
              label: "e",
              prompt: "Two disadvantages of planned economy?",
              marks: 2,
            },
            { label: "f", prompt: "Why are most countries mixed?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Economic systems",
                statement: "Types and evaluation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Individual/firms decide.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Government controls.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Combination of both.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Efficiency, innovation, choice.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "d", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "e",
                reasoning: "Inefficiency, no choice/incentives.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "e", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "f",
                reasoning: "Combines efficiency with equity.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear reason.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) free (b) planned (c) mixed (d) 2 adv (e) 2 dis (f) balanced",
          },
        },
        {
          id: "olec-u1-es-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A planned economy is also known as a…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mixed economy" },
              { id: "b", text: "Free market economy" },
              { id: "c", text: "Market economy" },
              { id: "d", text: "Command economy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Planned economy",
                statement: "Also called a command economy.",
              },
            ],
            steps: [
              { reasoning: "Correct synonym.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u1-es-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a disadvantage of a planned economy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Prices set by market forces" },
              { id: "b", text: "Inefficiency and lack of consumer choice" },
              { id: "c", text: "High inequality of wealth" },
              { id: "d", text: "Too much competition between firms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Planned economy",
                statement: "Drawbacks.",
              },
            ],
            steps: [
              {
                reasoning: "Inefficiency and no choice are key drawbacks.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-es-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The 'invisible hand' is the idea associated with…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Karl Marx" },
              { id: "b", text: "Adam Smith" },
              { id: "c", text: "John Maynard Keynes" },
              { id: "d", text: "Milton Friedman" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Invisible hand",
                statement: "Adam Smith.",
              },
            ],
            steps: [
              {
                reasoning: "Smith's idea of self-interest benefiting society.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-es-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A mixed economy is best described as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An economy with no government at all" },
              {
                id: "b",
                text: "A combination of market forces and government intervention",
              },
              { id: "c", text: "An economy fully controlled by government" },
              { id: "d", text: "An economy based only on exports" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mixed economy",
                statement: "Market + government.",
              },
            ],
            steps: [
              {
                reasoning: "Combines both systems.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-es-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about economic systems is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Planned economies give consumers perfect information",
              },
              {
                id: "b",
                text: "Free markets provide all public goods efficiently",
              },
              { id: "c", text: "Mixed economies have no prices at all" },
              { id: "d", text: "Most real economies are mixed economies" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Economic systems",
                statement: "Real-world systems.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nearly all economies combine market and government roles.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u1-es-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Of the five features listed, how many describe a free market economy? (1) prices set by demand and supply (2) government sets all output (3) private ownership of firms (4) consumers have no choice (5) competition between firms",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free market features",
                statement: "Identify characteristics.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Features 1, 3 and 5 describe a free market — three in total.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "olec-u1-es-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "In one economy, government makes 3 of 8 major economic decisions and markets make the rest. What percentage of decisions are market-based?",
          response: { type: "numeric", parts: [{ label: "a", answer: 62.5 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mixed economy",
                statement: "Share of decisions.",
              },
            ],
            steps: [
              {
                reasoning: "Market decisions = 8 - 3 = 5.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "5/8 × 100 = 62.5%.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "62.5%",
          },
        },
        {
          id: "olec-u1-es-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A mixed economy has 5 economic sectors. Government controls 2 sectors and markets control 3. What percentage of sectors are market-controlled?",
          response: { type: "numeric", parts: [{ label: "a", answer: 60 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mixed economy",
                statement: "Sector shares.",
              },
            ],
            steps: [
              {
                reasoning: "Market sectors = 3 out of 5.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "3/5 × 100 = 60%.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "60%",
          },
        },
        {
          id: "olec-u1-es-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Compare a free market economy and a planned economy in terms of efficiency and equality.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Free market vs planned",
                statement: "Efficiency and equality.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Free market is efficient through competition and incentives.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Free market may create inequality.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Planned economy aims for equality but is inefficient.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Free market = efficient but unequal; planned = equal but inefficient.",
          },
        },
        {
          id: "olec-u1-es-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A government nationalises all major industries but allows small private shops and businesses to operate. Identify the type of economic system and explain your answer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Economic systems",
                statement: "Identify system type.",
              },
            ],
            steps: [
              {
                reasoning: "Nationalisation shows strong government control.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Private shops show market forces also operate.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both elements present = mixed economy.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear justified answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Mixed economy — combines government control of major industries with private enterprise.",
          },
        },
        {
          id: "olec-u1-es-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Economic systems extended review.",
          parts: [
            { label: "a", prompt: "Define a free market economy.", marks: 1 },
            { label: "b", prompt: "Define a planned economy.", marks: 1 },
            { label: "c", prompt: "Define a mixed economy.", marks: 1 },
            {
              label: "d",
              prompt: "Give one advantage of a planned economy.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Give one disadvantage of a free market economy.",
              marks: 1,
            },
            {
              label: "f",
              prompt: "Explain why most countries have mixed economies.",
              marks: 2,
            },
            {
              label: "g",
              prompt:
                "Give one example of government intervention in a mixed economy.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Economic systems",
                statement: "Definitions, evaluation and examples.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Decisions by individuals and firms through prices.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Government controls production decisions.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Combines market forces and government.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning:
                  "Equality, no unemployment or public goods provided.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Inequality, market failure or no public goods.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning: "Pure systems each have major drawbacks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Mixed combines efficiency with equity.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "g",
                reasoning:
                  "Example such as public healthcare, education or regulation.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "g",
                reasoning: "Appropriate example explained.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "(a)-(g) definitions, evaluation and example",
          },
        },
        {
          id: "olec-u1-es-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the view that a pure free market economy would be the most efficient economic system.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Free market efficiency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Free markets allocate resources efficiently via prices.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Competition and incentives drive efficiency.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "But market failures (externalities, public goods, inequality) remain.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Balanced judgement given.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Efficient in theory but fails on equity and market failures — mixed systems preferred.",
          },
        },
      ],
    },
    {
      id: "olec-u1-price",
      title: "The Price Mechanism",
      skill: "Explain how prices coordinate economic activity.",
      lesson: {
        sections: [
          {
            heading: "How prices work",
            body: "Prices signal scarcity and abundance. High prices indicate high demand/low supply — encourage more production. Low prices indicate surplus — discourage production.",
          },
          {
            heading: "Functions",
            body: "- **Rationing**: prices limit demand for scarce goods.\n- **Incentive**: high prices encourage producers to supply more.\n- **Signalling**: prices communicate information about scarcity.",
          },
          {
            heading: "Limitations",
            body: "Prices may not reflect social costs (pollution), may exclude poor consumers, and may not provide public goods.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "The price of housing rises sharply in a city. What does this signal?",
          solution:
            "High demand relative to supply — signals scarcity and encourages more building.",
        },
      },
      questions: [
        {
          id: "olec-u1-pm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The price mechanism functions as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Government control" },
              { id: "b", text: "Random allocation" },
              { id: "c", text: "Rationing, incentive and signalling device" },
              { id: "d", text: "Only a tax" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price mechanism",
                statement: "Three functions.",
              },
            ],
            steps: [
              {
                reasoning: "Rationing/incentive/signalling.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two functions of the price mechanism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price functions",
                statement: "Roles.",
              },
            ],
            steps: [
              {
                reasoning: "Rationing, incentive, signalling — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "Any two: rationing, incentive, signalling.",
          },
        },
        {
          id: "olec-u1-pm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain one limitation of relying on prices to allocate resources.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price limitations",
                statement: "Market failure.",
              },
            ],
            steps: [
              {
                reasoning: "Prices may exclude poor consumers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "May not reflect social costs (pollution).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "May not provide public goods.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Prices don't account for equity or externalities — market failure.",
          },
        },
        {
          id: "olec-u1-pm-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Price mechanism review.",
          parts: [
            { label: "a", prompt: "Define price mechanism.", marks: 1 },
            { label: "b", prompt: "Name three functions.", marks: 2 },
            { label: "c", prompt: "How does price signal scarcity?", marks: 2 },
            { label: "d", prompt: "Two limitations?", marks: 2 },
            {
              label: "e",
              prompt: "Why is price mechanism called 'invisible hand'?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price mechanism",
                statement: "Functions and limits.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Prices coordinate economic activity.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Rationing, incentive, signalling.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "All three.", marks: 1, markCode: "AO2" },
              {
                part: "c",
                reasoning: "High price = scarce; low = abundant.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Clear signal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Equity/externalities/public goods.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "d", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "e",
                reasoning:
                  "Self-interest leads to social benefit without central direction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) def (b) 3 functions (c) signal (d) 2 limits (e) invisible hand",
          },
        },
        {
          id: "olec-u1-pm-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The rationing function of the price mechanism means that…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Prices set wages directly" },
              { id: "b", text: "Prices limit demand for scarce goods" },
              { id: "c", text: "Prices guarantee profits" },
              { id: "d", text: "Prices eliminate all shortages" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rationing",
                statement: "Prices limit demand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "High prices ration scarce goods to those who can pay.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The incentive function of prices means that…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Consumers must buy regardless of price" },
              {
                id: "b",
                text: "High prices encourage producers to supply more",
              },
              { id: "c", text: "Prices remove the need for profits" },
              { id: "d", text: "Low prices increase demand" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Incentive function",
                statement: "Encourages supply.",
              },
            ],
            steps: [
              {
                reasoning: "Profit motive rewards higher prices.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Prices that fail to reflect the full social costs of production illustrate…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Market failure through externalities" },
              { id: "b", text: "Perfect allocative efficiency" },
              { id: "c", text: "Government surplus" },
              { id: "d", text: "The signalling function working well" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Externalities",
                statement: "Prices may exclude social costs.",
              },
            ],
            steps: [
              {
                reasoning: "Pollution costs are not included in market prices.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is NOT a recognised function of the price mechanism?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Signalling information about scarcity" },
              { id: "b", text: "Setting wages for all workers directly" },
              { id: "c", text: "Providing incentives to producers" },
              { id: "d", text: "Rationing scarce goods" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price mechanism",
                statement: "Three functions only.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The three functions are rationing, incentive and signalling — not wage-setting.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The price of a good rises sharply after a natural disaster destroys supply. This price rise is best described as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A government subsidy" },
              { id: "b", text: "A decrease in demand" },
              { id: "c", text: "A failure of the price mechanism" },
              { id: "d", text: "A signal of increased scarcity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Signalling",
                statement: "Price communicates scarcity.",
              },
            ],
            steps: [
              {
                reasoning: "Higher price signals that the good is now scarcer.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u1-pm-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The price of a good rises from $4 to $5. Calculate the percentage increase in price.",
          response: { type: "numeric", parts: [{ label: "a", answer: 25 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "(New - old)/old × 100.",
              },
            ],
            steps: [
              {
                reasoning: "(5 - 4)/4 × 100 = 25%.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "25%",
          },
        },
        {
          id: "olec-u1-pm-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "The price of a good falls from $10 to $8. Calculate the percentage decrease in price.",
          response: { type: "numeric", parts: [{ label: "a", answer: 20 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "(Old - new)/old × 100.",
              },
            ],
            steps: [
              { reasoning: "Change = 10 - 8 = $2.", marks: 1, markCode: "AO2" },
              {
                reasoning: "2/10 × 100 = 20% decrease.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "20%",
          },
        },
        {
          id: "olec-u1-pm-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "The equilibrium price of housing is $12 per week. A government price ceiling is set at $9. By how many dollars is the ceiling below the equilibrium price?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price ceiling",
                statement: "Compare with equilibrium.",
              },
            ],
            steps: [
              { reasoning: "Difference = 12 - 9.", marks: 1, markCode: "AO2" },
              { reasoning: "Difference = $3.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "$3",
          },
        },
        {
          id: "olec-u1-pm-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how prices act as an incentive for producers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Incentive function",
                statement: "High prices reward supply.",
              },
            ],
            steps: [
              {
                reasoning: "Higher prices mean higher potential profit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Producers are encouraged to supply more of the good.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "High prices raise profits, encouraging firms to increase output.",
          },
        },
        {
          id: "olec-u1-pm-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how prices signal information to consumers and producers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Signalling function",
                statement: "Prices convey scarcity information.",
              },
            ],
            steps: [
              {
                reasoning: "High prices tell consumers a good is scarce.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Low prices signal abundance or surplus.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Producers use signals to decide what to produce.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Prices communicate scarcity or abundance, guiding decisions.",
          },
        },
        {
          id: "olec-u1-pm-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Price mechanism extended review.",
          parts: [
            { label: "a", prompt: "Define the price mechanism.", marks: 1 },
            {
              label: "b",
              prompt: "Name the three functions of prices.",
              marks: 2,
            },
            { label: "c", prompt: "Explain how rationing works.", marks: 2 },
            {
              label: "d",
              prompt: "Explain how prices provide incentives.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Explain the signalling function.",
              marks: 1,
            },
            {
              label: "f",
              prompt: "Give two limitations of the price mechanism.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price mechanism",
                statement: "Functions and limitations.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "System using prices to coordinate economic activity.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Rationing, incentive and signalling.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "All three named.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Prices limit demand for scarce goods.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "High prices raise profits and encourage supply.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning:
                  "Prices communicate information about scarcity/abundance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning:
                  "May exclude poor consumers; may ignore externalities; may not provide public goods.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning: "Two limitations named.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "(a) def (b) 3 functions (c) rationing (d) incentive (e) signal (f) 2 limits",
          },
        },
        {
          id: "olec-u1-pm-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the claim that the price mechanism allocates resources efficiently.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Price mechanism efficiency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Prices coordinate supply and demand without central direction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Incentives reward efficient producers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "But externalities, public goods and inequality cause market failure.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Balanced judgement given.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Efficient in many cases but fails where externalities, public goods and equity matter.",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u1-1-3-notes",
      title: "Economic systems — notes",
      summary: "Free market, planned, mixed economies and price mechanism.",
      sections: [
        {
          heading: "Systems",
          body: "Free market = individual decisions; planned = government; mixed = combination (most common).",
        },
        {
          heading: "Price mechanism",
          body: "Prices ration, incentivise and signal — but may fail on equity and externalities.",
        },
      ],
    },
  ],
};
