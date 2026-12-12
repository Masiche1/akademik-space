import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "olec-u2-lesson-2-1",
  code: "2-1",
  title: "Demand",
  goal: "I CAN explain the law of demand and factors affecting demand.",
  standards: ["2281 2.1"],
  vocabulary: [
    {
      term: "Demand",
      definition: "Willingness and ability to buy a good at a price.",
    },
    {
      term: "Law of demand",
      definition: "As price rises, quantity demanded falls.",
    },
    {
      term: "Demand curve",
      definition:
        "Graph showing relationship between price and quantity demanded.",
    },
    {
      term: "Movement along demand curve",
      definition: "Change in quantity demanded due to price change.",
    },
    {
      term: "Shift of demand curve",
      definition: "Change in demand due to non-price factors.",
    },
    {
      term: "Substitute goods",
      definition: "Goods that can replace each other.",
    },
    { term: "Complementary goods", definition: "Goods used together." },
  ],
  concepts: [
    {
      id: "olec-u2-demand",
      title: "Demand and the law of demand",
      skill: "Explain the law of demand and factors shifting demand.",
      lesson: {
        sections: [
          {
            heading: "Law of demand",
            body: "As price rises, quantity demanded falls (ceteris paribus). The demand curve slopes downward.",
          },
          {
            heading: "Factors shifting demand",
            body: "- **Income**: normal goods ↑ with income; inferior goods ↓.\n- **Prices of related goods**: substitutes (competitor price ↑ → demand ↑) and complements (complement price ↑ → demand ↓).\n- **Tastes/preferences**: fashion, advertising.\n- **Expectations**: expected price rises → buy now.\n- **Population**: more people = more demand.",
          },
          {
            heading: "Movement vs shift",
            body: "Price change = movement along curve. Non-price factor = shift of entire curve.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "The price of tea increases. How does this affect coffee demand?",
          solution:
            "Tea and coffee are substitutes — higher tea price makes coffee relatively cheaper, increasing coffee demand (shift right).",
        },
      },
      questions: [
        {
          id: "olec-u2-dm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The law of demand states…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Price up → quantity demanded up" },
              { id: "b", text: "Price up → quantity demanded down" },
              { id: "c", text: "Demand always increases" },
              { id: "d", text: "Supply determines demand" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Law of demand",
                statement: "Inverse relationship.",
              },
            ],
            steps: [{ reasoning: "Correct law.", marks: 1, markCode: "AO1" }],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two factors that shift the demand curve.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Demand shifters",
                statement: "Non-price factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Income, prices of related goods, tastes, expectations, population — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: income, related goods prices, tastes, expectations, population.",
          },
        },
        {
          id: "olec-u2-dm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a movement along and a shift of the demand curve.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Movement vs shift",
                statement: "Price vs non-price.",
              },
            ],
            steps: [
              {
                reasoning: "Movement = price change only.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Shift = non-price factor changes demand at all prices.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear distinction.", marks: 1, markCode: "AO2" },
              { reasoning: "Correct explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Movement = price change; shift = non-price factor.",
          },
        },
        {
          id: "olec-u2-dm-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Demand review.",
          parts: [
            { label: "a", prompt: "Law of demand?", marks: 1 },
            { label: "b", prompt: "Demand curve shape?", marks: 1 },
            { label: "c", prompt: "Name three demand shifters.", marks: 2 },
            { label: "d", prompt: "Movement vs shift?", marks: 2 },
            { label: "e", prompt: "Substitutes vs complements?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Demand",
                statement: "Law, curve, shifters.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Price↑ → Qd↓.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Downward sloping.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Three shifters.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct list.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Movement=price; shift=non-price.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "e",
                reasoning:
                  "Substitutes: competitor price↑→demand↑; complements: price↑→demand↓.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Both explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) law (b) downward (c) 3 shifters (d) movement/shift (e) sub vs comp",
          },
        },
        {
          id: "olec-u2-dm-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A movement along the demand curve is caused by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A change in income" },
              { id: "b", text: "A change in the good's own price" },
              { id: "c", text: "A change in tastes" },
              { id: "d", text: "A change in population" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Movement along demand",
                statement: "Caused by own price change.",
              },
            ],
            steps: [
              {
                reasoning: "Only the good's own price causes movement along.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The demand curve slopes…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vertical" },
              { id: "b", text: "Downward from left to right" },
              { id: "c", text: "Upward from left to right" },
              { id: "d", text: "Horizontal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Demand curve",
                statement: "Negative relationship.",
              },
            ],
            steps: [
              {
                reasoning: "Law of demand gives a downward slope.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "If income rises and a good is a normal good, demand for that good will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increase — curve shifts right" },
              { id: "b", text: "Stay the same" },
              { id: "c", text: "Decrease — curve shifts left" },
              { id: "d", text: "Move along the curve only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Normal goods",
                statement: "Income and demand move together.",
              },
            ],
            steps: [
              {
                reasoning: "Higher income raises demand for normal goods.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the price of a substitute good rises, demand for this good will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Not change at all" },
              { id: "b", text: "Move down along the curve" },
              { id: "c", text: "Decrease — curve shifts left" },
              { id: "d", text: "Increase — curve shifts right" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitutes",
                statement: "Competitor price effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The substitute becomes relatively cheaper, so demand shifts to this good.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Consumers expect the price of a good to rise sharply next month. Current demand for the good will most likely…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shift the supply curve instead" },
              { id: "b", text: "Stay unchanged" },
              { id: "c", text: "Decrease because prices are expected to fall" },
              { id: "d", text: "Increase as buyers purchase before the rise" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expectations",
                statement: "Expected price changes affect current demand.",
              },
            ],
            steps: [
              {
                reasoning: "Buyers act now to avoid the higher future price.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u2-dm-q10",
          difficulty: "foundation",
          totalMarks: 1,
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
              {
                reasoning: "(10 - 8)/10 × 100 = 20%.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "20%",
          },
        },
        {
          id: "olec-u2-dm-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "When the price of a good falls from $5 to $4, quantity demanded rises from 200 to 260 units. (a) Calculate the percentage fall in price. (b) Calculate the percentage rise in quantity demanded.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20 },
              { label: "b", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "Price and quantity changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "(5 - 4)/5 × 100 = 20% fall.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "(260 - 200)/200 × 100 = 30% rise.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 20% (b) 30%",
          },
        },
        {
          id: "olec-u2-dm-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "At a price of $6, quantity demanded is 120 units. At a price of $9, quantity demanded is 90 units. Calculate the percentage fall in quantity demanded.",
          response: { type: "numeric", parts: [{ label: "a", answer: 25 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "(Old - new)/old × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Change in Qd = 120 - 90 = 30 units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "30/120 × 100 = 25% fall.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "25%",
          },
        },
        {
          id: "olec-u2-dm-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain two factors that could shift the demand curve for electric cars to the right.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Demand shifters",
                statement: "Rightward shift factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: rising income, lower price of complements, favourable tastes, government subsidies, rising expectations, population growth.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both factors correctly identified.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Any two valid demand-increasing factors.",
          },
        },
        {
          id: "olec-u2-dm-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between a normal good and an inferior good, and how each responds when income rises.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Normal vs inferior goods",
                statement: "Income effect.",
              },
            ],
            steps: [
              {
                reasoning: "Normal good: demand rises when income rises.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Inferior good: demand falls when income rises.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both explained clearly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Normal goods rise with income; inferior goods fall.",
          },
        },
        {
          id: "olec-u2-dm-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Demand extended review.",
          parts: [
            { label: "a", prompt: "Define demand.", marks: 1 },
            { label: "b", prompt: "State the law of demand.", marks: 1 },
            {
              label: "c",
              prompt: "Why does the demand curve slope downward?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Distinguish a movement along from a shift of the demand curve.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Explain how a rise in the price of a complement affects demand.",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Give two factors that shift demand left.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Demand",
                statement: "Law, curve, shifters.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Willingness and ability to buy at a price.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Price up → quantity demanded down.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning:
                  "Substitution and income effects make demand fall as price rises.",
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
                reasoning:
                  "Movement = own price change; shift = non-price factor.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning:
                  "Complement price up → demand for this good falls (shift left).",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Correct direction explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning:
                  "Any two valid left-shifting factors, e.g. falling income for a normal good or expected future price fall.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "(a) def (b) law (c) slope reason (d) movement/shift (e) complement (f) 2 left-shifters",
          },
        },
        {
          id: "olec-u2-dm-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the impact of a successful advertising campaign on the demand curve for a product.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tastes and preferences",
                statement: "Advertising effect.",
              },
            ],
            steps: [
              {
                reasoning: "Advertising can shift tastes towards the product.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Demand curve shifts right — more demanded at each price.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Effect may be temporary or depend on product type.",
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
              "Advertising shifts demand right but effect may vary by product and time.",
          },
        },
      ],
    },
    {
      id: "olec-u2-supply",
      title: "Supply",
      skill: "Explain the law of supply and factors affecting supply.",
      lesson: {
        sections: [
          {
            heading: "Law of supply",
            body: "As price rises, quantity supplied rises (ceteris paribus). The supply curve slopes upward.",
          },
          {
            heading: "Factors shifting supply",
            body: "- **Input costs**: raw materials, wages.\n- **Technology**: improves efficiency, lowers costs.\n- **Number of producers**: more firms = more supply.\n- **Taxes/subsidies**: taxes reduce supply; subsidies increase it.\n- **Expectations**: expected price changes affect current supply.",
          },
          {
            heading: "Movement vs shift",
            body: "Same as demand — price change = movement; non-price factor = shift.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "The cost of steel increases. How does this affect car supply?",
          solution:
            "Higher input cost reduces supply — supply curve shifts left (less supplied at each price).",
        },
      },
      questions: [
        {
          id: "olec-u2-sp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The law of supply states…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Price up → quantity supplied down" },
              { id: "b", text: "Price up → quantity supplied up" },
              { id: "c", text: "Supply always decreases" },
              { id: "d", text: "Demand determines supply" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Law of supply",
                statement: "Direct relationship.",
              },
            ],
            steps: [{ reasoning: "Correct law.", marks: 1, markCode: "AO1" }],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two factors that shift the supply curve.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Supply shifters",
                statement: "Non-price factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Input costs, technology, number of firms, taxes/subsidies, expectations — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: input costs, technology, number of firms, taxes, expectations.",
          },
        },
        {
          id: "olec-u2-sp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a subsidy affects supply.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Supply incentive.",
              },
            ],
            steps: [
              {
                reasoning: "Subsidy lowers production costs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Producers supply more at each price.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Supply curve shifts right.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Subsidy lowers costs → more supply → rightward shift.",
          },
        },
        {
          id: "olec-u2-sp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Supply review.",
          parts: [
            { label: "a", prompt: "Law of supply?", marks: 1 },
            { label: "b", prompt: "Supply curve shape?", marks: 1 },
            { label: "c", prompt: "Name three supply shifters.", marks: 2 },
            {
              label: "d",
              prompt: "How does technology affect supply?",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Tax vs subsidy effect on supply?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supply",
                statement: "Law, curve, shifters.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Price↑ → Qs↑.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Upward sloping.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Three shifters.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct list.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Improves efficiency → more supply.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Clear effect.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "e",
                reasoning: "Tax reduces supply; subsidy increases.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Both stated.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear contrast.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) law (b) upward (c) 3 shifters (d) tech→supply (e) tax↓subsidy↑",
          },
        },
        {
          id: "olec-u2-sp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A movement along the supply curve is caused by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A change in input costs" },
              { id: "b", text: "A change in the number of firms" },
              { id: "c", text: "A change in the good's own price" },
              { id: "d", text: "A change in technology" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Movement along supply",
                statement: "Caused by own price change.",
              },
            ],
            steps: [
              {
                reasoning: "Only the good's own price causes movement along.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The supply curve slopes…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Horizontal" },
              { id: "b", text: "Vertical" },
              { id: "c", text: "Downward from left to right" },
              { id: "d", text: "Upward from left to right" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supply curve",
                statement: "Positive relationship.",
              },
            ],
            steps: [
              {
                reasoning: "Law of supply gives an upward slope.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the cost of raw materials rises, the supply curve will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shift left — less supplied at each price" },
              { id: "b", text: "Shift right — more supplied at each price" },
              { id: "c", text: "Become vertical" },
              { id: "d", text: "Not change at all" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Input costs",
                statement: "Costs reduce supply.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Higher costs make production less profitable, reducing supply.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "If a firm introduces improved technology, the supply curve will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Not change" },
              { id: "b", text: "Shift right — more supplied at each price" },
              { id: "c", text: "Move along only" },
              { id: "d", text: "Shift left — less supplied at each price" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Technology",
                statement: "Efficiency increases supply.",
              },
            ],
            steps: [
              {
                reasoning: "Better technology lowers costs and raises output.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Farmers expect the price of wheat to rise sharply next season. Current supply of wheat will most likely…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shift the demand curve" },
              { id: "b", text: "Decrease as producers hold back stocks" },
              { id: "c", text: "Stay the same" },
              { id: "d", text: "Increase immediately" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expectations",
                statement: "Expected prices affect current supply.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Producers may withhold supply to sell later at higher prices.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u2-sp-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The price of a good rises from $8 to $10. Calculate the percentage increase in price.",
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
                reasoning: "(10 - 8)/8 × 100 = 25%.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "25%",
          },
        },
        {
          id: "olec-u2-sp-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "The supply of a good falls from 300 to 240 units after a cost increase. (a) Calculate the absolute fall in supply. (b) Calculate the percentage fall.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 60, unit: "units" },
              { label: "b", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "Supply change calculation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fall = 300 - 240 = 60 units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "60/300 × 100 = 20% fall.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 60 units (b) 20%",
          },
        },
        {
          id: "olec-u2-sp-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "When the price rises from $5 to $6, quantity supplied rises from 100 to 150 units. (a) Calculate the percentage rise in price. (b) Calculate the percentage rise in quantity supplied.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20 },
              { label: "b", answer: 50 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement: "Price and quantity changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "(6 - 5)/5 × 100 = 20% rise.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "(150 - 100)/100 × 100 = 50% rise.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 20% (b) 50%",
          },
        },
        {
          id: "olec-u2-sp-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain two factors that could shift the supply curve for wheat to the left.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Supply shifters",
                statement: "Leftward shift factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: rising input costs, new taxes, bad weather, fewer firms, expected future price rise.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both factors correctly identified.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Any two valid supply-decreasing factors.",
          },
        },
        {
          id: "olec-u2-sp-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why the supply of fresh vegetables may be price inelastic in the short run.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Supply elasticity",
                statement: "Short-run constraints.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Output is limited by fixed factors like land and existing crops.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It takes time to plant and grow more produce.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "So quantity supplied responds weakly to price changes in the short run.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fixed factors and time lags make short-run supply inelastic.",
          },
        },
        {
          id: "olec-u2-sp-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Supply extended review.",
          parts: [
            { label: "a", prompt: "Define supply.", marks: 1 },
            { label: "b", prompt: "State the law of supply.", marks: 1 },
            {
              label: "c",
              prompt: "Why does the supply curve slope upward?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Distinguish a movement along from a shift of the supply curve.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain the effect of a subsidy on supply.",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Give two factors that shift supply right.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supply",
                statement: "Law, curve, shifters.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Willingness and ability to supply at a price.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Price up → quantity supplied up.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning:
                  "Higher prices raise potential profit, encouraging output.",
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
                reasoning:
                  "Movement = own price change; shift = non-price factor.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning:
                  "Subsidy lowers costs → supply increases → rightward shift.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Correct explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning:
                  "Any two: lower input costs, better technology, more firms, subsidies.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "(a) def (b) law (c) slope reason (d) movement/shift (e) subsidy (f) 2 right-shifters",
          },
        },
        {
          id: "olec-u2-sp-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the effect of a government subsidy on the supply curve and market price.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Subsidy",
                statement: "Evaluation of effect.",
              },
            ],
            steps: [
              {
                reasoning: "Subsidy lowers production costs for firms.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Supply curve shifts right; market price falls and quantity rises.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Cost to government and possible overproduction are drawbacks.",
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
              "Subsidies increase supply and lower prices but cost the government money.",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u2-2-1-notes",
      title: "Demand and supply — notes",
      summary: "Laws of demand and supply, curve shifts.",
      sections: [
        {
          heading: "Demand",
          body: "Price↑ → Qd↓ (downward curve). Shifters: income, related goods, tastes, expectations, population.",
        },
        {
          heading: "Supply",
          body: "Price↑ → Qs↑ (upward curve). Shifters: input costs, technology, number of firms, taxes/subsidies.",
        },
      ],
    },
  ],
};
