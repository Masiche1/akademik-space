import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "biosl-u3-lesson-3-3",
  code: "3-3",
  title: "Biodiversity and Human Impacts",
  goal: "I CAN describe the levels of biodiversity, explain the threats to biodiversity, and evaluate conservation strategies and sustainable practices.",
  standards: ["Paper 1", "Paper 2", "Topic C.3"],
  vocabulary: [
    {
      term: "Biodiversity",
      definition:
        "The variety of life at three levels: genetic diversity within species, species diversity within communities, and ecosystem diversity across habitats.",
    },
    {
      term: "Genetic diversity",
      definition:
        "The variety of alleles within a species' gene pool, enabling populations to adapt to change.",
    },
    {
      term: "Species diversity",
      definition:
        "The number and abundance of different species in a community or ecosystem.",
    },
    {
      term: "Biodiversity hotspot",
      definition:
        "A region with a high number of endemic species and significant habitat loss, prioritised for conservation.",
    },
    {
      term: "Habitat destruction",
      definition:
        "The removal or degradation of natural habitats such as forests and wetlands, a major cause of species extinction.",
    },
    {
      term: "Sustainability",
      definition:
        "Meeting the needs of the present without compromising the ability of future generations to meet their own needs.",
    },
  ],
  concepts: [
    {
      id: "biosl-u3-biodiversity",
      title: "Biodiversity and conservation",
      skill:
        "Describe the levels of biodiversity, identify threats, and compare conservation strategies.",
      lesson: {
        sections: [
          {
            heading: "Levels of biodiversity",
            figure: acctTable(
              ["Level", "What it measures", "Example"],
              [
                ["Genetic diversity", "Allele variation within a species", "Different flower colours in one plant population"],
                ["Species diversity", "Number and variety of species", "Species count in a rainforest plot"],
                ["Ecosystem diversity", "Variety of habitats", "Forest, wetland and coral reef in one region"],
              ],
              {
                title: "The three levels of biodiversity",
                caption: "Biodiversity operates at genetic, species and ecosystem levels.",
              },
            ),
            body: "Biodiversity has three levels: **genetic diversity** (variation in alleles within a species), **species diversity** (the number and variety of species in a community), and **ecosystem diversity** (the variety of habitats such as forests, wetlands and coral reefs). High biodiversity makes ecosystems more resilient to change and provides resources for medicine, food and ecosystem services.",
          },
          {
            heading: "Threats to biodiversity",
            figure: acctTable(
              ["Threat", "Example", "Main impact"],
              [
                ["Habitat destruction", "Deforestation, urbanisation", "Removes resources species need"],
                ["Overexploitation", "Hunting, overfishing", "Populations fall below viable size"],
                ["Pollution", "Fertilisers, plastics, pesticides", "Direct toxicity and eutrophication"],
                ["Invasive species", "Introduced predators/competitors", "Outcompete native species"],
                ["Climate change", "Warming, sea-level rise", "Habitats shift or disappear"],
              ],
              {
                strongRows: [0],
                caption: "Habitat destruction is the leading cause of extinction.",
              },
            ),
            body: "Major threats include **habitat destruction** (deforestation, urbanisation, agriculture), **overexploitation** (hunting, fishing, logging), **pollution**, **invasive species** and **climate change**. Habitat destruction is the leading cause of extinction because it removes the resources species need to survive.",
          },
          {
            heading: "Conservation strategies",
            figure: compareTables(
              {
                title: "In situ conservation",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Where", "Natural habitat"],
                  ["Examples", "National parks, reserves"],
                  ["Advantage", "Preserves whole ecosystems"],
                ],
              },
              {
                title: "Ex situ conservation",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Where", "Outside the natural habitat"],
                  ["Examples", "Zoos, botanical gardens, seed banks"],
                  ["Advantage", "Protects species when habitat is lost"],
                ],
              },
              {
                caption:
                  "In situ protects species in place; ex situ protects them away from the habitat.",
              },
            ),
            body: "**In situ conservation** protects species in their natural habitats through national parks, reserves and sustainable management. **Ex situ conservation** protects species outside their habitat — zoos, botanical gardens, seed banks and captive breeding programmes. Both approaches aim to maintain populations until threats are reduced; in situ is generally preferred because it preserves whole ecosystems.",
          },
        ],
        keyFormulas: [
          {
            name: "Three levels",
            statement: "Genetic, species and ecosystem diversity",
          },
          {
            name: "In situ",
            statement: "Conservation in the natural habitat (parks, reserves)",
          },
          {
            name: "Ex situ",
            statement:
              "Conservation outside the habitat (zoos, seed banks, captive breeding)",
          },
        ],
        workedExample: {
          problem:
            "A rare orchid is threatened by deforestation. Suggest one in situ and one ex situ conservation strategy.",
          figure: compareTables(
            {
              title: "In situ",
              columns: ["Strategy", "How it helps"],
              rows: [
                ["Protect forest reserve", "Keeps habitat and pollinators intact"],
                ["Sustainable management", "Limits logging pressure"],
              ],
            },
            {
              title: "Ex situ",
              columns: ["Strategy", "How it helps"],
              rows: [
                ["Seed bank", "Stores viable seeds long-term"],
                ["Botanical garden", "Grows and propagates plants safely"],
              ],
            },
            {
              caption:
                "One in situ and one ex situ strategy for a deforestation-threatened orchid.",
            },
          ),
          solution:
            "In situ: protect the forest area where the orchid grows as a reserve. Ex situ: collect seeds for a seed bank or grow plants in a botanical garden.",
        },
      },
      questions: [
        {
          id: "biosl-u3-biodiversity-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What are the three levels of biodiversity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plants, animals and fungi" },
              { id: "b", text: "Terrestrial, marine and freshwater" },
              { id: "c", text: "Producers, consumers and decomposers" },
              { id: "d", text: "Genetic, species and ecosystem diversity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Biodiversity",
                statement:
                  "Biodiversity = genetic diversity within species + species diversity within communities + ecosystem diversity across habitats.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The three levels are genetic, species and ecosystem.",
                working: "\\text{genetic, species, ecosystem}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Other options list organism groups or ecosystems, not levels of diversity.",
                working: "\\text{not levels}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Genetic, species and ecosystem diversity",
            commonErrors: [
              "Listing types of organisms instead of levels of diversity.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Why are biodiversity hotspots prioritised for conservation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because they are easy to protect" },
              { id: "b", text: "Because they have the most species overall" },
              {
                id: "c",
                text: "Because they contain many endemic species found nowhere else and face severe habitat loss",
              },
              { id: "d", text: "Because they contain the largest animals" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Biodiversity hotspot",
                statement:
                  "A hotspot has a high number of endemic species and significant ongoing habitat loss, making it a conservation priority.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hotspots have many endemic species — unique to that region.",
                working: "\\text{endemic}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They also face severe habitat loss, so conservation there protects the most unique life.",
                working: "\\text{habitat loss}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Many endemic species + severe habitat loss",
            commonErrors: [
              "Saying hotspots simply have 'the most species' — the key is endemism plus threat.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which statement correctly distinguishes in situ from ex situ conservation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "In situ is for plants only; ex situ is for animals only",
              },
              {
                id: "b",
                text: "In situ uses zoos; ex situ uses national parks",
              },
              {
                id: "c",
                text: "In situ protects species in their natural habitat; ex situ protects them outside it",
              },
              { id: "d", text: "In situ is permanent; ex situ is temporary" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "In situ vs ex situ",
                statement:
                  "In situ = conservation in the natural habitat (reserves, parks); ex situ = outside the habitat (zoos, seed banks, captive breeding).",
              },
            ],
            steps: [
              {
                reasoning: "In situ means 'in place' — the natural habitat.",
                working: "\\text{in situ = in place}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ex situ means 'out of place' — zoos, botanical gardens, seed banks.",
                working: "\\text{ex situ = out of place}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both can be for plants or animals; neither is inherently permanent or temporary.",
                working: "\\text{both types}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** In situ in natural habitat; ex situ outside it",
            commonErrors: ["Reversing the two terms."],
          },
        },
        {
          id: "biosl-u3-biodiversity-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A tropical rainforest is being cleared for palm oil plantations, threatening many species found nowhere else.",
          parts: [
            {
              label: "a",
              prompt: "Identify two threats to biodiversity in this scenario.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why habitat destruction is the most serious threat to species survival.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Suggest one in situ and one ex situ conservation strategy for the threatened species.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one difficulty in conserving biodiversity in a developing country.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biodiversity conservation",
                statement:
                  "Habitat destruction removes resources species need; in situ and ex situ conservation protect species in different ways.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Habitat destruction and loss of endemic species.",
                working: "\\text{habitat loss}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct threats.",
                working: "\\text{2 threats}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Species depend on their habitat for food, shelter and breeding sites.",
                working: "\\text{resources lost}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "When habitat is destroyed, species cannot survive or reproduce, leading to extinction.",
                working: "\\text{extinction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "In situ: establish a protected reserve or national park.",
                working: "\\text{reserve}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Ex situ: seed bank, botanical garden or captive breeding programme.",
                working: "\\text{seed bank/captive}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Difficulty such as poverty, need for land/food production, lack of funding or enforcement.",
                working: "\\text{economic pressures}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Discuss how this conflicts with conservation and possible solutions.",
                working: "\\text{sustainable alternatives}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) habitat destruction, loss of endemics (b) habitat provides essential resources (c) in situ reserve; ex situ seed bank/captive breeding (d) economic pressures vs conservation",
            commonErrors: [
              "In (b), saying species can just 'move elsewhere' — many cannot.",
              "In (d), listing a difficulty without discussing its impact on conservation.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-biodiversity-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an example of genetic diversity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Twenty different bird species living in the same woodland",
              },
              {
                id: "b",
                text: "A forest, a wetland and a coral reef existing in one region",
              },
              {
                id: "c",
                text: "Different alleles for fur colour within a population of wolves",
              },
              {
                id: "d",
                text: "A food web linking producers, consumers and decomposers",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Genetic diversity",
                statement:
                  "Genetic diversity is the variation in alleles within a species' gene pool.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different fur-colour alleles within one species is genetic diversity.",
                working: "\\text{within species}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The other options describe ecosystem or species diversity.",
                working: "\\text{other levels}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Different alleles for fur colour in wolves",
            commonErrors: [
              "Confusing genetic diversity (within species) with species diversity (between species).",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What does species diversity measure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The variety of habitats in a region" },
              {
                id: "b",
                text: "The number and abundance of different species in a community or ecosystem",
              },
              { id: "c", text: "The number of alleles in a single species" },
              { id: "d", text: "The total biomass of all organisms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species diversity",
                statement:
                  "Species diversity = the number and abundance of species in a community.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Species diversity counts how many species are present and how abundant they are.",
                working: "\\text{number + abundance}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Alleles within a species is genetic diversity; habitats are ecosystem diversity.",
                working: "\\text{correct level}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Number and abundance of species",
            commonErrors: [
              "Confusing species diversity with genetic diversity.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q7",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 2,
          stem: "Which is an example of ecosystem diversity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Different colours of flowers within one plant species",
              },
              {
                id: "b",
                text: "The variety of habitats such as forests, wetlands and coral reefs in a region",
              },
              { id: "c", text: "Different feeding roles in a food web" },
              { id: "d", text: "Many species of beetles in a single garden" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ecosystem diversity",
                statement:
                  "Ecosystem diversity is the variety of habitats and ecosystems within a region.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ecosystem diversity refers to different habitat types.",
                working: "\\text{habitat variety}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Flower colours = genetic; beetle count = species diversity.",
                working: "\\text{not other levels}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Variety of habitats in a region",
            commonErrors: [
              "Listing species or alleles instead of habitat types.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Which threat is considered the leading cause of species extinction worldwide?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Climate change" },
              { id: "b", text: "Habitat destruction" },
              { id: "c", text: "Overexploitation such as overfishing" },
              { id: "d", text: "Invasive species" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Threats to biodiversity",
                statement:
                  "Habitat destruction is the leading cause of extinction because it removes the resources species need.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Habitat destruction removes food, shelter and breeding sites.",
                working: "\\text{resources removed}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It affects many species simultaneously across entire ecosystems.",
                working: "\\text{widespread}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Other threats are serious but habitat loss is the primary driver.",
                working: "\\text{leading cause}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Habitat destruction",
            commonErrors: [
              "Ranking climate change or invasive species above habitat loss.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A nature reserve contains $12$ mammal species, $30$ bird species and $8$ reptile species. Enter (a) the total number of species recorded and (b) the percentage of species that are birds.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total species", answer: 50 },
              { label: "(b) Percentage that are birds", answer: 60, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Species diversity",
                statement:
                  "Species richness is measured by counting the number of species present.",
              },
            ],
            steps: [
              {
                reasoning: "Total $= 12 + 30 + 8 = 50$ species.",
                working: "12 + 30 + 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total species $= 50$.",
                working: "50",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Bird percentage $= \\frac{30}{50} \\times 100 = 60\\%$.",
                working: "60\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $50$ (b) $60\\%$",
            commonErrors: [
              "Forgetting to express the bird count as a percentage of the total.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A forest originally covered $10\\,000$ hectares but has been reduced to $2\\,500$ hectares. Enter (a) the percentage of habitat lost, (b) the percentage remaining and (c) the fraction of the original forest that remains.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Percentage lost", answer: 75, unit: "%" },
              { label: "(b) Percentage remaining", answer: 25, unit: "%" },
              { label: "(c) Fraction remaining", answer: 0.25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Habitat loss",
                statement:
                  "Habitat destruction is measured by the area lost relative to the original extent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Area lost $= 10\\,000 - 2\\,500 = 7\\,500$ ha; percentage lost $= \\frac{7500}{10000} \\times 100 = 75\\%$.",
                working: "75\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage remaining $= \\frac{2500}{10000} \\times 100 = 25\\%$.",
                working: "25\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Fraction remaining $= 2500/10000 = 0.25$.",
                working: "0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lost and remaining percentages sum to $100\\%$.",
                working: "75 + 25 = 100\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $75\\%$ (b) $25\\%$ (c) $0.25$",
            commonErrors: [
              "Calculating loss relative to the remaining area instead of the original.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A captive breeding programme starts with $5$ individuals. The population doubles each year. Enter (a) the population after $4$ years and (b) the population after $5$ years.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) After 4 years", answer: 80 },
              { label: "(b) After 5 years", answer: 160 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exponential growth",
                statement:
                  "A population that doubles each time period grows exponentially: $N = N_0 \\times 2^t$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply doubling for each year: $5 \\times 2^4$.",
                working: "5 \\times 2^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After $4$ years $= 5 \\times 16 = 80$.",
                working: "80",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "After $5$ years $= 5 \\times 2^5 = 160$.",
                working: "160",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The population more than doubles in absolute terms each year.",
                working: "160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $80$ (b) $160$",
            commonErrors: [
              "Adding 5 each year (linear) instead of doubling (exponential).",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A zoo breeding programme houses $25$ animals of a rare species, of which $15$ are female. Enter the percentage of the captive population that is female.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage female", answer: 60, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population structure",
                statement:
                  "Sex ratio in a breeding population affects its capacity to produce offspring.",
              },
            ],
            steps: [
              {
                reasoning: "Female fraction $= 15/25 = 0.6$.",
                working: "\\frac{15}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "As a percentage: $0.6 \\times 100 = 60\\%$.",
                working: "60\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60\\%$",
            commonErrors: [
              "Dividing by the wrong total or forgetting the percentage conversion.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Three quadrats in different habitats record $14$, $10$ and $12$ species respectively. Enter (a) the total number of species recorded across all quadrats and (b) the mean number of species per quadrat.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total species", answer: 36 },
              { label: "(b) Mean species per quadrat", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Species richness",
                statement:
                  "Species richness is measured by counting species; the mean gives average richness per sample.",
              },
            ],
            steps: [
              {
                reasoning: "Total $= 14 + 10 + 12 = 36$ species.",
                working: "14 + 10 + 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total $= 36$ species.",
                working: "36",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Mean $= 36/3 = 12$ species per quadrat.",
                working: "\\frac{36}{3} = 12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $36$ (b) $12$",
            commonErrors: [
              "Dividing the total by the wrong number of quadrats.",
            ],
          },
        },
        {
          id: "biosl-u3-biodiversity-q14",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 6,
          stem: "Conservationists must protect a rare frog species found only in one mountain range.",
          parts: [
            {
              label: "a",
              prompt: "Define the term biodiversity hotspot.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State two major threats to biodiversity.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Distinguish between in situ and ex situ conservation, giving one example of each.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Hotspots have high endemism and habitat loss; in situ protects natural habitats, ex situ protects outside them.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A hotspot is a region with many endemic species and significant habitat loss.",
                working: "\\text{endemic + threat}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both features (endemism and threat) are needed for the definition.",
                working: "\\text{both features}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Threats such as habitat destruction, overexploitation, pollution, invasive species or climate change.",
                working: "\\text{any two threats}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Give two correct threats.",
                working: "\\text{2 threats}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "In situ = conservation in the natural habitat (e.g. reserve); ex situ = outside it (e.g. captive breeding).",
                working: "\\text{in place vs out of place}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Give a correct example for each approach.",
                working: "\\text{example each}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) high endemism + habitat loss region (b) e.g. habitat destruction, overexploitation (c) in situ e.g. reserve; ex situ e.g. captive breeding",
            commonErrors: [
              "Defining a hotspot only by species numbers without mentioning endemism and threat.",
            ],
            examinerNote: "M1 A1 for (a), (c); A1 A1 for (b).",
          },
        },
        {
          id: "biosl-u3-biodiversity-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A coral reef contains many species found nowhere else and is threatened by rising sea temperatures and sediment from coastal development.",
          parts: [
            {
              label: "a",
              prompt: "Identify two threats to the reef's biodiversity.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why endemic species are especially vulnerable to local extinction.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Suggest one in situ and one ex situ conservation strategy for the reef.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one sustainable fishing practice that could protect the reef's fish populations.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biodiversity conservation",
                statement:
                  "Endemic species have no alternative populations; in situ and ex situ conservation protect species differently; sustainable practices balance use and protection.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Climate change (warming seas) and pollution/sedimentation from development.",
                working: "\\text{warming + sediment}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct threats.",
                working: "\\text{2 threats}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Endemic species exist only in that location — no backup population elsewhere.",
                working: "\\text{no backup}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "If the local population dies out, the species is extinct globally.",
                working: "\\text{global extinction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "In situ: marine protected area; ex situ: captive breeding or gene bank.",
                working: "\\text{MPA / captive}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Give one correct strategy for each approach.",
                working: "\\text{in situ + ex situ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Practice such as fishing quotas, size limits or seasonal closures.",
                working: "\\text{quotas/closures}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Discuss how it lets fish stocks replenish while still allowing fishing.",
                working: "\\text{sustainable yield}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) warming seas, sediment pollution (b) endemic = no other population, so local loss = global extinction (c) in situ marine reserve; ex situ captive breeding (d) e.g. quotas allowing stocks to replenish",
            commonErrors: [
              "Saying endemic species can 'move elsewhere' — they cannot.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-biodiversity-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why is in situ conservation generally considered preferable to ex situ conservation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It requires no management or funding once established",
              },
              {
                id: "b",
                text: "It is always cheaper than keeping animals in zoos",
              },
              {
                id: "c",
                text: "It protects species in their natural habitat, preserving whole ecosystems and ecosystem services",
              },
              { id: "d", text: "It guarantees species will never go extinct" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "In situ conservation preserves entire ecosystems, their interactions and services, not just individual species.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In situ protects the natural habitat and all its species interactions.",
                working: "\\text{whole ecosystem}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It preserves ecosystem services such as pollination, water purification and climate regulation.",
                working: "\\text{ecosystem services}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It does not guarantee survival and still requires management and funding.",
                working: "\\text{not guaranteed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Protects whole ecosystems and their services",
            commonErrors: ["Claiming in situ is cheaper or maintenance-free."],
          },
        },
      ],
    },
    {
      id: "biosl-u3-impacts",
      title: "Human impacts on the environment",
      skill:
        "Explain climate change, pollution and other human impacts on ecosystems, and evaluate sustainable practices.",
      lesson: {
        sections: [
          {
            heading: "Climate change",
            body: "Human activities — burning fossil fuels, deforestation, intensive agriculture — release **greenhouse gases** such as carbon dioxide and methane. These trap heat in the atmosphere (**enhanced greenhouse effect**), causing global warming. Effects include rising sea levels, more extreme weather, and shifts in species distributions and habitats.",
          },
          {
            heading: "Pollution and habitat loss",
            body: "**Air pollution** from vehicles and industry releases particulates and gases that damage health and ecosystems. **Water pollution** from sewage, fertilisers and industrial waste causes eutrophication and toxicity. **Soil pollution** from pesticides and heavy metals reduces fertility. **Plastic pollution** persists in oceans and harms marine life. Habitat loss from urbanisation and agriculture destroys ecosystems directly.",
          },
          {
            heading: "Sustainable development",
            body: "**Sustainability** means meeting present needs without compromising future generations. Sustainable practices include renewable energy, reforestation, sustainable fishing quotas, reducing waste, organic farming, and protected areas. Evaluation should weigh environmental benefits against economic and social costs — for example, protecting a forest may reduce short-term income but preserve long-term ecosystem services.",
          },
        ],
        keyFormulas: [
          {
            name: "Greenhouse effect",
            statement: "Greenhouse gases trap heat → global warming",
          },
          {
            name: "Eutrophication",
            statement: "Nutrient pollution → algal bloom → oxygen depletion",
          },
          {
            name: "Sustainability",
            statement:
              "Meeting present needs without compromising future generations",
          },
        ],
        workedExample: {
          problem:
            "Explain how burning fossil fuels contributes to climate change.",
          solution:
            "Burning fossil fuels releases carbon dioxide, a greenhouse gas. Increased atmospheric CO₂ enhances the greenhouse effect by trapping more heat, raising global temperatures and causing climate change.",
        },
      },
      questions: [
        {
          id: "biosl-u3-impacts-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the main cause of recent climate change?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Volcanic eruptions releasing ash" },
              { id: "b", text: "Changes in the Earth's orbit" },
              { id: "c", text: "Natural variation in solar output" },
              {
                id: "d",
                text: "Increased release of greenhouse gases from human activities such as burning fossil fuels",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Climate change",
                statement:
                  "Human release of greenhouse gases (CO₂, methane) enhances the greenhouse effect and causes global warming.",
              },
            ],
            steps: [
              {
                reasoning: "Human activities release greenhouse gases.",
                working: "\\text{greenhouse gases}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Natural causes alone cannot explain the recent rapid warming.",
                working: "\\text{human-caused}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Increased greenhouse gases from human activities",
            commonErrors: [
              "Attributing recent climate change solely to natural causes.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is eutrophication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Excess nutrients in water causing algal blooms and oxygen depletion",
              },
              { id: "b", text: "The natural ageing of a lake" },
              { id: "c", text: "The conversion of nitrogen gas to ammonia" },
              { id: "d", text: "The process of fossil fuel formation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eutrophication",
                statement:
                  "Excess nitrate/phosphate → algal bloom → decomposition → oxygen depletion → fish deaths.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Eutrophication is nutrient-driven algal overgrowth.",
                working: "\\text{algal bloom}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Decomposition then depletes oxygen.",
                working: "\\text{O}_2 \\text{ depleted}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Excess nutrients → algal blooms → oxygen depletion",
            commonErrors: ["Confusing eutrophication with natural succession."],
          },
        },
        {
          id: "biosl-u3-impacts-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Explain the enhanced greenhouse effect and its consequences.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Increased greenhouse gases trap more heat, raising global temperatures and causing sea level rise and extreme weather",
              },
              {
                id: "b",
                text: "Greenhouse gases increase photosynthesis, causing oxygen depletion",
              },
              {
                id: "c",
                text: "Greenhouse gases destroy the ozone layer, allowing harmful radiation to reach Earth",
              },
              {
                id: "d",
                text: "Greenhouse gases reflect sunlight back to space, cooling the Earth",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enhanced greenhouse effect",
                statement:
                  "Extra greenhouse gases from human activity trap more outgoing infrared radiation, raising global temperatures.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Greenhouse gases absorb and re-emit infrared radiation.",
                working: "\\text{trap heat}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Increased concentrations enhance this natural effect.",
                working: "\\text{enhanced}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Consequences include warming, sea level rise and more extreme weather.",
                working: "\\text{climate change}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Enhanced greenhouse effect traps heat → climate change",
            commonErrors: [
              "Confusing the greenhouse effect with ozone depletion — they are different processes.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A country plans to clear a large area of tropical forest to build houses and create jobs for a growing population.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify two negative environmental impacts of clearing the forest.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how deforestation contributes to climate change.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Suggest two sustainable alternatives to clearing the forest for housing.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the proposal, weighing the benefits for the population against the environmental costs.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainable development",
                statement:
                  "Balancing economic/social needs against environmental impacts; sustainable alternatives preserve ecosystems.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Impacts such as loss of biodiversity, habitat destruction, soil erosion, increased CO₂.",
                working: "\\text{biodiversity loss}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct impacts.",
                working: "\\text{2 impacts}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Trees absorb CO₂; clearing them removes this carbon sink.",
                working: "\\text{carbon sink lost}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Burning or decay of cleared vegetation releases stored carbon as CO₂, enhancing the greenhouse effect.",
                working: "\\text{CO}_2 \\text{ released}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Alternatives such as building on degraded land, high-density housing, or reforestation elsewhere.",
                working: "\\text{degraded land}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Give two sustainable suggestions.",
                working: "\\text{2 alternatives}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Weigh benefits (housing, jobs) against costs (biodiversity loss, climate change).",
                working: "\\text{benefits vs costs}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Reach a balanced conclusion — e.g. proceed only with mitigation measures.",
                working: "\\text{balanced evaluation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) biodiversity loss, habitat destruction, soil erosion (b) removes carbon sink + releases CO₂ (c) e.g. degraded land, high-density housing (d) balanced judgement weighing jobs/housing vs environmental damage",
            commonErrors: [
              "In (b), saying deforestation 'creates' CO₂ rather than releasing stored carbon and removing a sink.",
              "In (d), giving a one-sided answer without weighing both sides.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-impacts-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which greenhouse gas is released in the largest quantities by burning fossil fuels?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrogen gas" },
              { id: "b", text: "Carbon dioxide" },
              { id: "c", text: "Oxygen" },
              { id: "d", text: "Ozone" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse gases",
                statement:
                  "Burning fossil fuels releases CO₂, a greenhouse gas that traps outgoing infrared radiation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fossil fuels are carbon-based; combustion produces CO₂.",
                working: "\\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Oxygen and nitrogen gas are not greenhouse gases; ozone is not a combustion product.",
                working: "\\text{not GHGs}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Carbon dioxide",
            commonErrors: ["Thinking oxygen is a greenhouse gas — it is not."],
          },
        },
        {
          id: "biosl-u3-impacts-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the natural greenhouse effect?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Greenhouse gases destroy ozone, allowing more radiation to enter",
              },
              {
                id: "b",
                text: "Greenhouse gases trap some outgoing infrared radiation, warming the atmosphere",
              },
              {
                id: "c",
                text: "Greenhouse gases dissolve in the oceans, causing acidification",
              },
              {
                id: "d",
                text: "Greenhouse gases reflect incoming sunlight back to space",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Greenhouse effect",
                statement:
                  "Greenhouse gases absorb and re-emit infrared radiation, trapping heat in the atmosphere.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Greenhouse gases trap outgoing infrared (heat) radiation.",
                working: "\\text{trap IR}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "This natural effect keeps Earth warm enough for life; the enhanced effect causes climate change.",
                working: "\\text{natural warming}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Trapping outgoing infrared radiation",
            commonErrors: [
              "Confusing the greenhouse effect with ozone depletion.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q7",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 2,
          stem: "What is meant by sustainable development?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Meeting the needs of the present without compromising the ability of future generations to meet their own needs",
              },
              {
                id: "b",
                text: "Using resources as quickly as possible for maximum economic growth",
              },
              {
                id: "c",
                text: "Protecting the environment even if it causes unemployment",
              },
              {
                id: "d",
                text: "Replacing all human activity with conservation programmes",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sustainability",
                statement:
                  "Sustainable development balances economic, social and environmental needs across generations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The standard definition covers present needs and future generations.",
                working: "\\text{present + future}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "It does not mean stopping development or ignoring economic needs.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Meeting present needs without compromising future generations",
            commonErrors: [
              "Interpreting sustainability as no development at all.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Which fishing practice is sustainable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Setting quotas and minimum size limits so fish stocks can replenish",
              },
              {
                id: "b",
                text: "Fishing during the breeding season to maximise catch",
              },
              {
                id: "c",
                text: "Using nets with very small mesh to catch every fish",
              },
              {
                id: "d",
                text: "Ignoring catch limits whenever prices are high",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainable use",
                statement:
                  "Sustainable practices allow resources to replenish while still being used.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sustainability means harvesting at a rate the population can replace.",
                working: "\\text{replenish}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Quotas and size limits let juveniles grow and breed.",
                working: "\\text{quotas + size limits}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options overexploit the stock and are unsustainable.",
                working: "\\text{overexploitation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Quotas and minimum size limits",
            commonErrors: [
              "Thinking maximum catch is always best — sustainability requires restraint.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Atmospheric carbon dioxide was about $280$ ppm before the Industrial Revolution and is now about $420$ ppm. Enter (a) the increase in CO₂ concentration and (b) the percentage increase.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Increase in ppm", answer: 140, unit: "ppm" },
              { label: "(b) Percentage increase", answer: 50, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Climate change",
                statement:
                  "Rising atmospheric CO₂ enhances the greenhouse effect and drives global warming.",
              },
            ],
            steps: [
              {
                reasoning: "Increase $= 420 - 280 = 140$ ppm.",
                working: "420 - 280",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increase is $140$ ppm.",
                working: "140 \\text{ ppm}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Percentage increase $= \\frac{140}{280} \\times 100 = 50\\%$.",
                working: "50\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $140$ ppm (b) $50\\%$",
            commonErrors: [
              "Dividing the increase by the final value instead of the original value.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A country emits $50$ million tonnes of CO₂ per year. Its climate target requires a $20\\%$ reduction. Enter (a) the required reduction in emissions, (b) the target emission level and (c) the percentage of the target achieved if the country actually reduces emissions by $8$ million tonnes.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Required reduction",
                answer: 10,
                unit: "million tonnes",
              },
              {
                label: "(b) Target emission level",
                answer: 40,
                unit: "million tonnes",
              },
              {
                label: "(c) Percentage of target achieved",
                answer: 80,
                unit: "%",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Climate policy",
                statement:
                  "Emission targets are calculated as percentage reductions from a baseline.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Required reduction $= 0.2 \\times 50 = 10$ million tonnes.",
                working: "0.2 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Target level $= 50 - 10 = 40$ million tonnes.",
                working: "40",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Achievement $= \\frac{8}{10} \\times 100 = 80\\%$.",
                working: "80\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The country achieved $80\\%$ of its required reduction.",
                working: "80\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $10$ million tonnes (b) $40$ million tonnes (c) $80\\%$",
            commonErrors: [
              "Comparing the 8 million tonne reduction to total emissions rather than to the target reduction.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "About $10$ million tonnes of plastic enter the oceans each year. A cleanup programme removes $2$ million tonnes per year. Enter (a) the mass of plastic remaining in the oceans each year and (b) the percentage of the annual input that is removed.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Plastic remaining",
                answer: 8,
                unit: "million tonnes",
              },
              { label: "(b) Percentage removed", answer: 20, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Plastic pollution",
                statement:
                  "Plastic persists in oceans; removal rates are small compared with inputs.",
              },
            ],
            steps: [
              {
                reasoning: "Remaining $= 10 - 2 = 8$ million tonnes per year.",
                working: "10 - 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass remaining $= 8$ million tonnes.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Percentage removed $= \\frac{2}{10} \\times 100 = 20\\%$.",
                working: "20\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only $20\\%$ of the annual input is removed.",
                working: "20\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $8$ million tonnes (b) $20\\%$",
            commonErrors: [
              "Dividing by the remaining amount instead of the total input.",
            ],
          },
        },
        {
          id: "biosl-u3-impacts-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A reforestation project plants $5000$ trees each year. Enter the total number of trees planted over $6$ years.",
          response: {
            type: "numeric",
            parts: [{ label: "Total trees planted", answer: 30000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reforestation",
                statement:
                  "Reforestation restores carbon sinks and habitats, helping mitigate climate change and habitat loss.",
              },
            ],
            steps: [
              {
                reasoning: "Total $= 5000 \\times 6$.",
                working: "5000 \\times 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total planted $= 30\\,000$ trees.",
                working: "30000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30\\,000$",
            commonErrors: ["Multiplying by the wrong number of years."],
          },
        },
        {
          id: "biosl-u3-impacts-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The nitrate concentration in a river rises from $5$ mg/L to $15$ mg/L due to fertiliser runoff. Enter (a) the absolute increase and (b) the fold increase in concentration.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Absolute increase", answer: 10, unit: "mg/L" },
              { label: "(b) Fold increase", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Nutrient pollution raises nitrate concentrations, triggering algal blooms and oxygen depletion.",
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
                reasoning:
                  "Fold increase $= 15/5 = 3$ times the original concentration.",
                working: "\\frac{15}{5} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The concentration tripled, rising by $10$ mg/L.",
                working: "3\\times",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $10$ mg/L (b) $3$",
            commonErrors: ["Confusing absolute increase with fold increase."],
          },
        },
        {
          id: "biosl-u3-impacts-q14",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 6,
          stem: "Human activities are changing the Earth's climate.",
          parts: [
            {
              label: "a",
              prompt: "Name two greenhouse gases released by human activities.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the enhanced greenhouse effect.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give two consequences of climate change for ecosystems.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Climate change",
                statement:
                  "Human greenhouse gas emissions enhance the natural greenhouse effect, causing warming and ecosystem disruption.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gases such as carbon dioxide, methane, nitrous oxide or water vapour.",
                working: "\\text{CO}_2, CH_4, N_2O",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct greenhouse gases.",
                working: "\\text{2 gases}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Increased concentrations of greenhouse gases trap more outgoing infrared radiation.",
                working: "\\text{more heat trapped}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This enhances the natural greenhouse effect, raising global temperatures.",
                working: "\\text{enhanced effect}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Consequences such as sea level rise, extreme weather, species range shifts or habitat loss.",
                working: "\\text{any two}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Give two correct ecosystem consequences.",
                working: "\\text{2 consequences}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) e.g. CO₂, methane (b) extra GHGs trap more heat → enhanced greenhouse effect (c) e.g. sea level rise, species range shifts",
            commonErrors: ["Listing oxygen or nitrogen as greenhouse gases."],
            examinerNote: "A1 A1 for (a), (c); M1 A1 for (b).",
          },
        },
        {
          id: "biosl-u3-impacts-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A government proposes replacing a coal-fired power station with a wind farm to generate electricity.",
          parts: [
            {
              label: "a",
              prompt:
                "Give two environmental benefits of wind power over coal.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Give two drawbacks or challenges of wind power.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how burning coal contributes to climate change.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate whether the wind farm is a sustainable alternative.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainable development",
                statement:
                  "Renewable energy reduces greenhouse gas emissions but has costs; evaluation weighs environmental benefits against practical drawbacks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Benefits such as no CO₂ emissions during generation and no air pollution.",
                working: "\\text{no emissions}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct benefits.",
                working: "\\text{2 benefits}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Drawbacks such as intermittency (no wind = no power), high initial cost or bird/bat collisions.",
                working: "\\text{intermittency/cost}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Give two correct drawbacks.",
                working: "\\text{2 drawbacks}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Coal combustion releases CO₂, a greenhouse gas.",
                working: "\\text{CO}_2 \\text{ released}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Increased atmospheric CO₂ enhances the greenhouse effect and warms the climate.",
                working: "\\text{greenhouse effect}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Weigh reduced emissions against intermittency and cost.",
                working: "\\text{benefits vs costs}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Reach a balanced judgement — wind is more sustainable overall despite drawbacks.",
                working: "\\text{balanced judgement}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) no CO₂ emissions, no air pollution (b) intermittent supply, high initial cost (c) coal combustion releases CO₂ → enhanced greenhouse effect (d) sustainable overall — clean energy outweighs drawbacks",
            commonErrors: [
              "Listing only benefits or only drawbacks in (d) without weighing both sides.",
            ],
            examinerNote: "A1 A1 for (a), (b); M1 A1 for (c), (d).",
          },
        },
        {
          id: "biosl-u3-impacts-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which statement best describes sustainable development?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Prioritising conservation over all human welfare needs",
              },
              {
                id: "b",
                text: "Maximising economic growth regardless of environmental damage",
              },
              {
                id: "c",
                text: "Stopping all use of natural resources immediately",
              },
              {
                id: "d",
                text: "Balancing economic, social and environmental needs so future generations can also meet their needs",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainable development",
                statement:
                  "Sustainability integrates economic, social and environmental dimensions across generations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sustainable development balances all three pillars of sustainability.",
                working: "\\text{economic + social + environmental}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It considers the needs of future generations, not just the present.",
                working: "\\text{intergenerational}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It does not require stopping resource use or ignoring human welfare.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Balancing economic, social and environmental needs",
            commonErrors: [
              "Thinking sustainability means no development — it means sustainable development.",
            ],
          },
        },
      ],
    },
  ],
};
