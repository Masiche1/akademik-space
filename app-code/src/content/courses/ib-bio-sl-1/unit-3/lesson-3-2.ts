import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  foodChainFigure,
  populationCurveFigure,
  processFigure,
  pyramidFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "biosl-u3-lesson-3-2",
  code: "3-2",
  title: "Ecosystems and Nutrient Cycles",
  goal: "I CAN describe trophic levels and energy flow through ecosystems, explain the 10% rule, and outline the carbon and nitrogen cycles.",
  standards: ["Paper 1", "Paper 2", "Topic C.2"],
  vocabulary: [
    {
      term: "Ecosystem",
      definition:
        "A community of organisms interacting with each other and with their physical environment.",
    },
    {
      term: "Producer",
      definition:
        "An organism that makes its own food by photosynthesis or chemosynthesis, forming the base of the food chain.",
    },
    {
      term: "Consumer",
      definition:
        "An organism that obtains energy by eating other organisms; primary, secondary and tertiary consumers occupy different trophic levels.",
    },
    {
      term: "Decomposer",
      definition:
        "An organism such as a bacterium or fungus that breaks down dead organic matter, recycling nutrients.",
    },
    {
      term: "Trophic level",
      definition:
        "A position in a food chain or web; producers are level 1, primary consumers level 2, and so on.",
    },
    {
      term: "Nutrient cycle",
      definition:
        "The movement of elements such as carbon or nitrogen through living and non-living parts of an ecosystem.",
    },
  ],
  concepts: [
    {
      id: "biosl-u3-ecosystem",
      title: "Ecosystems and energy flow",
      skill:
        "Describe trophic levels, food chains and webs, and apply the 10% rule for energy transfer.",
      lesson: {
        sections: [
          {
            heading: "Trophic levels and food chains",
            figure: foodChainFigure({
              chain: ["Grass", "Grasshopper", "Frog", "Snake"],
              caption:
                "A food chain: grass → grasshopper → frog → snake, with roughly 10% of energy passed at each step.",
            }),
            body: "In an ecosystem, **producers** (plants and algae) convert light energy into chemical energy by photosynthesis. **Primary consumers** (herbivores) eat producers; **secondary consumers** (carnivores) eat primary consumers; **decomposers** break down dead material at every level. A **food chain** shows a single feeding pathway, e.g. grass → grasshopper → frog → snake. A **food web** shows the many interlinked chains in a real ecosystem.",
          },
          {
            heading: "Energy transfer and the 10% rule",
            figure: pyramidFigure({
              caption:
                "Pyramid of energy: only about 10% of the energy at one trophic level reaches the next.",
            }),
            body: "Only about **10% of the energy** available at one trophic level is transferred to the next. The rest is lost as heat, used in respiration, or passed out as waste. This is why food chains are usually short (3–5 levels) and why there are far fewer top predators than herbivores. Biomass and energy decrease up the food chain, forming **pyramids of biomass** and **pyramids of energy**.",
          },
          {
            heading: "Pyramids of numbers",
            figure: acctTable(
              ["Pyramid type", "Shape", "Can it invert?"],
              [
                ["Numbers", "Usually decreases upwards", "Yes — e.g. one tree, many insects"],
                ["Biomass", "Always decreases upwards", "No"],
                ["Energy", "Always decreases upwards", "No"],
              ],
              {
                title: "The three ecological pyramids",
                caption:
                  "Numbers can be inverted; biomass and energy pyramids always taper upwards.",
              },
            ),
            body: "A **pyramid of numbers** shows the number of organisms at each trophic level. It usually decreases upwards but can be inverted — for example, one tree supports many insects, so there may be more primary consumers than producers. Pyramids of biomass and energy, however, always decrease upwards.",
          },
        ],
        keyFormulas: [
          {
            name: "10% rule",
            statement:
              "Only ~10% of energy is transferred between trophic levels",
          },
          {
            name: "Energy pyramid",
            statement:
              "Energy and biomass decrease at each higher trophic level",
          },
          {
            name: "Trophic level",
            statement:
              "Producer → primary consumer → secondary consumer → tertiary consumer",
          },
        ],
        workedExample: {
          problem:
            "A grass field receives $10000$ kJ of solar energy. Calculate the energy available to tertiary consumers, assuming 10% transfer at each level.",
          figure: acctTable(
            ["Trophic level", "Energy / kJ"],
            [
              ["Producer (grass)", "10000"],
              ["Primary consumer", "1000"],
              ["Secondary consumer", "100"],
              ["Tertiary consumer", "10"],
            ],
            {
              strongRows: [3],
              caption:
                "Each level keeps only 10% of the energy from the level below.",
            },
          ),
          solution:
            "Grass (producer) → herbivore → carnivore → tertiary consumer is 3 transfers. $10000 \\times 0.1^3 = 10000 \\times 0.001 = 10$ kJ.",
        },
      },
      questions: [
        {
          id: "biosl-u3-ecosystem-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is a producer in an ecosystem?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "An organism that makes its own food by photosynthesis",
              },
              { id: "b", text: "An organism that eats other organisms" },
              { id: "c", text: "An organism that breaks down dead matter" },
              { id: "d", text: "An organism that only consumes plants" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Producer",
                statement:
                  "Producers such as plants and algae make their own food by photosynthesis and form the base of food chains.",
              },
            ],
            steps: [
              {
                reasoning: "Producers are autotrophs that photosynthesise.",
                working: "\\text{photosynthesis}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Consumers eat others; decomposers break down dead matter.",
                working: "\\text{not consumer/decomposer}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** An organism that makes its own food by photosynthesis",
            commonErrors: ["Confusing producers with primary consumers."],
          },
        },
        {
          id: "biosl-u3-ecosystem-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "If $5000$ kJ of energy is available to primary consumers, approximately how much energy is available to secondary consumers?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$500$ kJ" },
              { id: "b", text: "$50$ kJ" },
              { id: "c", text: "$5000$ kJ" },
              { id: "d", text: "$4500$ kJ" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "10% rule",
                statement:
                  "Only about 10% of the energy at one trophic level is transferred to the next.",
              },
            ],
            steps: [
              {
                reasoning: "10% of $5000$ kJ is $500$ kJ.",
                working: "0.1 \\times 5000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The rest is lost as heat, used in respiration or passed as waste.",
                working: "\\text{energy loss}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $500$ kJ",
            commonErrors: [
              "Using 90% transfer or forgetting that only ~10% passes on.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why are food chains usually only 3 to 5 trophic levels long?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because decomposers stop working at higher levels",
              },
              {
                id: "b",
                text: "Because top predators eat everything below them",
              },
              {
                id: "c",
                text: "Because there are not enough species to support more levels",
              },
              {
                id: "d",
                text: "Because only about 10% of energy is transferred at each level, so energy runs out after a few steps",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfer",
                statement:
                  "About 90% of energy is lost at each trophic level, leaving too little to support many higher levels.",
              },
            ],
            steps: [
              {
                reasoning: "Only ~10% of energy transfers between levels.",
                working: "10\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "After 3–5 levels the remaining energy is too little to sustain a viable population.",
                working: "\\text{insufficient energy}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This limits the number of trophic levels.",
                working: "\\text{3–5 levels}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Energy loss limits the chain to a few levels",
            commonErrors: [
              "Saying there are 'not enough species' — the limit is energy, not species number.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A pond ecosystem has the following feeding relationships: algae are eaten by water fleas; water fleas are eaten by small fish; small fish are eaten by herons; dead organisms at all levels are broken down by bacteria and fungi.",
          parts: [
            {
              label: "a",
              prompt: "Construct a food chain for this pond ecosystem.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify the trophic level of the water flea and the heron.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "If the algae contain $20000$ kJ of energy, calculate the energy available to herons.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain the role of decomposers in this ecosystem.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy flow",
                statement:
                  "Energy flows producer → consumer → top consumer; ~10% transfers each step; decomposers recycle nutrients.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Algae → water flea → small fish → heron.",
                working:
                  "\\text{algae}\\to\\text{flea}\\to\\text{fish}\\to\\text{heron}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct order with arrows showing energy flow.",
                working: "\\text{correct chain}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Water flea = primary consumer (level 2); heron = tertiary consumer (level 4).",
                working: "\\text{level 2 and level 4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both levels correctly identified.",
                working: "\\text{correct levels}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Three transfers: algae→flea→fish→heron.",
                working: "20000 \\times 0.1^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Calculate: $20000 \\times 0.001 = 20$ kJ.",
                working: "20 \\text{ kJ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Decomposers break down dead organic matter.",
                working: "\\text{break down}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "They release nutrients back into the ecosystem for reuse by producers.",
                working: "\\text{recycle nutrients}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) algae → water flea → small fish → heron (b) flea level 2, heron level 4 (c) 20 kJ (d) decomposers break down dead matter and recycle nutrients",
            commonErrors: [
              "In (b), counting trophic levels starting at 0 instead of 1.",
              "In (c), using 10% once instead of three times.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-ecosystem-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the food chain grass → grasshopper → frog → snake, which organism is the primary consumer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The snake" },
              { id: "b", text: "The grasshopper" },
              { id: "c", text: "The grass" },
              { id: "d", text: "The frog" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Primary consumer",
                statement:
                  "Primary consumers are herbivores that eat producers (level 2).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Grass is the producer; the grasshopper eats the producer.",
                working: "\\text{herbivore}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Frog and snake are secondary and tertiary consumers.",
                working: "\\text{higher levels}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The grasshopper",
            commonErrors: [
              "Picking the producer — producers are not consumers.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is a food web?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A diagram showing the many interlinked food chains in an ecosystem",
              },
              {
                id: "b",
                text: "A chart showing energy loss between trophic levels",
              },
              {
                id: "c",
                text: "A single linear feeding pathway from producer to top predator",
              },
              {
                id: "d",
                text: "A pyramid showing the number of organisms at each trophic level",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Food web",
                statement:
                  "A food web shows all the interconnected feeding relationships in an ecosystem.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A food web consists of many food chains linked together.",
                working: "\\text{interlinked chains}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "A single linear pathway is a food chain; pyramids show numbers or biomass.",
                working: "\\text{not a chain or pyramid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Many interlinked food chains",
            commonErrors: [
              "Confusing a food web with a food chain or pyramid.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q7",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 2,
          stem: "What is the role of decomposers in an ecosystem?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They break down dead organic matter at every trophic level and recycle nutrients",
              },
              {
                id: "b",
                text: "They are always the top predators in food chains",
              },
              {
                id: "c",
                text: "They produce most of the ecosystem's food through photosynthesis",
              },
              {
                id: "d",
                text: "They convert light energy into chemical energy",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Decomposer",
                statement:
                  "Decomposers break down dead organic matter and recycle nutrients back into the ecosystem.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Decomposers feed on dead matter from all trophic levels.",
                working: "\\text{dead matter}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Photosynthesis is done by producers; decomposers are not top predators.",
                working: "\\text{not producers}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Break down dead matter and recycle nutrients",
            commonErrors: [
              "Thinking decomposers are a trophic level at the top of the chain — they operate at every level.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A forest ecosystem contains $1$ large oak tree, $500$ insects living on it, $50$ birds feeding on the insects, and $5$ foxes preying on the birds. Which statement about a pyramid of numbers for this ecosystem is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It always decreases upwards: producers are always most numerous",
              },
              { id: "b", text: "It shows $500$ producers at the bottom level" },
              {
                id: "c",
                text: "It is inverted at the base because there are more insects than trees",
              },
              { id: "d", text: "It is identical to a pyramid of biomass" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pyramid of numbers",
                statement:
                  "Pyramids of numbers usually decrease upwards but can be inverted, e.g. one tree supports many insects.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There is $1$ producer but $500$ primary consumers — the base is inverted.",
                working: "1 \\to 500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pyramids of biomass and energy always decrease upwards; numbers may not.",
                working: "\\text{numbers can invert}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The producers number $1$, not $500$.",
                working: "\\text{1 producer}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Inverted at the base — more insects than trees",
            commonErrors: [
              "Assuming pyramids of numbers always decrease upwards.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A grass field receives $20000$ kJ of solar energy. Enter (a) the energy transferred to primary consumers and (b) the energy transferred to secondary consumers, assuming the $10\\%$ rule.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Energy to primary consumers",
                answer: 2000,
                unit: "kJ",
              },
              {
                label: "(b) Energy to secondary consumers",
                answer: 200,
                unit: "kJ",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "10% rule",
                statement:
                  "Only about $10\\%$ of the energy at one trophic level is transferred to the next.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply $10\\%$ transfer from producers to primary consumers.",
                working: "0.1 \\times 20000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Primary consumers receive $2000$ kJ.",
                working: "2000 \\text{ kJ}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply $10\\%$ again: $0.1 \\times 2000 = 200$ kJ.",
                working: "0.1 \\times 2000 = 200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2000$ kJ (b) $200$ kJ",
            commonErrors: [
              "Applying 10% only once when the question asks for two transfers.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The total biomass of producers in an ecosystem is $4000$ kg. Assuming $10\\%$ transfer at each trophic level, enter (a) the biomass of primary consumers, (b) the biomass of secondary consumers and (c) the biomass of tertiary consumers.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Primary consumer biomass",
                answer: 400,
                unit: "kg",
              },
              {
                label: "(b) Secondary consumer biomass",
                answer: 40,
                unit: "kg",
              },
              { label: "(c) Tertiary consumer biomass", answer: 4, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pyramid of biomass",
                statement:
                  "Biomass decreases by about $90\\%$ at each higher trophic level, giving a pyramid of biomass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply $10\\%$ transfer successively up the trophic levels.",
                working: "\\times 0.1 \\text{ each level}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Primary consumers: $0.1 \\times 4000 = 400$ kg.",
                working: "400 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Secondary consumers: $0.1 \\times 400 = 40$ kg.",
                working: "40 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Tertiary consumers: $0.1 \\times 40 = 4$ kg.",
                working: "4 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $400$ kg (b) $40$ kg (c) $4$ kg",
            commonErrors: [
              "Using 10% of the original value each time instead of 10% of the level below.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A pond contains $1\\,000\\,000$ algae, $10\\,000$ water fleas, $500$ small fish and $5$ herons. Enter (a) the ratio of algae to water fleas and (b) the percentage of algae individuals that are water fleas.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Algae : water fleas ratio", answer: 100 },
              {
                label: "(b) Percentage of algae that are water fleas",
                answer: 1,
                unit: "%",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pyramid of numbers",
                statement:
                  "Pyramids of numbers show organism counts at each trophic level, usually decreasing upwards.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio $= 1\\,000\\,000 : 10\\,000 = 100 : 1$.",
                working: "\\frac{1000000}{10000} = 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The ratio simplifies to $100$ algae per water flea.",
                working: "100:1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Percentage $= \\frac{10\\,000}{1\\,000\\,000} \\times 100 = 1\\%$.",
                working: "1\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $100 : 1$ (b) $1\\%$",
            commonErrors: [
              "Inverting the ratio or forgetting to multiply by 100 for the percentage.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "How many trophic levels are there in the food chain grass → grasshopper → frog → snake → eagle? Enter your answer as a single number.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of trophic levels", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trophic level",
                statement:
                  "Each step in a food chain is a trophic level: producer = 1, then each consumer adds one.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each organism in the chain: grass, grasshopper, frog, snake, eagle.",
                working: "5 \\text{ organisms}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each occupies its own trophic level, so there are $5$ levels.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: [
              "Counting only the consumers and forgetting the producer is level 1.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In a marine food chain phytoplankton → zooplankton → small fish → tuna, the zooplankton receive $60\\,000$ kJ of energy. Enter (a) the energy reaching the small fish and (b) the energy reaching the tuna.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Energy to small fish", answer: 6000, unit: "kJ" },
              { label: "(b) Energy to tuna", answer: 600, unit: "kJ" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "10% rule",
                statement:
                  "About $10\\%$ of energy transfers between adjacent trophic levels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Small fish are one transfer above zooplankton: $0.1 \\times 60\\,000$.",
                working: "0.1 \\times 60000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Small fish receive $6000$ kJ.",
                working: "6000 \\text{ kJ}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Tuna receive $0.1 \\times 6000 = 600$ kJ.",
                working: "600 \\text{ kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6000$ kJ (b) $600$ kJ",
            commonErrors: [
              "Counting the wrong number of transfers from the given level.",
            ],
          },
        },
        {
          id: "biosl-u3-ecosystem-q14",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 6,
          stem: "A meadow ecosystem contains grasses, rabbits, foxes, birds and many species of insects, all connected by feeding relationships.",
          parts: [
            { label: "a", prompt: "Define the term food web.", marks: 2 },
            {
              label: "b",
              prompt:
                "Explain why a food web is a more realistic model of an ecosystem than a single food chain.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe the role of decomposers in this ecosystem.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ecosystem feeding relationships",
                statement:
                  "Food webs show interlinked feeding pathways; decomposers recycle nutrients at every level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A food web is a diagram of all interconnected food chains in an ecosystem.",
                working: "\\text{interconnected chains}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It shows multiple feeding pathways rather than one linear chain.",
                working: "\\text{multiple pathways}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Real organisms eat many different foods, so a single chain oversimplifies.",
                working: "\\text{many food sources}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A food web shows how the loss of one species affects many others.",
                working: "\\text{shows interdependence}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Decomposers break down dead plants and animals.",
                working: "\\text{break down dead matter}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "They release nutrients back into the soil for producers to reuse.",
                working: "\\text{recycle nutrients}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) interlinked food chains (b) organisms eat multiple foods; shows interdependence (c) decomposers break down dead matter and recycle nutrients",
            commonErrors: [
              "Defining a food web as a single chain — the key word is 'interconnected'.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-ecosystem-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "In a grassland ecosystem, grass is eaten by grasshoppers; grasshoppers are eaten by lizards; lizards are eaten by snakes; snakes and lizards are both eaten by hawks. Dead matter at all levels is broken down by bacteria and fungi.",
          parts: [
            {
              label: "a",
              prompt: "Identify the trophic level of the lizard.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the energy available to snakes if the grass contains $50\\,000$ kJ.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why hawks have access to energy from two different food chains.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss what would happen to the ecosystem if all decomposers were removed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy flow",
                statement:
                  "Energy flows through trophic levels at ~10% efficiency; decomposers recycle nutrients and are essential for the ecosystem.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Grass = level 1, grasshopper = level 2, lizard = level 3.",
                working: "\\text{level 3}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Lizard is a secondary consumer.",
                working: "\\text{secondary consumer}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Snakes are three transfers above grass: $50\\,000 \\times 0.1^3$.",
                working: "50000 \\times 0.001",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Energy to snakes $= 50$ kJ.",
                working: "50 \\text{ kJ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Hawks eat both snakes and lizards, giving two feeding pathways.",
                working: "\\text{two pathways}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This is why the ecosystem is a food web, not a single chain.",
                working: "\\text{food web}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Dead matter would accumulate and nutrients would not be recycled.",
                working: "\\text{no recycling}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Producers would eventually lack nutrients and the whole ecosystem would collapse.",
                working: "\\text{ecosystem collapse}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) level 3 / secondary consumer (b) $50$ kJ (c) hawks eat snakes and lizards — multiple pathways (d) nutrients not recycled → producers starve → collapse",
            commonErrors: [
              "In (b), applying 10% twice instead of three times for snakes.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-ecosystem-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which statement about pyramids of energy and pyramids of biomass is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Pyramids of energy always decrease upwards and can never be inverted",
              },
              { id: "b", text: "Pyramids of biomass can never be inverted" },
              {
                id: "c",
                text: "Both can be inverted when there is one large producer",
              },
              {
                id: "d",
                text: "Pyramids of numbers and pyramids of energy are always identical",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ecological pyramids",
                statement:
                  "Energy always decreases at each trophic level; biomass usually decreases but can rarely be inverted.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy cannot be reused, so it must decrease at every level.",
                working: "\\text{energy decreases}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only ~10% of energy passes on, so higher levels always have less energy.",
                working: "10\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Biomass pyramids can be inverted in rare cases; number pyramids often are.",
                working: "\\text{biomass can invert}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Pyramids of energy always decrease upwards",
            commonErrors: [
              "Thinking biomass or number pyramids behave exactly like energy pyramids.",
            ],
          },
        },
      ],
    },
    {
      id: "biosl-u3-nutrient",
      title: "Nutrient cycles and populations",
      skill:
        "Describe the carbon and nitrogen cycles, explain eutrophication, and discuss population growth.",
      lesson: {
        sections: [
          {
            heading: "The carbon cycle",
            figure: processFigure(
              [
                {
                  title: "Atmospheric CO₂",
                  subtitle: "added by respiration, decomposition, combustion",
                  icon: "globe",
                },
                {
                  title: "Photosynthesis",
                  subtitle: "producers fix carbon into organic compounds",
                  icon: "leaf",
                },
                {
                  title: "Respiration & decomposition",
                  subtitle: "carbon returned to CO₂",
                  icon: "repeat",
                },
              ],
              {
                layout: "cycle",
                caption:
                  "Carbon cycles between the atmosphere and living organisms; fossil fuels and limestone store it long-term.",
              },
            ),
            body: "Carbon enters the atmosphere as **carbon dioxide** from respiration, decomposition and combustion of fossil fuels. **Photosynthesis** removes CO₂ and fixes it into organic compounds in producers. Carbon returns to the atmosphere through **respiration** by all organisms, **decomposition** of dead matter, and natural events such as volcanic eruptions. Some carbon is stored long-term in fossil fuels and limestone.",
          },
          {
            heading: "The nitrogen cycle",
            figure: processFigure(
              [
                {
                  title: "N₂ in atmosphere",
                  subtitle: "unusable by most organisms",
                  icon: "globe",
                },
                {
                  title: "Nitrogen fixation",
                  subtitle: "bacteria → ammonia (NH₃)",
                  icon: "atom",
                },
                {
                  title: "Nitrification",
                  subtitle: "ammonia → nitrite → nitrate",
                  icon: "arrow-right",
                },
                {
                  title: "Plants → animals → decomposers",
                  subtitle: "denitrifiers return $N_2$",
                  icon: "leaf",
                },
              ],
              {
                layout: "cycle",
                caption:
                  "Nitrogen is converted by bacteria between $N_2$, ammonia, nitrates and organic forms.",
              },
            ),
            body: "Atmospheric nitrogen ($N_2$) is unusable by most organisms.", **Nitrogen-fixing bacteria** convert $N_2$ into ammonia ($NH_3$) in the soil or in root nodules of legumes. **Nitrifying bacteria** convert ammonia to nitrite then nitrate ($NO_3^-$), which plants absorb. Animals obtain nitrogen by eating plants or other animals. **Denitrifying bacteria** convert nitrates back to $N_2$. Decomposers release ammonia from dead organic matter.",
          },
          {
            heading: "Eutrophication and population growth",
            figure: processFigure(
              [
                {
                  title: "Excess nitrate/phosphate",
                  subtitle: "fertiliser runoff enters water",
                  icon: "droplets",
                },
                {
                  title: "Algal bloom",
                  subtitle: "rapid growth of algae",
                  icon: "leaf",
                },
                {
                  title: "Decomposition",
                  subtitle: "bacteria consume oxygen",
                  icon: "repeat",
                },
                {
                  title: "Fish kills",
                  subtitle: "oxygen depleted",
                  icon: "x-circle",
                },
              ],
              {
                caption:
                  "Eutrophication: nutrient overload → algal bloom → decomposition → oxygen depletion.",
              },
            ),
            body: "**Eutrophication** occurs when excess nitrate or phosphate from fertilisers enters water, causing algal blooms. When algae die, decomposers consume oxygen, killing fish. **Population growth** is often exponential at first (J-curve) but limited by resources (food, space, disease), giving logistic (S-shaped) growth as the carrying capacity is reached.",
          },
        ],
        keyFormulas: [
          {
            name: "Carbon cycle",
            statement:
              "CO₂ ⇄ photosynthesis / respiration / decomposition / combustion",
          },
          {
            name: "Nitrogen cycle",
            statement:
              "N₂ → ammonia → nitrite → nitrate → plants → animals → decomposers → N₂",
          },
          {
            name: "Eutrophication",
            statement:
              "Excess nutrients → algal bloom → decomposition → oxygen depletion",
          },
        ],
        workedExample: {
          problem:
            "Explain the role of nitrogen-fixing bacteria in the nitrogen cycle.",
          figure: acctTable(
            ["Step", "Process", "Organisms involved"],
            [
              ["Fixation", "$N_2 \\to NH_3$", "Nitrogen-fixing bacteria (free-living or in root nodules)"],
              ["Nitrification", "$NH_3 \\to NO_2^- \\to NO_3^-$", "Nitrifying bacteria"],
              ["Uptake", "$NO_3^- \\to$ organic N", "Plants"],
              ["Denitrification", "$NO_3^- \\to N_2$", "Denitrifying bacteria"],
            ],
            {
              caption: "Key steps of the nitrogen cycle and the bacteria that drive them.",
            },
          ),
          solution:
            "Nitrogen-fixing bacteria convert atmospheric nitrogen gas ($N_2$) into ammonia ($NH_3$), a form plants can use. Some live freely in soil; others live in root nodules of legumes, where they form a mutualistic relationship with the plant.",
        },
      },
      questions: [
        {
          id: "biosl-u3-nutrient-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of decomposers in a nutrient cycle?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They convert atmospheric nitrogen into ammonia",
              },
              {
                id: "b",
                text: "They break down dead organic matter and release nutrients back into the environment",
              },
              {
                id: "c",
                text: "They fix carbon dioxide into organic compounds",
              },
              { id: "d", text: "They produce oxygen for other organisms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Decomposer",
                statement:
                  "Decomposers such as bacteria and fungi break down dead organic matter, releasing nutrients for reuse.",
              },
            ],
            steps: [
              {
                reasoning: "Decomposers recycle nutrients from dead matter.",
                working: "\\text{recycle}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Nitrogen fixation is by specific bacteria; oxygen comes from photosynthesis.",
                working: "\\text{not nitrogen fixers}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Break down dead matter and release nutrients",
            commonErrors: [
              "Confusing decomposers with nitrogen-fixing bacteria.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is nitrogen fixation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The conversion of atmospheric nitrogen gas into ammonia by bacteria",
              },
              { id: "b", text: "The conversion of nitrates into nitrogen gas" },
              { id: "c", text: "The absorption of nitrogen by plant roots" },
              { id: "d", text: "The release of nitrogen during decomposition" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen fixation",
                statement:
                  "Nitrogen-fixing bacteria convert atmospheric $N_2$ into ammonia, making nitrogen available to plants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fixation = converting $N_2$ gas into usable ammonia.",
                working: "N_2\\to NH_3",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Denitrification is the reverse — nitrates back to $N_2$.",
                working: "\\text{not denitrification}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Conversion of $N_2$ gas into ammonia by bacteria",
            commonErrors: ["Confusing nitrogen fixation with denitrification."],
          },
        },
        {
          id: "biosl-u3-nutrient-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A lake receives runoff containing excess nitrate fertiliser from farmland. Explain the sequence of events that leads to fish deaths.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Algae eat the fish when nitrate levels rise" },
              {
                id: "b",
                text: "Nitrates poison the fish directly, killing them immediately",
              },
              {
                id: "c",
                text: "Excess nitrate causes algal blooms; when algae die, decomposers use up dissolved oxygen, suffocating the fish",
              },
              {
                id: "d",
                text: "The nitrate makes the water too acidic for fish to survive",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Excess nutrients → algal bloom → decomposition consumes oxygen → fish die from oxygen depletion.",
              },
            ],
            steps: [
              {
                reasoning: "Nitrate fertiliser acts as a nutrient for algae.",
                working: "\\text{algal bloom}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "When algae die, decomposers break them down and respire, consuming dissolved oxygen.",
                working: "\\text{O}_2\\text{ depleted}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fish and other aquatic organisms suffocate.",
                working: "\\text{fish die}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Algal bloom → decomposition → oxygen depletion → fish deaths",
            commonErrors: [
              "Saying nitrates 'poison' fish directly — the main mechanism is oxygen depletion.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A scientist studies the population of a species of beetle in a garden over several years and records steady exponential growth followed by a plateau.",
          parts: [
            {
              label: "a",
              prompt:
                "Name the type of growth curve shown by exponential growth followed by a plateau.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why population growth eventually levels off.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe the role of decomposers in returning carbon to the atmosphere.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one human activity that could disrupt the carbon cycle.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population growth and carbon cycle",
                statement:
                  "Logistic growth plateaus at carrying capacity; decomposers respire carbon back to CO₂; combustion adds fossil carbon.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The curve is logistic (S-shaped).",
                working: "\\text{logistic}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "It shows exponential growth then stabilisation at carrying capacity.",
                working: "\\text{S-curve}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Resources (food, space, water) become limiting.",
                working: "\\text{limiting resources}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Birth rate falls and death rate rises until the population stabilises at carrying capacity.",
                working: "\\text{carrying capacity}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Decomposers break down dead organic matter containing carbon.",
                working: "\\text{break down}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "They respire, releasing CO₂ back into the atmosphere.",
                working: "\\text{CO}_2\\text{ released}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Activity such as burning fossil fuels, deforestation, or intensive agriculture.",
                working: "\\text{fossil fuels}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Discuss how it adds CO₂ or removes carbon sinks, affecting the cycle.",
                working: "\\text{increased CO}_2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) logistic growth (b) limiting resources → carrying capacity (c) decomposers respire carbon as CO₂ (d) e.g. fossil fuel combustion adds CO₂",
            commonErrors: [
              "In (a), calling it exponential growth — the plateau makes it logistic.",
              "In (c), saying decomposers 'use up' carbon — they return it to the atmosphere.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-nutrient-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which process removes carbon dioxide from the atmosphere and fixes it into organic compounds?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Respiration" },
              { id: "b", text: "Photosynthesis" },
              { id: "c", text: "Combustion of fossil fuels" },
              { id: "d", text: "Decomposition" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Carbon cycle",
                statement:
                  "Photosynthesis removes CO₂ and fixes carbon into organic molecules; respiration and decomposition return it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Photosynthesis uses CO₂ to build sugars in producers.",
                working: "\\text{CO}_2 \\to \\text{sugar}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Respiration, decomposition and combustion release CO₂ rather than removing it.",
                working: "\\text{others release CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Photosynthesis",
            commonErrors: [
              "Confusing photosynthesis with respiration — only photosynthesis fixes carbon.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of nitrifying bacteria in the nitrogen cycle?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They convert ammonia into nitrite and then nitrate, which plants can absorb",
              },
              {
                id: "b",
                text: "They convert atmospheric nitrogen gas into ammonia",
              },
              { id: "c", text: "They convert nitrates back into nitrogen gas" },
              {
                id: "d",
                text: "They break down dead organic matter to release ammonia",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrification",
                statement:
                  "Nitrifying bacteria oxidise ammonia to nitrite and then nitrate for plant uptake.",
              },
            ],
            steps: [
              {
                reasoning: "Nitrification is ammonia → nitrite → nitrate.",
                working: "NH_3 \\to NO_2^- \\to NO_3^-",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Nitrogen fixation produces ammonia; denitrification returns N₂.",
                working: "\\text{not fixation/denitrification}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Ammonia → nitrite → nitrate",
            commonErrors: [
              "Confusing nitrifying bacteria with nitrogen-fixing bacteria.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q7",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 2,
          stem: "What is denitrification?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The absorption of nitrate ions by plant roots",
              },
              {
                id: "b",
                text: "The conversion of atmospheric nitrogen into ammonia by bacteria",
              },
              {
                id: "c",
                text: "The release of ammonia during decomposition of proteins",
              },
              {
                id: "d",
                text: "The conversion of nitrates in the soil back into nitrogen gas by bacteria",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denitrification",
                statement:
                  "Denitrifying bacteria convert soil nitrates back to atmospheric nitrogen gas, completing the cycle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Denitrification returns nitrogen to the atmosphere as N₂.",
                working: "NO_3^- \\to N_2",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Nitrogen fixation is the opposite direction — N₂ to ammonia.",
                working: "\\text{opposite of fixation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Nitrates → nitrogen gas",
            commonErrors: ["Reversing fixation and denitrification."],
          },
        },
        {
          id: "biosl-u3-nutrient-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Which process returns carbon that has been stored in fossil fuels to the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Photosynthesis by marine algae" },
              { id: "b", text: "Formation of limestone from coral skeletons" },
              {
                id: "c",
                text: "Combustion of fossil fuels such as coal and oil",
              },
              { id: "d", text: "Nitrogen fixation in root nodules" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Carbon cycle",
                statement:
                  "Fossil fuels store carbon over millions of years; combustion releases it rapidly as CO₂.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fossil fuels are long-term carbon stores formed from ancient organisms.",
                working: "\\text{carbon store}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Burning them oxidises the carbon to CO₂.",
                working: "\\text{CO}_2 \\text{ released}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options do not release fossil carbon to the atmosphere.",
                working: "\\text{combustion}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Combustion of fossil fuels",
            commonErrors: [
              "Thinking photosynthesis releases carbon — it removes CO₂.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "In one year, algae in a lake fix $8000$ kg of carbon. Decomposers release $3000$ kg as CO₂, herbivores respire $2000$ kg and the algae themselves respire $1000$ kg. Enter (a) the total mass of carbon released to the atmosphere and (b) the mass of carbon remaining stored in biomass.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Carbon released", answer: 6000, unit: "kg" },
              { label: "(b) Carbon stored", answer: 2000, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Carbon cycle",
                statement:
                  "Carbon fixed by photosynthesis is either stored in biomass or returned to the atmosphere by respiration and decomposition.",
              },
            ],
            steps: [
              {
                reasoning: "Total released $= 3000 + 2000 + 1000 = 6000$ kg.",
                working: "3000 + 2000 + 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon released $= 6000$ kg.",
                working: "6000 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Stored $= 8000 - 6000 = 2000$ kg.",
                working: "2000 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6000$ kg (b) $2000$ kg",
            commonErrors: [
              "Forgetting to include all three sources of released carbon.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A soil contains $250$ kg of nitrogen as ammonia, $150$ kg as nitrate and $600$ kg as nitrogen gas. Enter (a) the total mass of nitrogen, (b) the percentage present as nitrate and (c) the percentage present as nitrogen gas.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total nitrogen", answer: 1000, unit: "kg" },
              { label: "(b) Percentage as nitrate", answer: 15, unit: "%" },
              { label: "(c) Percentage as N₂", answer: 60, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nitrogen cycle",
                statement:
                  "Nitrogen exists in several forms — N₂ gas, ammonia and nitrates — cycling between atmosphere and soil.",
              },
            ],
            steps: [
              {
                reasoning: "Total $= 250 + 150 + 600 = 1000$ kg.",
                working: "250 + 150 + 600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Nitrate percentage $= \\frac{150}{1000} \\times 100 = 15\\%$.",
                working: "15\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "N₂ percentage $= \\frac{600}{1000} \\times 100 = 60\\%$.",
                working: "60\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The three forms sum to $100\\%$ of the nitrogen pool.",
                working: "15 + 25 + 60 = 100\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1000$ kg (b) $15\\%$ (c) $60\\%$",
            commonErrors: [
              "Forgetting to convert the fraction to a percentage.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A bacterial population grows exponentially, doubling every generation: generation 1 has $50$ individuals, generation 2 has $100$, generation 3 has $200$ and generation 4 has $400$. Enter (a) the population at generation 5 and (b) the population at generation 6.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Generation 5", answer: 800 },
              { label: "(b) Generation 6", answer: 1600 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exponential growth",
                statement:
                  "While resources are unlimited, populations double each generation in exponential (J-shaped) growth.",
              },
            ],
            steps: [
              {
                reasoning: "Each generation doubles the previous one.",
                working: "\\times 2 \\text{ per generation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Generation 5 $= 2 \\times 400 = 800$.",
                working: "800",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Generation 6 $= 2 \\times 800 = 1600$.",
                working: "1600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The population grows without bound while resources last.",
                working: "1600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $800$ (b) $1600$",
            commonErrors: [
              "Adding a fixed number each generation instead of doubling.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A farmer applies $40$ kg of nitrate fertiliser per hectare to a field of $25$ hectares. Enter the total mass of nitrate fertiliser applied.",
          response: {
            type: "numeric",
            parts: [
              { label: "Total nitrate applied", answer: 1000, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Excess nitrate fertiliser can run off into water bodies and trigger eutrophication.",
              },
            ],
            steps: [
              {
                reasoning: "Total $= 40 \\times 25$.",
                working: "40 \\times 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total applied $= 1000$ kg.",
                working: "1000 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1000$ kg",
            commonErrors: ["Multiplying by the wrong number of hectares."],
          },
        },
        {
          id: "biosl-u3-nutrient-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The nitrate concentration in a river rises from $5$ mg/L to $15$ mg/L after fertiliser runoff. Enter (a) the increase in nitrate concentration and (b) the fold increase.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Increase in concentration",
                answer: 10,
                unit: "mg/L",
              },
              { label: "(b) Fold increase", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Nutrient enrichment raises nitrate concentrations, promoting algal growth.",
              },
            ],
            steps: [
              {
                reasoning: "Increase $= 15 - 5 = 10$ mg/L.",
                working: "15 - 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fold increase $= 15/5 = 3$ times the original.",
                working: "\\frac{15}{5} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The concentration tripled, an increase of $10$ mg/L.",
                working: "3\\times \\text{ original}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $10$ mg/L (b) $3$",
            commonErrors: [
              "Confusing the absolute increase with the fold increase.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q14",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 6,
          stem: "Carbon moves continuously between the atmosphere, living organisms, soils and fossil fuels.",
          parts: [
            {
              label: "a",
              prompt:
                "Name two processes that return carbon dioxide to the atmosphere.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the role of photosynthesis in the carbon cycle.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how carbon is stored long-term in fossil fuels.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Carbon cycle",
                statement:
                  "CO₂ is fixed by photosynthesis into biomass and returned by respiration, decomposition, combustion and fossil fuel formation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Processes such as respiration, decomposition or combustion of fossil fuels.",
                working: "\\text{respiration/decomposition/combustion}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct processes.",
                working: "\\text{2 processes}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Photosynthesis removes CO₂ from the atmosphere.",
                working: "\\text{CO}_2 \\text{ removed}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Carbon is fixed into organic compounds (sugars) in producers.",
                working: "\\text{fixed into sugars}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Dead organisms are buried and compressed over millions of years.",
                working: "\\text{buried + compressed}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The carbon becomes trapped as coal, oil or natural gas.",
                working: "\\text{fossil fuels}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) e.g. respiration, decomposition, combustion (b) removes CO₂ and fixes carbon into organic molecules (c) buried organic matter compressed into fossil fuels over millions of years",
            commonErrors: [
              "Listing photosynthesis as a process that returns CO₂ — it removes it.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c).",
          },
        },
        {
          id: "biosl-u3-nutrient-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A farmer grows beans, a legume, in a field that has poor soil nitrogen levels. Beans form root nodules containing *Rhizobium* bacteria.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain the role of *Rhizobium* bacteria in the nitrogen cycle.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the sequence of nitrogen forms from atmospheric nitrogen to nitrate ions absorbed by plants.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the role of denitrifying bacteria in the cycle.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss how fertiliser runoff from this field could cause eutrophication in a nearby river.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nitrogen cycle",
                statement:
                  "N₂ → ammonia (fixation) → nitrite → nitrate (nitrification) → plants → animals → decomposers → denitrification back to N₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "*Rhizobium* fixes atmospheric N₂ into ammonia.",
                working: "N_2 \\to NH_3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The plant receives usable nitrogen; the bacteria receive carbohydrates — mutualism.",
                working: "\\text{mutualism}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "N₂ is fixed to ammonia by bacteria; nitrifying bacteria convert ammonia → nitrite → nitrate.",
                working: "N_2 \\to NH_3 \\to NO_3^-",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Plants absorb nitrate ions through their roots.",
                working: "\\text{root absorption}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Denitrifying bacteria convert nitrates back to N₂ gas.",
                working: "NO_3^- \\to N_2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This returns nitrogen to the atmosphere, completing the cycle.",
                working: "\\text{cycle complete}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Excess nitrate fertiliser washes into the river.",
                working: "\\text{runoff}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Algae bloom; on death decomposers deplete oxygen, killing fish — eutrophication.",
                working: "\\text{algal bloom} \\to \\text{O}_2 \\downarrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fixes N₂ into ammonia in root nodules (b) N₂ → ammonia → nitrite → nitrate → roots (c) nitrates → N₂ gas returns nitrogen to atmosphere (d) nitrate runoff → algal bloom → decomposition → oxygen depletion",
            commonErrors: [
              "Saying plants use N₂ gas directly — they absorb nitrate ions.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-nutrient-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which statement about population growth is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Population growth is unaffected by disease or predation",
              },
              {
                id: "b",
                text: "The carrying capacity is the maximum population that can be reached instantly",
              },
              {
                id: "c",
                text: "Logistic growth levels off at the carrying capacity when resources become limiting",
              },
              {
                id: "d",
                text: "Populations always grow exponentially without limit",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population growth",
                statement:
                  "Exponential growth is limited by resources; logistic (S-shaped) growth stabilises at carrying capacity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Limiting resources such as food and space slow growth.",
                working: "\\text{limiting factors}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Birth rate falls and death rate rises until the population stabilises.",
                working: "\\text{carrying capacity}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Disease and predation are density-dependent factors that limit growth.",
                working: "\\text{density-dependent}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Logistic growth levels at carrying capacity",
            commonErrors: [
              "Assuming exponential growth continues forever — resources always limit it.",
            ],
          },
        },
        {
          id: "biosl-u3-nutrient-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows the population of a species growing exponentially over 8 weeks. Study the figure, then answer the questions below.",
          figure: acctTable(
            ["Week", "Population size"],
            [
              ["0", "100"],
              ["2", "400"],
              ["4", "1600"],
              ["6", "6400"],
            ],
            {
              title: "Exponential population growth",
              caption:
                "The population quadruples every 2 weeks in the exponential phase.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) fold increase, week 0 → week 2",
                answer: 4,
                tolerance: 0.001,
              },
              {
                label: "(b) fold increase, week 2 → week 4",
                answer: 4,
                tolerance: 0.001,
              },
              {
                label: "(c) predicted population at week 8",
                answer: 25600,
                tolerance: 1,
              },
              {
                label: "(d) population at week 6 ÷ population at week 2",
                answer: 16,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exponential growth",
                statement:
                  "While resources are unlimited the population multiplies by a constant factor each time interval.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $400/100 = 4$-fold increase over the first 2 weeks.",
                working: "400/100=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) $1600/400 = 4$-fold increase over the next 2 weeks.",
                working: "1600/400=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(c) The population quadruples every 2 weeks: $6400 \\times 4 = 25600$ at week 8.",
                working: "6400\\times4=25600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) $6400/400 = 16$ — two doublings of the 4-fold factor.",
                working: "6400/400=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 4-fold (b) 4-fold (c) 25 600 (d) 16",
            commonErrors: [
              "Adding a constant each week instead of multiplying by 4.",
              "Applying two 4-fold steps to reach week 8 instead of one.",
            ],
          },
        },
      ],
    },
  ],
};
