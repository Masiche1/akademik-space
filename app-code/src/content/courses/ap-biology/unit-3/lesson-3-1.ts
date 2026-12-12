import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  foodChainFigure,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "apbio-u3-lesson-3-1",
  code: "3-1",
  title: "Energy Flow and Ecosystem Ecology",
  goal: "I CAN describe trophic levels, productivity, and biogeochemical cycles.",
  standards: ["ECO-1"],
  vocabulary: [
    {
      term: "Trophic level",
      definition:
        "Position in a food chain: producers, primary/secondary/tertiary consumers, decomposers.",
    },
    {
      term: "Gross primary productivity",
      definition: "Total energy captured by producers via photosynthesis.",
    },
    {
      term: "Net primary productivity",
      definition: "GPP minus respiration — energy available to consumers.",
    },
    {
      term: "10% rule",
      definition:
        "Only about $10\\%$ of energy transfers between trophic levels.",
    },
    {
      term: "Biogeochemical cycle",
      definition:
        "Movement of nutrients (carbon, nitrogen, water) through organisms and environment.",
    },
  ],
  concepts: [
    {
      id: "apbio-u3-energy-flow-ecosystems",
      title: "Energy and matter in ecosystems",
      skill: "Trace energy flow and nutrient cycling through ecosystems.",
      lesson: {
        sections: [
          {
            heading: "Energy flow",
            figure: foodChainFigure({
              chain: ["Producers", "Herbivores", "Carnivores", "Top carnivores"],
              caption:
                "Energy flows one way — only ~10% transfers to the next trophic level",
            }),
            body: "Producers capture solar energy; energy flows one way through trophic levels — producers $\\to$ herbivores $\\to$ carnivores $\\to$ decomposers. Only $\\sim 10\\%$ transfers each level; the rest is lost as heat through respiration. This is why food chains rarely exceed $4$-$5$ levels.",
          },
          {
            heading: "Nutrient cycles",
            figure: processFigure(
              [
                {
                  title: "Atmosphere / soil",
                  subtitle: "CO₂, N₂, water reservoir",
                  icon: "globe",
                },
                {
                  title: "Producers & consumers",
                  subtitle: "uptake via photosynthesis / feeding",
                  icon: "leaf",
                },
                {
                  title: "Decomposers",
                  subtitle: "break down organic matter",
                  icon: "repeat",
                },
                {
                  title: "Back to reservoir",
                  subtitle: "respiration, decomposition, weathering recycle nutrients",
                  icon: "droplets",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "Matter cycles — unlike energy, nutrients are recycled",
              },
            ),
            body: "Unlike energy, matter is recycled. **Carbon** cycles via photosynthesis/respiration/combustion; **nitrogen** via fixation, nitrification, denitrification (only bacteria fix $N_2$); **water** cycles through evaporation, condensation, precipitation. Decomposers return nutrients to soil.",
          },
        ],
        keyFormulas: [
          {
            name: "10% rule",
            statement: "$E_{n+1} \\approx 0.1 \\, E_n$ between trophic levels",
          },
          { name: "NPP", statement: "$NPP = GPP - R_a$ (respiration)" },
        ],
        workedExample: {
          problem:
            "Producers capture $10{,}000$ kcal. Approximately how much reaches tertiary consumers?",
          figure: acctTable(
            ["Trophic level", "Energy (kcal)", "Transfer"],
            [
              ["Producers", "10,000", "—"],
              ["Primary consumers", "1,000", "× 0.1"],
              ["Secondary consumers", "100", "× 0.1"],
              ["Tertiary consumers", "10", "× 0.1"],
            ],
            {
              title: "Energy pyramid by trophic level",
              caption: "Each level keeps ~10% of the energy below it",
            },
          ),
          solution:
            "$10{,}000 \\times 0.1 \\times 0.1 \\times 0.1 = 10$ kcal — three transfers of $10\\%$ each.",
        },
      },
      questions: [
        {
          id: "apbio-u3-energy-flow-ecosystems-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Energy in an ecosystem flows ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "in cycles like nutrients",
              },
              {
                id: "b",
                text: "one direction from producers to consumers",
              },
              {
                id: "c",
                text: "from consumers to producers",
              },
              {
                id: "d",
                text: "randomly",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Energy flow",
                statement: "Energy is lost as heat — it cannot be recycled.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy enters as sunlight and flows one way, dissipating as heat at each level.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "One direction",
            commonErrors: ["Confusing energy flow with nutrient cycling."],
          },
        },
        {
          id: "apbio-u3-energy-flow-ecosystems-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which organisms are primarily responsible for nitrogen fixation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Plants",
              },
              {
                id: "b",
                text: "Nitrogen-fixing bacteria",
              },
              {
                id: "c",
                text: "Fungi",
              },
              {
                id: "d",
                text: "Herbivores",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Nitrogen cycle",
                statement:
                  "Only certain bacteria convert $N_2$ to usable forms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rhizobium and other diazotrophs fix atmospheric $N_2$ into ammonia/nitrates.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Nitrogen-fixing bacteria",
            commonErrors: ["Thinking plants can fix $N_2$ directly."],
          },
        },
        {
          id: "apbio-u3-energy-flow-ecosystems-q3",
          figure: acctTable(
            ["Quantity", "Value (kcal/m²/yr)"],
            [
              ["Gross primary productivity (GPP)", "5000"],
              ["Producer respiration (Rₐ)", "2000"],
              ["Net primary productivity (NPP = GPP − Rₐ)", "?"],
            ],
            {
              title: "Productivity budget",
              caption: "NPP is what remains for consumers after producer respiration",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "If GPP $= 5000$ kcal/m$^2$/yr and producers respire $2000$ kcal/m$^2$/yr, what is NPP? Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "NPP",
                answer: 3000,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "NPP",
                statement: "$NPP = GPP - R_a$.",
              },
            ],
            steps: [
              {
                reasoning: "$NPP = 5000 - 2000 = 3000$ kcal/m$^2$/yr.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$3000$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$3000$ kcal/m$^2$/yr",
            commonErrors: ["Adding respiration instead of subtracting."],
          },
        },
        {
          id: "apbio-u3-energy-flow-ecosystems-q4",
          figure: acctTable(
            ["Transfer", "Energy in (kcal)", "Energy out (kcal)", "Efficiency"],
            [
              ["Producers → herbivores", "10,000", "1,000", "10%"],
              ["Herbivores → carnivores", "1,000", "120", "12%"],
              ["Carnivores → top carnivores", "120", "6", "5%"],
            ],
            {
              title: "Measured trophic transfers",
              caption: "Real ecosystems roughly follow the 10% rule",
            },
          ),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why food chains rarely exceed four or five trophic levels, using the 10% rule.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "10% rule",
                statement:
                  "Only $\\sim 10\\%$ of energy transfers up each level.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each trophic transfer loses $\\sim 90\\%$ of energy as heat via respiration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "After $4$-$5$ transfers, too little energy remains to support a viable population of top predators.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pyramids of energy always decrease upward — unlike biomass pyramids which can invert.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Energy loss limits chain length to $\\sim$4-5 levels",
            commonErrors: [
              "Ignoring energy loss or claiming matter is also lost.",
            ],
          },
        },
        {
          id: "apbio-u3-energy-flow-ecosystems-q5",
          figure: acctTable(
            ["Trophic level", "Standing biomass (kcal/m²)", "Energy transferred up (kcal/m²/yr)"],
            [
              ["Producers", "20,000", "2,000"],
              ["Herbivores", "2,500", "260"],
              ["Primary carnivores", "400", "22"],
              ["Secondary carnivores", "45", "—"],
            ],
            {
              title: "Measured ecosystem energy budget",
              caption: "Compare transfers between adjacent trophic levels",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives measured energy flows in a grassland ecosystem.\n\n(a) Calculate the percentage of producer energy transferred to herbivores.\n\n(b) Compare this with the herbivore → carnivore transfer.\n\n(c) Does this ecosystem broadly support the 10% rule? Justify.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Transfer efficiency",
                statement: "Efficiency = energy out / energy in × 100%.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Producers → herbivores: 2,000 / 20,000 × 100% = 10%.",
                working: "\\frac{2000}{20000} \\times 100 = 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Herbivores → carnivores: 260 / 2,500 = 10.4%; carnivores → top: 22 / 400 = 5.5%.",
                working: "\\frac{260}{2500} \\times 100 = 10.4; \\quad \\frac{22}{400} \\times 100 = 5.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Transfers are all near or below 10% — consistent with the rule; losses occur as heat via respiration, egestion and death.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: yes, roughly 10% per level — which is why only ~4–5 trophic levels are sustainable.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "≈10% at the base, ≤10.4% above — supports the 10% rule",
            commonErrors: [
              "Dividing in the wrong direction (in/out instead of out/in).",
              "Using biomass instead of transferred energy for the calculation.",
            ],
          },
        },
      ],
    },
  ],
};
