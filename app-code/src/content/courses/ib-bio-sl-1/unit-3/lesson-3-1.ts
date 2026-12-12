import type { Lesson } from "../../../types.ts";
import { acctTable, processFigure } from "../figures.ts";

export const lesson31: Lesson = {
  id: "biosl-u3-lesson-3-1",
  code: "3-1",
  title: "Unity and Diversity of Life",
  goal: "I CAN classify organisms using the taxonomic hierarchy and binomial nomenclature, use dichotomous keys, and explain the evidence for evolution by natural selection.",
  standards: ["Paper 1", "Paper 2", "Topic C.1"],
  vocabulary: [
    {
      term: "Classification",
      definition:
        "The scientific grouping of organisms into taxa (kingdom, phylum, class, order, family, genus, species) based on shared characteristics and evolutionary relationships.",
    },
    {
      term: "Binomial nomenclature",
      definition:
        "The two-part scientific name *Genus species*, with the genus capitalised and both names italicised.",
    },
    {
      term: "Dichotomous key",
      definition:
        "A tool that identifies organisms by leading the user through a series of paired either/or statements.",
    },
    {
      term: "Species",
      definition:
        "A group of organisms that can interbreed to produce fertile offspring.",
    },
    {
      term: "Natural selection",
      definition:
        "The process by which individuals with advantageous inherited traits are more likely to survive and reproduce, changing allele frequencies over generations.",
    },
    {
      term: "Speciation",
      definition:
        "The formation of new species, typically when populations become isolated and can no longer interbreed.",
    },
  ],
  concepts: [
    {
      id: "biosl-u3-classification",
      title: "Classification",
      skill:
        "Use the taxonomic hierarchy, binomial names and dichotomous keys to identify and group organisms.",
      lesson: {
        sections: [
          {
            heading: "The taxonomic hierarchy",
            figure: acctTable(
              ["Rank", "Taxon", "Example (*Homo sapiens*)"],
              [
                ["1", "Kingdom", "Animalia"],
                ["2", "Phylum", "Chordata"],
                ["3", "Class", "Mammalia"],
                ["4", "Order", "Primates"],
                ["5", "Family", "Hominidae"],
                ["6", "Genus", "Homo"],
                ["7", "Species", "sapiens"],
              ],
              {
                title: "The seven taxonomic ranks",
                caption:
                  "Each rank is more specific; shared ranks indicate closer evolutionary relationships.",
              },
            ),
            body: "Organisms are classified into nested groups: **kingdom → phylum → class → order → family → genus → species**. Each level is more specific; organisms in the same genus are more closely related than those sharing only a family or order. The hierarchy reflects evolutionary relationships — organisms sharing a recent common ancestor are grouped together.",
          },
          {
            heading: "Binomial nomenclature",
            figure: acctTable(
              ["Part of name", "Rule", "Example"],
              [
                ["Genus", "Capitalised, italicised", "Homo"],
                ["Species", "Lowercase, italicised", "sapiens"],
                ["Full binomial", "Genus + species, unique", "Homo sapiens"],
              ],
              {
                title: "Rules of binomial nomenclature",
                caption:
                  "Every species has a unique two-part Latinised name.",
              },
            ),
            body: "Each species has a unique two-part name: the **genus** (capitalised) and the **species** (lowercase), both italicised — e.g. *Homo sapiens*, *Panthera tigris*. This system avoids the confusion of common names, which vary between languages and regions.",
          },
          {
            heading: "Dichotomous keys",
            figure: processFigure(
              [
                {
                  title: "Couplet 1",
                  subtitle: "two contrasting statements",
                  icon: "book-open",
                },
                {
                  title: "Choose the match",
                  subtitle: "follow the numbered lead",
                  icon: "arrow-right",
                },
                {
                  title: "Next couplet",
                  subtitle: "repeat until a name",
                  icon: "repeat",
                },
                {
                  title: "Identification",
                  subtitle: "specimen named",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "A dichotomous key is used by answering paired statements in sequence.",
              },
            ),
            body: "A dichotomous key identifies an unknown organism through paired statements. At each step, choose the description that matches the specimen; this leads to the next pair of statements until a name is reached. Always start at the first couplet and follow the numbering carefully. Keys are based on observable features such as presence of wings, number of legs or type of skeleton.",
          },
        ],
        keyFormulas: [
          {
            name: "Hierarchy",
            statement:
              "Kingdom → Phylum → Class → Order → Family → Genus → Species",
          },
          {
            name: "Binomial name",
            statement: "*Genus species* — genus capitalised, italicised",
          },
          {
            name: "Key use",
            statement: "Answer paired statements in sequence from couplet 1",
          },
        ],
        workedExample: {
          problem:
            "A key states: 1a has wings → 2; 1b no wings → 3; 2a one pair of wings → 4; 2b two pairs → 5. Identify an insect with one pair of wings.",
          figure: acctTable(
            ["Couplet", "Statement", "Outcome for the insect"],
            [
              ["1", "has wings (1a)", "Go to couplet 2"],
              ["2", "one pair of wings (2a)", "Go to couplet 4"],
              ["4", "identification", "Named"],
            ],
            {
              caption: "Following the key from couplet 1 to the identification.",
            },
          ),
          solution:
            "Start at 1: the insect has wings, so follow 1a to couplet 2. It has one pair of wings, so follow 2a to couplet 4, which gives the identification.",
        },
      },
      questions: [
        {
          id: "biosl-u3-classification-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the name *Felis catus*, what does *Felis* represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The species" },
              { id: "b", text: "The kingdom" },
              { id: "c", text: "The family" },
              { id: "d", text: "The genus" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial nomenclature",
                statement:
                  "The first part of a binomial name is the genus (capitalised); the second is the species (lowercase).",
              },
            ],
            steps: [
              {
                reasoning: "*Felis* is the genus; *catus* is the species.",
                working: "\\text{genus}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Genus is capitalised and comes first.",
                working: "\\text{capitalised, first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The genus",
            commonErrors: [
              "Thinking the first name is the species — the genus comes first.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which is the correct order of classification levels from broadest to most specific?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Phylum, Kingdom, Class, Order, Family, Genus, Species",
              },
              {
                id: "b",
                text: "Kingdom, Phylum, Class, Order, Family, Genus, Species",
              },
              {
                id: "c",
                text: "Species, Genus, Family, Order, Class, Phylum, Kingdom",
              },
              {
                id: "d",
                text: "Kingdom, Class, Phylum, Order, Family, Genus, Species",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Taxonomic hierarchy",
                statement:
                  "Kingdom is the broadest level; species is the most specific.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The standard order is kingdom → phylum → class → order → family → genus → species.",
                working: "K\\to P\\to C\\to O\\to F\\to G\\to S",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Each level is nested within the one before it.",
                working: "\\text{nested groups}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Kingdom → Phylum → Class → Order → Family → Genus → Species",
            commonErrors: ["Reversing the order or swapping phylum and class."],
          },
        },
        {
          id: "biosl-u3-classification-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A dichotomous key for insects reads: 1a wings present → 2; 1b no wings → 3; 2a one pair of wings → 4; 2b two pairs of wings → 5; 3a six legs → ant; 3b ten legs → spider. What is a wingless insect with six legs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ant" },
              { id: "b", text: "Butterfly" },
              { id: "c", text: "Housefly" },
              { id: "d", text: "Spider" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Using a dichotomous key",
                statement:
                  "Follow paired statements in sequence; each choice leads to the next couplet.",
              },
            ],
            steps: [
              {
                reasoning: "No wings → statement 1b → couplet 3.",
                working: "1b",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Six legs → statement 3a → ant.",
                working: "3a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Spiders have eight legs and are not insects.",
                working: "\\text{ant}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Ant",
            commonErrors: [
              "Choosing spider — spiders have eight legs, not six.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Four organisms are studied: *Panthera leo* (lion), *Panthera tigris* (tiger), *Felis catus* (domestic cat) and *Canis lupus* (wolf).",
          parts: [
            {
              label: "a",
              prompt: "Which two organisms share the same genus?",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain which organisms are most closely related and why.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Construct a simple classification tree for the four organisms.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one reason why scientists use binomial names rather than common names.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Shared genus or family indicates closer evolutionary relationship; binomial names are universal and unambiguous.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "*Panthera leo* and *Panthera tigris* share the genus *Panthera*.",
                working: "leo, tigris",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Both are correctly identified.",
                working: "\\text{same genus}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Lion and tiger share genus *Panthera* — a more recent common ancestor than those sharing only family.",
                working: "\\text{shared genus}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Cat (*Felis*) shares family Felidae with *Panthera* but not genus; wolf is in a different family (Canidae).",
                working: "\\text{Felidae vs Canidae}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Tree shows Carnivora splitting into Felidae (*Panthera*: leo, tigris; *Felis*: catus) and Canidae (*Canis*: lupus).",
                working: "\\text{Felidae/Canidae}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "All four organisms placed correctly in the tree.",
                working: "\\text{complete tree}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Common names vary between languages and regions and can be ambiguous.",
                working: "\\text{ambiguous common names}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Binomial names are universal, unique and internationally recognised.",
                working: "\\text{universal, unique}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) lion and tiger — genus Panthera (b) lion/tiger most closely related (shared genus); cat shares family; wolf different family (c) tree with Felidae and Canidae (d) binomial names are universal and unambiguous",
            commonErrors: [
              "In (b), saying all four are equally related — hierarchy shows degrees of relatedness.",
              "In (d), saying binomial names are 'easier to remember' — the key is universality.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-classification-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "*Panthera leo* (lion) and *Panthera tigris* (tiger) share the same genus. Which statement about their classification is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They belong to different families" },
              {
                id: "b",
                text: "They are the same species because they share a genus",
              },
              {
                id: "c",
                text: "They are more closely related to each other than either is to a wolf (*Canis lupus*)",
              },
              {
                id: "d",
                text: "They are unrelated because they cannot interbreed",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Organisms sharing a more recent common ancestor are grouped more closely; shared genus indicates closer relatedness than shared family.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same genus (*Panthera*) means a more recent common ancestor than sharing only family or order.",
                working: "\\text{shared genus}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The wolf is in a different family (Canidae), so lion and tiger are more closely related to each other.",
                working: "\\text{Felidae vs Canidae}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Lion and tiger share a genus, so are more closely related than either is to a wolf",
            commonErrors: [
              "Thinking shared genus means the same species — different species names mean different species.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The taxonomic hierarchy is: kingdom, phylum, class, order, family, genus, species. Enter (a) the total number of levels and (b) the number of levels more specific than family.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total levels", answer: 7 },
              { label: "(b) Levels below family", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Taxonomic hierarchy",
                statement:
                  "Kingdom → Phylum → Class → Order → Family → Genus → Species — seven nested levels.",
              },
            ],
            steps: [
              {
                reasoning: "Count the levels from kingdom to species.",
                working: "K,P,C,O,F,G,S = 7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Below family are genus and species only — two levels.",
                working: "\\text{genus, species}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $7$ (b) $2$",
            commonErrors: [
              "Counting kingdom twice or forgetting species as a level.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which is the correct way to write the scientific name of the domestic cat?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "*Felis catus* — genus capitalised, both names italicised",
              },
              { id: "b", text: "FELIS CATUS" },
              { id: "c", text: "Felis Catus" },
              { id: "d", text: "felis catus" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Binomial nomenclature",
                statement:
                  "The genus is capitalised, the species is lowercase, and both are italicised (or underlined).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Genus *Felis* is capitalised; species *catus* is lowercase.",
                working: "\\text{capitalised genus}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both parts are italicised in print.",
                working: "\\textit{Felis catus}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** *Felis catus* — genus capitalised, both italicised",
            commonErrors: ["Capitalising both words or failing to italicise."],
          },
        },
        {
          id: "biosl-u3-classification-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A key for fish reads: 1a body covered in scales → 2; 1b no scales → 3; 2a fins present → 4; 2b no fins → 5; 3a gills present → 6; 3b no gills → 7. An unknown specimen has no scales but does have gills. At which couplet is it first identified?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Couplet 7, via statement 3b" },
              { id: "b", text: "Couplet 6, via statement 3a" },
              { id: "c", text: "Couplet 2, via statement 2a" },
              { id: "d", text: "Couplet 3, via statement 1b" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Using a dichotomous key",
                statement:
                  "Start at couplet 1 and follow the matching statement; each choice leads to the next couplet.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No scales matches statement 1b, which leads to couplet 3.",
                working: "1b \\to 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At couplet 3, gills are present, matching 3a and leading to couplet 6.",
                working: "3a \\to 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The specimen is identified at couplet 6; couplet 3 is reached first via 1b.",
                working: "\\text{couplet 3 first}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Couplet 3, via statement 1b",
            commonErrors: [
              "Choosing couplet 6 — that is reached second; the question asks where it is first identified after couplet 1.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A classification exercise groups organisms into 4 families, each containing 3 genera, and each genus contains 2 species. Enter (a) the total number of genera, (b) the total number of species, and (c) the number of species per family.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total genera", answer: 12 },
              { label: "(b) Total species", answer: 24 },
              { label: "(c) Species per family", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Taxonomic hierarchy",
                statement:
                  "Each level contains multiple members of the level below: families contain genera, genera contain species.",
              },
            ],
            steps: [
              {
                reasoning: "Genera = $4 \\times 3 = 12$.",
                working: "4 \\times 3 = 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Species = $12 \\times 2 = 24$ (or $4 \\times 3 \\times 2$).",
                working: "12 \\times 2 = 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each family has $3 \\times 2 = 6$ species.",
                working: "3 \\times 2 = 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $12$ (b) $24$ (c) $6$",
            commonErrors: ["Forgetting to multiply by the number of families."],
          },
        },
        {
          id: "biosl-u3-classification-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which organism is most likely to be in the same order as a lion (*Panthera leo*)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oak tree — both are multicellular" },
              { id: "b", text: "Mushroom — both are decomposers" },
              {
                id: "c",
                text: "Domestic cat (*Felis catus*) — both are carnivores in order Carnivora",
              },
              { id: "d", text: "Earthworm — both are invertebrates" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Organisms sharing an order share a more recent common ancestor than those sharing only a kingdom or broad features.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lions and domestic cats both belong to order Carnivora.",
                working: "\\text{Carnivora}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options share only very broad features, not order-level classification.",
                working: "\\text{broad features only}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Domestic cat — both in order Carnivora",
            commonErrors: [
              "Choosing based on habitat or diet rather than taxonomic relatedness.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "When using a dichotomous key, a specimen appears to match both statements in a couplet. What does this indicate?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Either statement can be chosen — both lead to the same result",
              },
              {
                id: "b",
                text: "The specimen is atypical or the key is poorly constructed, since each specimen should match only one statement",
              },
              {
                id: "c",
                text: "The specimen belongs to two different species",
              },
              { id: "d", text: "The key should be abandoned immediately" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Using a dichotomous key",
                statement:
                  "A well-constructed key gives exactly one matching statement per couplet for any normal specimen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A valid key is constructed so each specimen matches only one of the paired statements.",
                working: "\\text{one match only}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Matching both suggests an atypical specimen or a flaw in the key.",
                working: "\\text{atypical/flawed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Specimen is atypical or the key is flawed",
            commonErrors: [
              "Choosing arbitrarily — that can lead to a wrong identification.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A survey records 60 species of beetle in a forest, distributed equally across 6 families; each family has 5 genera; each genus has 2 species. Enter (a) the total number of families, (b) the total number of genera, (c) the number of species per family, and (d) the number of species per genus.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Families", answer: 6 },
              { label: "(b) Total genera", answer: 30 },
              { label: "(c) Species per family", answer: 10 },
              { label: "(d) Species per genus", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Taxonomic hierarchy",
                statement:
                  "Each taxonomic level contains several members of the next level down.",
              },
            ],
            steps: [
              {
                reasoning: "Families are given as 6.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Genera = $6 \\times 5 = 30$.",
                working: "6 \\times 5 = 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Species per family = $5 \\times 2 = 10$.",
                working: "5 \\times 2 = 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Species per genus = 2 (given).",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6$ (b) $30$ (c) $10$ (d) $2$",
            commonErrors: [
              "Multiplying all numbers together instead of following the hierarchy.",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An island has 200 recorded species, of which 60 are endemic (found nowhere else). Enter (a) the percentage of species that are endemic, (b) the number of non-endemic species, and (c) the number of endemic species per 10 non-endemic species.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Endemic (%)", answer: 30, unit: "%" },
              { label: "(b) Non-endemic species", answer: 140 },
              {
                label: "(c) Endemic per 10 non-endemic",
                answer: 4.29,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endemism",
                statement:
                  "Endemic species are restricted to one region; high endemism makes a region a conservation priority.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Endemic percentage = $\\frac{60}{200} \\times 100 = 30\\%$.",
                working: "\\frac{60}{200} \\times 100 = 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Non-endemic = $200 - 60 = 140$.",
                working: "200 - 60 = 140",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ratio = $\\frac{60}{140} \\times 10 \\approx 4.29$ endemic per 10 non-endemic.",
                working: "\\frac{60}{140} \\times 10 \\approx 4.29",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $30\\%$ (b) $140$ (c) $4.29$",
            commonErrors: [
              "Using 200 instead of 140 as the denominator for part (c).",
            ],
          },
        },
        {
          id: "biosl-u3-classification-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A genus contains 3 species, and a family contains 4 genera with equal numbers of species. Enter (a) the number of species in the family and (b) the number of species in two such families.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Species in family", answer: 12 },
              { label: "(b) Species in two families", answer: 24 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Taxonomic hierarchy",
                statement: "Families contain genera; genera contain species.",
              },
            ],
            steps: [
              {
                reasoning: "Species per family = $4 \\times 3 = 12$.",
                working: "4 \\times 3 = 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two families = $2 \\times 12 = 24$ species.",
                working: "2 \\times 12 = 24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $12$ (b) $24$",
            commonErrors: ["Adding 4 + 3 instead of multiplying."],
          },
        },
        {
          id: "biosl-u3-classification-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student uses a dichotomous key to identify five unknown specimens collected from a pond.",
          parts: [
            {
              label: "a",
              prompt: "State two rules for using a dichotomous key correctly.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why dichotomous keys use paired either/or statements.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "At couplet 1 a specimen matches both statements. Describe what this means and what the student should do.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one advantage and one disadvantage of identifying specimens with a key compared with direct comparison to named reference specimens.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dichotomous keys",
                statement:
                  "Keys are used by answering paired statements in sequence from couplet 1; each statement leads to the next couplet or a name.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rules such as: start at couplet 1; read both statements fully before choosing.",
                working: "\\text{start at 1, read carefully}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Follow each choice to the indicated couplet; do not skip or reverse the sequence.",
                working: "\\text{follow numbering}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Paired statements divide specimens into two groups at each step, halving the possibilities.",
                working: "\\text{two-way split}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This makes the key systematic and leads unambiguously to a single identification.",
                working: "\\text{unambiguous result}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A well-made key gives only one match per couplet, so matching both means the specimen is atypical or the key is flawed.",
                working: "\\text{atypical/flawed key}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The student should re-examine the specimen's features and note the problem rather than choosing arbitrarily.",
                working: "\\text{re-examine}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Advantage: keys are quick, standardised and usable without expert knowledge or preserved specimens.",
                working: "\\text{quick, standardised}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Disadvantage: keys rely on limited observable features and can fail for atypical specimens or species not covered.",
                working: "\\text{limited features}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) start at couplet 1; follow sequence carefully (b) paired statements split possibilities in two, giving unambiguous IDs (c) specimen atypical or key flawed — re-examine (d) keys are quick/standardised but limited to listed features",
            commonErrors: [
              "In (a), listing vague rules like 'be careful' without specifying the procedure.",
              "In (d), giving only one side of the comparison.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-classification-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Evolutionary biologists compare the skeletons of a human arm, a whale flipper and a bat wing.",
          parts: [
            {
              label: "a",
              prompt:
                "Name the type of evidence for evolution shown by these structures.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Explain what homologous structures indicate about the ancestry of these animals.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how comparing DNA sequences provides evidence for evolution.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one reason why the fossil record alone is not conclusive evidence for evolution.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evidence for evolution",
                statement:
                  "Homologous structures and DNA/protein similarities indicate common ancestry; the fossil record is incomplete.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Comparative anatomy / homologous structures.",
                working: "\\text{comparative anatomy}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The same basic bone plan with different functions indicates descent from a common ancestor.",
                working: "\\text{common ancestor}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Divergent evolution modified the structure for different functions (grasping, swimming, flying).",
                working: "\\text{divergent modification}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Closely related species have more similar DNA/protein sequences.",
                working: "\\text{sequence similarity}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Greater similarity implies a more recent common ancestor, supporting evolution.",
                working: "\\text{recency of ancestry}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Fossil record is incomplete — many organisms leave no fossils and soft parts are rarely preserved.",
                working: "\\text{incomplete record}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) comparative anatomy/homologous structures (b) same basic plan → common ancestor, modified for different functions (c) similar sequences → closer ancestry (d) fossil record incomplete",
            commonErrors: [
              "Calling the structures 'analogous' — same basic plan makes them homologous.",
              "Saying DNA similarity proves species are identical — it indicates relatedness.",
            ],
            examinerNote: "A1 for (a); M1 A1 for (b), (c); A1 for (d).",
          },
        },
      ],
    },
    {
      id: "biosl-u3-evolution",
      title: "Evidence for evolution",
      skill:
        "Explain natural selection, the evidence for evolution, and how speciation occurs.",
      lesson: {
        sections: [
          {
            heading: "Natural selection",
            figure: processFigure(
              [
                {
                  title: "Variation",
                  subtitle: "random mutations create differences",
                  icon: "atom",
                },
                {
                  title: "Selection",
                  subtitle: "advantageous traits survive better",
                  icon: "zap",
                },
                {
                  title: "Reproduction",
                  subtitle: "advantageous alleles passed on",
                  icon: "repeat",
                },
                {
                  title: "Allele frequency rises",
                  subtitle: "over successive generations",
                  icon: "check-circle",
                },
              ],
              {
                layout: "cycle",
                caption:
                  "Natural selection: variation → differential survival → inheritance → changing allele frequencies.",
              },
            ),
            body: "**Natural selection** is the process by which individuals with advantageous inherited traits are more likely to survive and reproduce. Over generations, the frequency of advantageous alleles increases in the population. For example, antibiotic resistance in bacteria: bacteria with a resistance gene survive antibiotic treatment and pass the gene to offspring, while susceptible bacteria die.",
          },
          {
            heading: "Evidence for evolution",
            figure: acctTable(
              ["Evidence", "What it shows"],
              [
                ["Fossils", "Species change over geological time"],
                ["Comparative anatomy", "Homologous structures → common ancestry"],
                ["DNA/protein sequences", "More similar in closely related species"],
                ["Biogeography", "Related species on nearby landmasses"],
              ],
              {
                title: "Lines of evidence for evolution",
                caption: "Independent lines of evidence all point to common descent.",
              },
            ),
            body: "Several lines of evidence support evolution: **fossils** show changes in species over geological time; **comparative anatomy** reveals homologous structures (same basic plan, different function) indicating common ancestry; **DNA and protein sequences** show greater similarity between closely related species; **biogeography** shows related species on nearby landmasses; and **selective breeding** demonstrates that selection can change populations.",
          },
          {
            heading: "Speciation",
            figure: processFigure(
              [
                {
                  title: "One population",
                  subtitle: "interbreeding members",
                  icon: "globe",
                },
                {
                  title: "Isolation",
                  subtitle: "geographic / reproductive barrier",
                  icon: "x-circle",
                },
                {
                  title: "Divergence",
                  subtitle: "different selection pressures",
                  icon: "repeat",
                },
                {
                  title: "Two species",
                  subtitle: "can no longer interbreed",
                  icon: "check-circle",
                },
              ],
              {
                caption: "Speciation: isolation plus divergence produces new species.",
              },
            ),
            body: "**Speciation** occurs when populations become isolated — geographically, reproductively or behaviourally — and can no longer interbreed. Over time, different selective pressures cause the populations to diverge genetically until they are distinct species. The Galápagos finches studied by Darwin are a classic example of adaptive radiation.",
          },
        ],
        keyFormulas: [
          {
            name: "Natural selection",
            statement:
              "Advantageous traits increase in frequency over generations",
          },
          {
            name: "Evidence",
            statement:
              "Fossils, comparative anatomy, DNA/protein similarity, biogeography",
          },
          {
            name: "Speciation",
            statement: "Isolation + divergence → new species",
          },
        ],
        workedExample: {
          problem:
            "Explain how antibiotic resistance in bacteria is an example of natural selection.",
          figure: processFigure(
            [
              {
                title: "Antibiotic applied",
                subtitle: "susceptible bacteria die",
                icon: "flask",
              },
              {
                title: "Resistant survivors",
                subtitle: "resistance gene carried",
                icon: "check-circle",
              },
              {
                title: "Reproduce",
                subtitle: "offspring inherit resistance",
                icon: "repeat",
              },
              {
                title: "Frequency rises",
                subtitle: "population becomes resistant",
                icon: "zap",
              },
            ],
            {
              layout: "cycle",
              caption:
                "Antibiotic resistance spreads because only resistant bacteria survive to reproduce.",
            },
          ),
          solution:
            "A random mutation gives some bacteria resistance to an antibiotic. When the antibiotic is used, susceptible bacteria die but resistant ones survive and reproduce. The resistance gene becomes more common in the population over successive generations.",
        },
      },
      questions: [
        {
          id: "biosl-u3-evolution-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is evidence for evolution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All species were created at the same time" },
              {
                id: "b",
                text: "The fact that all organisms are perfectly adapted",
              },
              {
                id: "c",
                text: "Fossils showing gradual changes in species over geological time",
              },
              { id: "d", text: "The similarity of all living cells" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evidence for evolution",
                statement:
                  "Fossils, comparative anatomy, DNA/protein similarity and biogeography all support common descent with modification.",
              },
            ],
            steps: [
              {
                reasoning: "Fossils record species changing over time.",
                working: "\\text{fossil record}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Perfect adaptation and identical cells are not evidence for change.",
                working: "\\text{not evidence}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Fossils showing gradual changes over geological time",
            commonErrors: [
              "Thinking 'similarity of cells' alone proves evolution — it supports common ancestry but fossils are the classic evidence.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is natural selection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The process by which all organisms become identical",
              },
              {
                id: "b",
                text: "The process by which an organism adapts during its lifetime",
              },
              {
                id: "c",
                text: "The process by which organisms choose their mates",
              },
              {
                id: "d",
                text: "The process by which advantageous inherited traits become more common in a population over generations",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural selection",
                statement:
                  "Individuals with advantageous inherited traits survive and reproduce more, increasing the frequency of those alleles over time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Selection acts on inherited variation across generations.",
                working: "\\text{inherited traits}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It is not a conscious choice by organisms.",
                working: "\\text{not conscious}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Advantageous inherited traits become more common over generations",
            commonErrors: [
              "Describing Lamarckian 'use and disuse' — acquired traits are not inherited.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A population of insects is sprayed with pesticide. After several years, a large proportion of the insects are resistant to the pesticide. Explain this using natural selection.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The pesticide caused mutations that made all insects resistant",
              },
              {
                id: "b",
                text: "The insects gradually became immune through repeated exposure",
              },
              {
                id: "c",
                text: "Random mutations produced some resistant insects; they survived spraying and reproduced, so resistance became common",
              },
              {
                id: "d",
                text: "The insects learned to avoid the pesticide and passed this behaviour to offspring",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Selection acts on pre-existing genetic variation; advantageous alleles increase in frequency over generations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resistance arises by random mutation, not in response to the pesticide.",
                working: "\\text{random mutation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Resistant insects survive and reproduce; susceptible ones die.",
                working: "\\text{differential survival}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Over generations the resistance allele becomes common in the population.",
                working: "\\text{allele frequency increases}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Random resistant mutants survived and reproduced",
            commonErrors: [
              "Lamarckian explanations — insects do not 'adapt' during their lifetime and pass it on.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Darwin studied finches on the Galápagos Islands and found that different islands had finches with different beak shapes adapted to different foods.",
          parts: [
            {
              label: "a",
              prompt:
                "State two pieces of evidence that support the theory of evolution by natural selection.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how natural selection could have produced finches with different beak shapes.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how geographic isolation can lead to speciation.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one limitation of the fossil record as evidence for evolution.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evolution",
                statement:
                  "Natural selection acts on inherited variation; isolation and divergence lead to speciation; fossils, anatomy and DNA provide evidence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Evidence such as fossils, comparative anatomy (homologous structures), DNA/protein similarity.",
                working: "\\text{fossils, anatomy, DNA}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Give two correct examples.",
                working: "\\text{2 examples}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Beak shape variation meant some finches could exploit available food better.",
                working: "\\text{variation in beaks}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Better-adapted finches survived and reproduced, passing beak genes to offspring.",
                working: "\\text{selection + reproduction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A population becomes separated by a barrier (e.g. ocean).",
                working: "\\text{geographic isolation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Different selection pressures cause divergence until the populations can no longer interbreed — new species.",
                working: "\\text{divergence → species}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Limitation such as incomplete record, only hard parts preserved, gaps in time.",
                working: "\\text{incomplete record}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Discuss how this weakens but does not destroy the evidence.",
                working: "\\text{weakened evidence}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fossils, comparative anatomy, DNA similarity (b) beak variation → selection → adaptation (c) isolation → divergence → speciation (d) fossil record incomplete — soft parts and gaps missing",
            commonErrors: [
              "In (b), saying finches 'chose' beak shapes — selection acts on existing variation.",
              "In (d), saying the fossil record 'proves nothing' — it is incomplete but still supports evolution.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u3-evolution-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which process is responsible for changing the allele frequencies in a population over many generations?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Natural selection acting on heritable variation",
              },
              { id: "b", text: "Artificial selection carried out by humans" },
              {
                id: "c",
                text: "The environment directly instructing DNA to change",
              },
              {
                id: "d",
                text: "Individual organisms learning useful behaviours during their lifetime",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Natural selection changes allele frequencies because individuals with advantageous alleles survive and reproduce more successfully.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Natural selection acts on heritable variation across generations.",
                working: "\\text{selection on variation}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Learned behaviours and direct environmental instruction are not inherited (Lamarckian ideas are rejected).",
                working: "\\text{not Lamarckian}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Natural selection acting on heritable variation",
            commonErrors: [
              "Choosing 'learned behaviours' — acquired characteristics are not inherited.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "According to Darwin's theory, where does the variation that natural selection acts upon come from?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "All members of a species are genetically identical",
              },
              {
                id: "b",
                text: "It is produced deliberately by the environment to meet the organism's needs",
              },
              {
                id: "c",
                text: "It is created when organisms struggle to survive",
              },
              {
                id: "d",
                text: "It arises randomly through mutation and the reshuffling of alleles during meiosis",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Variation",
                statement:
                  "Genetic variation arises randomly from mutation and meiosis; selection does not create variation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mutation and meiosis generate random genetic variation before selection acts.",
                working: "\\text{mutation + meiosis}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Selection acts on existing variation; it does not produce it 'on demand'.",
                working: "\\text{pre-existing variation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Random variation from mutation and meiosis",
            commonErrors: [
              "Thinking selection or the environment creates useful mutations — variation is random.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q7",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Before the Industrial Revolution most peppered moths were light-coloured and dark moths were rare. After industrialisation darkened the tree bark, dark moths became common. Which explanation is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Dark moths were camouflaged on darkened trees, survived bird predation better, and the dark allele increased in frequency",
              },
              { id: "b", text: "Soot caused moths to mutate into dark forms" },
              {
                id: "c",
                text: "Birds preferentially ate light moths because they were easier to see",
              },
              {
                id: "d",
                text: "Light moths migrated away and dark moths moved in to replace them",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Differential survival due to camouflage changes allele frequencies in the population.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dark colouration was already present as rare variation — it was not caused by soot.",
                working: "\\text{existing variation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "On darkened bark, dark moths were camouflaged and avoided predation.",
                working: "\\text{camouflage}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Dark moths survived and reproduced more, so the dark allele frequency rose.",
                working: "\\text{allele frequency up}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Camouflage gave dark moths a survival advantage",
            commonErrors: [
              "Claiming the environment caused the mutation — selection acts on pre-existing variation.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Which of the following is an example of artificial selection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Antibiotic resistance evolving in a population of bacteria",
              },
              { id: "b", text: "Industrial melanism in peppered moths" },
              {
                id: "c",
                text: "A farmer breeding dairy cattle with the highest milk yield over many generations",
              },
              {
                id: "d",
                text: "Galápagos finches diverging into different species on separate islands",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Artificial selection",
                statement:
                  "Humans selectively breed organisms with desired traits, changing the population over generations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Artificial selection is carried out deliberately by humans.",
                working: "\\text{human-directed}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options are examples of natural selection or speciation.",
                working: "\\text{natural processes}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Breeding high-yield cattle is classic artificial selection.",
                working: "\\text{dairy cattle}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Breeding dairy cattle for milk yield",
            commonErrors: [
              "Confusing artificial selection with natural selection — the difference is who chooses the breeders.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "In a population of $200$ peppered moths, $60$ are homozygous dark (DD), $80$ are heterozygous (Dd) and $60$ are homozygous light (dd). Enter (a) the total number of alleles at this locus and (b) the frequency of the recessive allele $d$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total alleles", answer: 400 },
              { label: "(b) Frequency of d", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allele frequency",
                statement:
                  "Each diploid individual carries two alleles; allele frequency = number of copies of the allele / total alleles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each of the $200$ diploid individuals carries two alleles.",
                working: "200 \\times 2 = 400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total alleles $= 400$.",
                working: "400",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Copies of $d = 2 \\times 60 + 80 = 200$; frequency $= 200/400 = 0.5$.",
                working: "\\frac{200}{400} = 0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $400$ (b) $0.5$",
            commonErrors: [
              "Dividing by the number of individuals (200) instead of the number of alleles (400).",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A gene has alleles $A$ and $a$. In a population of $400$ individuals there are $250$ AA, $100$ Aa and $50$ aa. Enter (a) the frequency of allele $A$, (b) the frequency of allele $a$, and (c) the percentage of the population that is heterozygous.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Frequency of A", answer: 0.75 },
              { label: "(b) Frequency of a", answer: 0.25 },
              { label: "(c) Percentage heterozygous", answer: 25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allele frequency",
                statement:
                  "Allele frequency = copies of the allele / total alleles in the gene pool.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total alleles $= 400 \\times 2 = 800$; copies of $A = 2 \\times 250 + 100 = 600$.",
                working: "2 \\times 250 + 100 = 600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Frequency of $A = 600/800 = 0.75$.",
                working: "\\frac{600}{800} = 0.75",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Copies of $a = 2 \\times 50 + 100 = 200$; frequency $= 200/800 = 0.25$.",
                working: "\\frac{200}{800} = 0.25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Heterozygotes $= 100/400 \\times 100\\% = 25\\%$.",
                working: "\\frac{100}{400} \\times 100 = 25",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $0.75$ (b) $0.25$ (c) $25\\%$",
            commonErrors: [
              "Counting heterozygotes as carrying two copies of each allele.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "In generation 1 of a population, the frequency of allele $T$ is $0.6$ and the frequency of allele $t$ is $0.4$. By generation 5, the frequency of $t$ has risen to $0.7$. Enter (a) the frequency of $T$ in generation 5 and (b) the change in frequency of $t$ between generation 1 and generation 5.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Frequency of T in generation 5", answer: 0.3 },
              { label: "(b) Change in frequency of t", answer: 0.3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allele frequencies",
                statement:
                  "At a locus with two alleles, the frequencies sum to 1: $p + q = 1$.",
              },
            ],
            steps: [
              {
                reasoning: "Frequencies of $T$ and $t$ must sum to $1$.",
                working: "p + q = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Frequency of $T = 1 - 0.7 = 0.3$.",
                working: "1 - 0.7 = 0.3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Change in $t = 0.7 - 0.4 = 0.3$ (an increase of $0.3$).",
                working: "0.7 - 0.4 = 0.3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The increase is $+0.3$ over four generations.",
                working: "+0.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.3$ (b) $+0.3$",
            commonErrors: ["Forgetting that allele frequencies must sum to 1."],
          },
        },
        {
          id: "biosl-u3-evolution-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A population of $3000$ beetles is reduced by a flood to $120$ individuals, all of which reproduce. Enter the percentage of the original population that survived the bottleneck.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage surviving", answer: 4, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Genetic bottleneck",
                statement:
                  "A sharp reduction in population size can cause random loss of alleles (genetic drift).",
              },
            ],
            steps: [
              {
                reasoning: "Surviving fraction $= 120/3000 = 0.04$.",
                working: "\\frac{120}{3000} = 0.04",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Convert to a percentage: $0.04 \\times 100 = 4\\%$.",
                working: "4\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4\\%$",
            commonErrors: [
              "Forgetting to multiply by 100 to express the answer as a percentage.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A population of $800$ rabbits consists of $500$ brown and $300$ white individuals. Predators kill $300$ brown rabbits and $100$ white rabbits. Enter (a) the total number of survivors and (b) the frequency of brown rabbits among the survivors.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Total survivors", answer: 400 },
              { label: "(b) Frequency of brown among survivors", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection",
                statement:
                  "Differential survival changes the proportions (and allele frequencies) in the surviving population.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Survivors $= (500 - 300) + (300 - 100) = 200 + 200 = 400$.",
                working: "200 + 200 = 400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Brown survivors $= 500 - 300 = 200$; frequency $= 200/400 = 0.5$.",
                working: "\\frac{200}{400} = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The frequency of brown rabbits rose from $500/800 = 0.625$ to $0.5$ — selection favoured white.",
                working: "0.625 \\to 0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $400$ (b) $0.5$",
            commonErrors: [
              "Dividing brown survivors by the original population (800) instead of the survivors (400).",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q14",
          difficulty: "foundation",
          paper: "2",
          totalMarks: 6,
          stem: "In a population of peppered moths, most individuals are light-coloured, but a few are dark. Pollution darkens the trees.",
          parts: [
            {
              label: "a",
              prompt: "State the source of variation in moth colour.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why dark moths increase in frequency after the trees darken.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe the change in allele frequency that results.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Variation → differential survival → reproduction → change in allele frequency.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Colour variation arises from random genetic differences (mutation and meiosis).",
                working: "\\text{random mutation/meiosis}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both light and dark forms already exist in the population before selection.",
                working: "\\text{pre-existing variation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "On darkened bark, dark moths are camouflaged and avoid bird predation.",
                working: "\\text{camouflage}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Light moths are eaten more; dark moths survive and reproduce more.",
                working: "\\text{differential survival}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The frequency of the dark-colour allele increases over generations.",
                working: "\\text{dark allele up}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This is evolution — a change in allele frequencies in the population.",
                working: "\\text{evolution}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) random genetic variation (b) dark moths camouflaged → survive → reproduce (c) dark allele frequency increases",
            commonErrors: [
              "Saying pollution 'caused' the dark colour — it only changed which variant was favoured.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-evolution-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A cattle herd is exposed to a new bacterial disease. After several years, a large proportion of the herd is resistant while some animals still die from the disease.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the source of variation for disease resistance in the herd.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how natural selection produced the resistant herd.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe what would happen to allele frequencies in the herd over further generations.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one limitation of using selective breeding to improve disease resistance.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection and artificial selection",
                statement:
                  "Resistance arises randomly; selection favours resistant individuals; allele frequencies shift. Selective breeding can reduce genetic diversity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Resistance alleles arise randomly by mutation and are shuffled by meiosis.",
                working: "\\text{random mutation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Some individuals already carried resistance before the disease arrived.",
                working: "\\text{pre-existing alleles}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Susceptible animals die; resistant animals survive and reproduce.",
                working: "\\text{differential survival}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Resistant offspring inherit the resistance alleles, increasing their frequency.",
                working: "\\text{inherited resistance}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The resistance allele frequency continues to rise each generation.",
                working: "\\text{frequency rises}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The susceptibility allele may be lost or become rare; susceptible individuals decline.",
                working: "\\text{susceptible declines}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Limitation such as reduced genetic diversity or inbreeding depression.",
                working: "\\text{reduced diversity}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Discuss how narrow breeding reduces the gene pool and future adaptability.",
                working: "\\text{narrow gene pool}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) random mutation/meiosis (b) susceptible die, resistant reproduce (c) resistance allele frequency rises (d) e.g. reduced genetic diversity from inbreeding",
            commonErrors: [
              "Saying animals 'developed' resistance during their lifetime — resistance is inherited, not acquired.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u3-evolution-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which scenario is best described as genetic drift rather than natural selection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Cattle bred for high milk yield over generations",
              },
              {
                id: "b",
                text: "Dark moths surviving better on polluted trees",
              },
              {
                id: "c",
                text: "A storm randomly kills most individuals in a small island population, changing allele frequencies by chance",
              },
              {
                id: "d",
                text: "Antibiotic-resistant bacteria surviving treatment",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Genetic drift",
                statement:
                  "Random changes in allele frequencies, especially in small populations, unrelated to fitness advantages.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Genetic drift is random, not based on survival advantage.",
                working: "\\text{random change}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The storm kills individuals by chance — allele frequencies change randomly.",
                working: "\\text{chance event}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options all involve differential survival or deliberate breeding.",
                working: "\\text{selection, not drift}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Random loss of individuals in a small population",
            commonErrors: [
              "Confusing drift with selection — drift has no fitness advantage.",
            ],
          },
        },
        {
          id: "biosl-u3-evolution-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table tracks the percentage of antibiotic-resistant bacteria in a population over four generations of treatment. Study the figure, then answer the questions below.",
          figure: acctTable(
            ["Generation", "% resistant bacteria"],
            [
              ["G0", "5"],
              ["G1", "20"],
              ["G2", "55"],
              ["G3", "90"],
            ],
            {
              title: "Rise of antibiotic resistance",
              caption:
                "The resistant fraction increases each generation as susceptible bacteria are killed.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) increase G0 → G1 / percentage points",
                answer: 15,
                tolerance: 0.001,
                unit: "%",
              },
              {
                label: "(b) fold increase G2 ÷ G0",
                answer: 11,
                tolerance: 0.001,
              },
              {
                label: "(c) G3 − G0 / percentage points",
                answer: 85,
                tolerance: 0.001,
                unit: "%",
              },
              {
                label: "(d) resistant fraction at G3 as a decimal",
                answer: 0.9,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Individuals with advantageous inherited traits survive and reproduce more, raising the allele frequency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $20 - 5 = 15$ percentage points increase from G0 to G1.",
                working: "20-5=15",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(b) $55/5 = 11$-fold increase from G0 to G2.",
                working: "55/5=11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) $90 - 5 = 85$ percentage points from G0 to G3.",
                working: "90-5=85",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(d) $90\\% = 0.90$ as a decimal fraction.",
                working: "90/100=0.90",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) 15 percentage points (b) 11-fold (c) 85 percentage points (d) 0.90",
            commonErrors: [
              "Dividing percentages incorrectly in (b) — use the raw percentages.",
              "Leaving (d) as a percentage rather than a decimal.",
            ],
          },
        },
      ],
    },
  ],
};
