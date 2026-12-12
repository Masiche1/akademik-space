import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "edialbio-u3-lesson-3-1",
  code: "3-1",
  title: "Classification and Biodiversity",
  goal: "I CAN describe classification systems, biodiversity measures and evolutionary relationships.",
  standards: ["IB3 Biodiversity, evolution and disease", "Classification"],
  vocabulary: [
    {
      term: "Taxonomy",
      definition:
        "Science of naming and classifying organisms (Kingdom → Species).",
    },
    {
      term: "Binomial nomenclature",
      definition: "Two-part Latin name: genus + species (Homo sapiens).",
    },
    {
      term: "Biodiversity",
      definition:
        "Variety of life — species richness, genetic diversity, habitat diversity.",
    },
    {
      term: "Phylogeny",
      definition: "Evolutionary history/relationships between organisms.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u3-classification",
      title: "Classification and species",
      skill:
        "Describe taxonomic ranks, binomial nomenclature and species concepts.",
      lesson: {
        sections: [
          {
            heading: "Taxonomic hierarchy",
            figure: acctTable(
              ["Rank", "Human example"],
              [
                ["Kingdom", "Animalia"],
                ["Phylum", "Chordata"],
                ["Class", "Mammalia"],
                ["Order", "Primates"],
                ["Family", "Hominidae"],
                ["Genus", "Homo"],
                ["Species", "sapiens"],
              ],
              { title: "The taxonomic hierarchy", caption: "Kingdom → Species, nested groups" },
            ),
            body: "Kingdom → Phylum → Class → Order → Family → Genus → Species. Each level groups organisms by shared features. Modern systems use DNA evidence (cladistics). Five/six kingdoms: animals, plants, fungi, protists, prokaryotes (and sometimes archaea separately).",
          },
          {
            heading: "Binomial nomenclature",
            figure: acctTable(
              ["Name type", "Example", "Problem / advantage"],
              [
                ["Common name", "\"bare-faced curassow\" / regional names", "Varies by language and region — ambiguous"],
                ["Binomial name", "$Homo\\ sapiens$", "Universal, unambiguous, shows relatedness"],
              ],
              { title: "Common names vs binomial names", caption: "Linnaean binomial system" },
            ),
            body: "Linnaean system: genus (capitalised) + species (lowercase), italicised/binary. Homo sapiens. Advantages: universal, unambiguous, shows relatedness — species in same genus closely related.",
          },
          {
            heading: "Species concept",
            figure: compareTables(
              {
                title: "Biological species concept",
                columns: ["Criterion", "Biological concept"],
                rows: [
                  ["Definition", "Interbreed → fertile offspring"],
                  ["Works for", "Sexually reproducing organisms"],
                  ["Fails for", "Asexual organisms, fossils"],
                ],
              },
              {
                title: "Alternative concepts",
                columns: ["Concept", "Basis"],
                rows: [
                  ["Morphological", "Physical structure similarity"],
                  ["Genetic", "DNA sequence similarity"],
                  ["Ecological", "Niche / role in ecosystem"],
                ],
              },
              { caption: "Ways of defining a species" },
            ),
            body: "Biological species: group of organisms that can interbreed to produce fertile offspring. Asexual organisms, fossils can't be classified this way → alternative concepts (morphological, genetic).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is binomial nomenclature better than common names?",
          figure: acctTable(
            ["Naming system", "Example", "Weakness / strength"],
            [
              ["Common name", "\"sea bream\" used for many fish", "Ambiguous — different species share names"],
              ["Binomial", "$Sparus\\ aurata$", "One name per species, worldwide"],
            ],
            { title: "Naming comparison", caption: "Universal scientific names avoid ambiguity" },
          ),
          solution:
            "Common names vary by region/language and can be ambiguous; binomial names are universal and standardised.",
        },
      },
      questions: [
        {
          id: "edialbio-class-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the correct order of taxonomic ranks (largest to smallest)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Order, Class, Phylum" },
              { id: "b", text: "Species, Genus, Family, Order" },
              { id: "c", text: "Genus, Species, Kingdom" },
              {
                id: "d",
                text: "Kingdom, Phylum, Class, Order, Family, Genus, Species",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Taxonomy",
                statement: "Kingdom→Species hierarchy.",
              },
            ],
            steps: [
              {
                reasoning: "Standard Linnaean order.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Kingdom→Species",
          },
        },
        {
          id: "edialbio-class-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State two advantages of binomial nomenclature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial",
                statement: "Genus + species, universal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Universal — same name worldwide regardless of language.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Unambiguous — avoids confusion of common names.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Shows relatedness — same genus = closely related.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Universal, unambiguous, shows relatedness",
            commonErrors: ["Saying it describes appearance."],
          },
        },
        {
          id: "edialbio-class-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Define the biological species concept and state one limitation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species",
                statement: "Interbreed → fertile offspring.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Species: organisms that can interbreed producing fertile offspring.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Limitation: asexual organisms don't interbreed — can't apply.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Also can't apply to fossils or extinct species.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Fertile offspring; fails for asexual/fossils",
            commonErrors: ["Saying hybrids prove species."],
          },
        },
        {
          id: "edialbio-class-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the Linnaean classification system.",
          figure: acctTable(
            ["Rank", "What it groups"],
            [
              ["Kingdom", "Broadest group — e.g. animals, plants"],
              ["Phylum", "Body plan — e.g. Chordata"],
              ["Class", "e.g. Mammalia"],
              ["Order", "e.g. Primates"],
              ["Family", "e.g. Hominidae"],
              ["Genus", "e.g. Homo"],
              ["Species", "Most specific — e.g. sapiens"],
            ],
            { title: "Linnaean ranks", caption: "Nested hierarchy from kingdom to species" },
          ),
          parts: [
            { label: "a", prompt: "Name the hierarchical ranks.", marks: 3 },
            { label: "b", prompt: "Explain binomial nomenclature.", marks: 3 },
            {
              label: "c",
              prompt: "Give one advantage over earlier systems.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Linnaeus",
                statement: "Nested hierarchy + binomial names.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Kingdom, Phylum, Class, Order, Family, Genus, Species.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each level nested within previous.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Species most specific.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Genus + species, italicised, genus capitalised.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "E.g. Homo sapiens.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Universal scientific name.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Earlier systems used long descriptive names (polynomial).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Binomial is shorter, clearer, unambiguous.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Easier to learn and communicate.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "7 ranks; genus+species; unambiguous",
            commonErrors: ["Wrong order of ranks."],
          },
        },
      ],
    },
    {
      id: "edialbio-u3-biodiversity",
      title: "Biodiversity and conservation",
      skill:
        "Explain measures of biodiversity, threats and conservation strategies.",
      lesson: {
        sections: [
          {
            heading: "Measures of biodiversity",
            figure: acctTable(
              ["Measure", "What it describes", "Example"],
              [
                ["Species richness", "Number of different species", "24 species in a quadrat"],
                ["Species evenness", "Relative abundance of each species", "Equal vs dominated counts"],
                ["Genetic diversity", "Variation within a species", "Different alleles in a population"],
                ["Habitat diversity", "Range of habitats in an area", "Forest + wetland + meadow"],
              ],
              { title: "Measures of biodiversity", caption: "Richness + evenness + genetics + habitats" },
            ),
            body: "Species richness (number of species), species evenness (relative abundance), genetic diversity (within species), habitat diversity. Simpson's index combines richness and evenness. High biodiversity → ecosystem stability and services.",
          },
          {
            heading: "Threats",
            figure: processFigure(
              [
                { title: "Habitat loss", subtitle: "deforestation, urbanisation", icon: "x-circle" },
                { title: "Populations decline", subtitle: "food, shelter, breeding lost", icon: "arrow-right" },
                { title: "Fragmentation", subtitle: "isolated populations, inbreeding", icon: "git-branch" },
                { title: "Extinction", subtitle: "rate far above background", icon: "x-circle" },
              ],
              { layout: "row", caption: "How habitat destruction drives extinction" },
            ),
            body: "Habitat loss/destruction (deforestation, urbanisation), pollution, overexploitation (hunting/fishing), invasive species, climate change. Causes extinction — current rate far exceeds natural background rate.",
          },
          {
            heading: "Conservation",
            figure: compareTables(
              {
                title: "In situ conservation",
                columns: ["Aspect", "In situ"],
                rows: [
                  ["Where", "Natural habitat"],
                  ["Examples", "National parks, nature reserves"],
                  ["Advantage", "Protects whole ecosystem"],
                ],
              },
              {
                title: "Ex situ conservation",
                columns: ["Aspect", "Ex situ"],
                rows: [
                  ["Where", "Outside natural habitat"],
                  ["Examples", "Zoos, botanical gardens, seed banks"],
                  ["Advantage", "Insurance / captive breeding"],
                ],
              },
              { caption: "In situ vs ex situ conservation" },
            ),
            body: "In situ: protected areas (national parks, reserves), sustainable management. Ex situ: zoos, botanical gardens, seed banks, captive breeding. CITES regulates trade; IUCN Red List assesses threat. Sustainable development balances human needs and conservation.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "Biodiversity = richness + evenness + genetic diversity",
          },
        ],
        workedExample: {
          problem:
            "Why is high biodiversity important for ecosystem stability?",
          figure: acctTable(
            ["Ecosystem", "Species richness", "Response to disturbance"],
            [
              ["High biodiversity (e.g. rainforest)", "High", "Some species survive; overlapping roles provide redundancy"],
              ["Low biodiversity (e.g. monoculture)", "Low", "One pest/disease can collapse the system"],
            ],
            { title: "Biodiversity and stability", caption: "More species → greater resilience" },
          ),
          solution:
            "More species → greater chance some survive disturbance; different species perform overlapping roles → redundancy; more genetic diversity → adaptation to change.",
        },
      },
      questions: [
        {
          id: "edialbio-bio-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is NOT a measure of biodiversity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Species richness" },
              { id: "b", text: "Population density" },
              { id: "c", text: "Habitat diversity" },
              { id: "d", text: "Genetic diversity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Biodiversity",
                statement: "Richness, evenness, genetic, habitat.",
              },
            ],
            steps: [
              {
                reasoning: "Density isn't a biodiversity measure.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Population density",
          },
        },
        {
          id: "edialbio-bio-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between in situ and ex situ conservation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conservation",
                statement: "In situ=natural habitat; ex situ=outside.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In situ: protect in natural habitat — national parks, reserves.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Ex situ: outside natural habitat — zoos, botanical gardens, seed banks.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "In situ preferred — maintains whole ecosystem.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "In situ: protected areas; ex situ: zoos/seed banks",
            commonErrors: ["Reversing the terms."],
          },
        },
        {
          id: "edialbio-bio-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how habitat destruction leads to loss of biodiversity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Habitat loss",
                statement: "Remove habitat → species decline.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Deforestation/urbanisation removes habitat completely.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Species lose food, shelter, breeding sites → populations decline.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Habitat fragmentation isolates populations → reduced gene flow, inbreeding.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Extinction follows if populations can't recover.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Habitat loss → population decline → extinction",
            commonErrors: ["Only mentioning direct killing."],
          },
        },
        {
          id: "edialbio-bio-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Discuss strategies for conserving biodiversity.",
          figure: compareTables(
            {
              title: "In situ",
              columns: ["Strategy", "Example"],
              rows: [
                ["Protected areas", "National parks, reserves"],
                ["Sustainable management", "Forestry, fisheries quotas"],
                ["Corridors", "Wildlife corridors linking habitats"],
              ],
            },
            {
              title: "Ex situ",
              columns: ["Strategy", "Example"],
              rows: [
                ["Living collections", "Zoos, botanical gardens"],
                ["Gene banks", "Seed banks, sperm/egg banks"],
                ["Captive breeding", "Release programmes"],
              ],
            },
            { caption: "Conservation strategies" },
          ),
          parts: [
            { label: "a", prompt: "In situ methods.", marks: 3 },
            { label: "b", prompt: "Ex situ methods.", marks: 3 },
            { label: "c", prompt: "International agreements.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "Protected areas + captive programmes + laws.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "National parks, nature reserves, wildlife corridors.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Sustainable management of forests/fisheries.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Maintains whole ecosystem.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Zoos, botanical gardens, aquaria.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Seed banks, gene banks, captive breeding.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Insurance against extinction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "CITES: regulates international trade in endangered species.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "IUCN Red List: assesses extinction risk.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Convention on Biological Diversity: global framework.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Sustainable development balances needs.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "In situ + ex situ + international agreements",
            commonErrors: ["Only zoos without habitat protection."],
          },
        },
        {
          id: "edialbio-bio-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two 1 m² quadrats were sampled in a meadow. The table shows the number of individuals of each plant species found. (a) State which quadrat has the greater species richness and which has the greater species evenness, justifying both answers with the data. (b) Explain why evenness matters when comparing the biodiversity of the two quadrats.",
          figure: acctTable(
            ["Species", "Quadrat P count", "Quadrat Q count"],
            [
              ["Grass", "40", "38"],
              ["Clover", "35", "30"],
              ["Daisy", "25", "4"],
              ["Buttercup", "22", "3"],
              ["Yarrow", "18", "25"],
            ],
            { title: "Plant species counts in two quadrats", caption: "1 m² quadrats, meadow habitat" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biodiversity measures",
                statement: "Richness = number of species; evenness = how equally individuals are distributed among species.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both quadrats have 5 species, so richness is equal (5 each).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Quadrat P is more even: counts range 18–40 with no dominant species; Quadrat Q is dominated by grass and clover (68 of 100) with daisy and buttercup rare (4 and 3).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evenness matters because two communities can have the same richness but very different stability — a dominant species makes the community vulnerable if that species fails.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conclude: P has higher effective biodiversity despite equal richness.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Equal richness (5); P is more even → higher biodiversity; evenness affects stability",
            commonErrors: ["Claiming Q is more diverse because one species is very abundant."],
          },
        },
      ],
    },
  ],
};
