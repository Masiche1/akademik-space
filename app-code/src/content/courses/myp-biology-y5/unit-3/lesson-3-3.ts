import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "mypb5-u3-lesson-3-3",
  code: "3-3",
  title: "Human Impact, Conservation and Sustainability",
  goal: "I CAN evaluate human impacts on ecosystems and describe conservation strategies and sustainable practices.",
  standards: [
    "Key concept: Globalisation",
    "MYP Sciences: Living things",
    "Criterion D: Reflecting on the impacts of science",
  ],
  vocabulary: [
    {
      term: "Habitat destruction",
      definition:
        "Loss of natural habitat through deforestation, urbanisation or agriculture, the leading cause of species extinction.",
    },
    {
      term: "Invasive species",
      definition:
        "Non-native organism that spreads rapidly and outcompetes native species, disrupting ecosystems.",
    },
    {
      term: "Extinction",
      definition: "Permanent loss of a species when the last individual dies.",
    },
    {
      term: "Ex situ conservation",
      definition:
        "Conservation outside the natural habitat: zoos, botanical gardens, seed banks, captive breeding.",
    },
    {
      term: "In situ conservation",
      definition:
        "Conservation within the natural habitat: protected areas, national parks, wildlife corridors.",
    },
    {
      term: "Sustainable development",
      definition:
        "Meeting present needs without compromising the ability of future generations to meet theirs.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u3-human-impact",
      title: "Human impacts on ecosystems",
      skill:
        "Identify drivers of biodiversity loss and explain consequences including extinction and climate change.",
      lesson: {
        sections: [
          {
            heading: "Drivers of biodiversity loss",
            figure: acctTable(
              ["HIPPO driver", "Example pressure"],
              [
                ["Habitat loss", "Deforestation, agriculture, urban sprawl"],
                ["Invasive species", "Kudzu vine, rabbits in Australia"],
                ["Pollution", "Plastics, pesticides, emissions"],
                ["Population growth", "Resource demand and land-use change"],
                ["Overexploitation", "Overfishing, poaching"],
              ],
              { caption: "The HIPPO drivers of biodiversity loss" },
            ),
            body: "The main pressures are **habitat destruction** (deforestation, agriculture, urban sprawl), **overexploitation** (overfishing, poaching), **pollution** (plastics, pesticides, emissions), **invasive species**, and **climate change**. These often act together — the **HIPPO** mnemonic (Habitat loss, Invasive species, Pollution, Population growth, Overexploitation) summarises the drivers.",
          },
          {
            heading: "Consequences",
            figure: processFigure(
              [
                { title: "Predator removed", subtitle: "Keystone species lost from the ecosystem", icon: "x-circle" },
                { title: "Prey increases", subtitle: "Predation pressure released", icon: "arrow-right" },
                { title: "Vegetation declines", subtitle: "Overgrazing and habitat change", icon: "leaf" },
                { title: "Ecosystem altered", subtitle: "Species loss, erosion and service decline", icon: "globe" },
              ],
              { caption: "A trophic cascade following keystone removal" },
            ),
            body: "Species loss reduces ecosystem resilience and services. **Trophic cascades** follow keystone removals (e.g. wolf reintroduction in Yellowstone changed river courses by controlling elk). **Invasive species** like rabbits in Australia or kudzu vines displace natives. Extinctions are irreversible; current rates are estimated far above background levels.",
          },
          {
            heading: "Climate change link",
            figure: processFigure(
              [
                { title: "Warming", subtitle: "Greenhouse gases raise temperatures", icon: "thermometer" },
                { title: "Range shifts", subtitle: "Species move poleward; mutualisms desynchronise", icon: "map" },
                { title: "Ocean acidification", subtitle: "Absorbed CO₂ harms coral and shellfish", icon: "droplets" },
                { title: "Feedback", subtitle: "Melting permafrost releases methane, accelerating warming", icon: "repeat" },
              ],
              { layout: "cycle", loop: true, caption: "Climate change impacts and feedback loops" },
            ),
            body: "Rising temperatures shift species ranges poleward/upward, desynchronise mutualisms (e.g. flowers blooming before pollinators emerge), acidify oceans (harming coral and shellfish), and increase extreme weather. Feedback loops — melting permafrost releasing methane — can accelerate warming.",
          },
        ],
        keyFormulas: [
          {
            name: "HIPPO drivers",
            statement:
              "Habitat loss, Invasive species, Pollution, Population, Overexploitation",
          },
          {
            name: "Trophic cascade",
            statement:
              "Removal of top predator → prey increase → vegetation loss → ecosystem change",
          },
          {
            name: "Extinction",
            statement:
              "Irreversible loss of species; current rate above background",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Deforestation", subtitle: "Trees cleared across the Amazon", icon: "x-circle" },
              { title: "Habitat loss", subtitle: "Species lose homes; extinctions rise", icon: "leaf" },
              { title: "Less CO₂ uptake", subtitle: "Fewer trees absorb carbon dioxide", icon: "droplets" },
              { title: "More warming", subtitle: "Cleared land may burn, releasing stored carbon", icon: "thermometer" },
            ],
            { caption: "How Amazon deforestation affects biodiversity and climate" },
          ),
          problem:
            "Explain how deforestation in the Amazon affects biodiversity and climate.",
          solution:
            "Trees are removed → habitat loss drives species extinction; fewer trees absorb CO2 → more greenhouse gas; cleared land may burn, releasing stored carbon and reducing rainfall, further stressing remaining forest.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-impact-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the greatest driver of species extinction today?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Natural disasters" },
              { id: "b", text: "Solar flares" },
              { id: "c", text: "Habitat destruction" },
              { id: "d", text: "Volcanic eruptions" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat destruction",
                statement:
                  "Clearing or degrading habitats is the primary driver of modern extinctions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Most threatened species lose habitat to agriculture, logging and development.",
                working: "\\text{habitat loss}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Habitat destruction",
            commonErrors: [
              "Choosing natural disasters — they are not the dominant modern driver.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-impact-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a trophic cascade?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Indirect effects rippling through a food web when a species' population changes",
              },
              { id: "b", text: "The movement of nutrients downhill" },
              { id: "c", text: "A food chain in a waterfall" },
              { id: "d", text: "Competition between trophic levels" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trophic cascade",
                statement:
                  "Changes at one trophic level propagate to affect multiple levels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Example: predator loss → prey overpopulation → vegetation decline.",
                working: "\\text{cascade effect}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Effects propagate through connected food web levels.",
                working: "\\text{food web}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Indirect effects rippling through a food web when a species' population changes",
            commonErrors: [
              "Thinking it only affects adjacent levels — cascades can reach the abiotic environment too.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-impact-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Kudzu vine, introduced from Asia, grows so fast it smothers native plants across the southern USA. Why is it classified as an invasive species?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is non-native, spreads rapidly and outcompetes native species",
              },
              { id: "b", text: "It only grows in gardens" },
              { id: "c", text: "It is extinct in its home range" },
              { id: "d", text: "It is native to the USA" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Invasive species",
                statement:
                  "Non-native organism that establishes, spreads and harms native ecosystems.",
              },
            ],
            steps: [
              {
                reasoning: "Introduced from Asia = non-native.",
                working: "\\text{non-native}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rapid growth and smothering = outcompetes natives.",
                working: "\\text{outcompetes}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Matches all criteria of invasiveness.",
                working: "\\text{invasive}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It is non-native, spreads rapidly and outcompetes native species",
            commonErrors: [
              "Thinking any fast-growing plant is invasive — must be non-native and harmful.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-impact-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A local council plans to clear a woodland to build a housing estate.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify three ways the woodland clearance could reduce local biodiversity.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe one indirect effect on the wider ecosystem beyond species loss.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A student proposes planting the same number of trees elsewhere as compensation. Evaluate this proposal.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest two sustainable alternatives to full clearance and justify them.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Habitat loss",
                statement:
                  "Clearance removes habitat, fragmenting populations and reducing ecosystem services.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Habitat loss for woodland species; fragmentation isolates populations; reduced food/pollinator networks.",
                working: "\\text{3 impacts}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Three distinct mechanisms identified.",
                working: "\\text{3 mechanisms}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Loss of carbon storage, increased runoff/flooding, or loss of pollination and soil stabilisation services.",
                working: "\\text{ecosystem service}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Indirect effect beyond species counts explained.",
                working: "\\text{explained}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Replanting elsewhere cannot replace the established community, soil, and species interactions; 'no net loss' is rarely achieved.",
                working: "\\text{offset limits}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Evaluation weighs benefit against limitation.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Alternatives: build on brownfield sites, reduce plot density/height, create wildlife corridors or community woodland retention.",
                working: "\\text{alternatives}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Two viable alternatives with justification.",
                working: "\\text{2 justified}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) habitat loss, fragmentation, broken food webs; (b) carbon storage/runoff/pollination loss; (c) replanting cannot replicate established ecosystem — offset is weak; (d) brownfield development or lower-density design preserving habitat",
            commonErrors: [
              "In (c), accepting tree-planting as full compensation — it ignores ecosystem complexity.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), R1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-impact-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many drivers of biodiversity loss are listed in the HIPPO mnemonic?",
          figure: acctTable(
            ["HIPPO", "Driver"],
            [
              ["H", "Habitat loss"],
              ["I", "Invasive species"],
              ["P", "Pollution"],
              ["P", "Population growth"],
              ["O", "Overexploitation"],
            ],
            { caption: "The five HIPPO drivers" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "HIPPO drivers", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "HIPPO drivers",
                statement:
                  "HIPPO lists habitat loss, invasive species, pollution, population growth and overexploitation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Habitat, invasive species, pollution, population and overexploitation give five drivers.",
                working: "5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "5 drivers",
          },
        },
        {
          id: "mypb5-u3-impact-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A forest originally covers 1000 km$^2$ and 250 km$^2$ is cleared. Calculate the remaining forest area and the percentage of habitat lost.",
          figure: acctTable(
            ["Area", "Forest (km²)"],
            [
              ["Original", "1000"],
              ["Cleared", "−250"],
              ["Remaining", "?"],
            ],
            { caption: "Forest area before and after clearance" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Remaining area (km^2)", answer: 750 },
              { label: "Percentage lost", answer: 25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Habitat loss",
                statement: "Percentage lost = lost area / original area × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Remaining area = $1000-250=750$ km$^2$.",
                working: "1000-250=750",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage lost = $250/1000\\times100=25\\%$.",
                working: "250/1000=0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "750 km$^2$ remaining; 25% lost",
          },
        },
        {
          id: "mypb5-u3-impact-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Human activities affect biodiversity through several pressures.",
          parts: [
            {
              label: "a",
              prompt:
                "List four drivers of biodiversity loss using the HIPPO mnemonic.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain one consequence of losing a keystone species.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "HIPPO drivers",
                statement:
                  "Habitat loss, Invasive species, Pollution, Population growth and Overexploitation drive biodiversity loss.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any four of habitat loss, invasive species, pollution, population growth and overexploitation.",
                working: "HIPPO",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Each driver must be correctly identified and named.",
                working: "4\\text{ drivers}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Removing a keystone predator can release prey populations and alter vegetation.",
                working: "trophic\\text{ cascade}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The ecosystem may become less stable and lose services such as water regulation.",
                working: "instability",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "HIPPO drivers include habitat loss, invasive species, pollution, population growth and overexploitation; keystone loss can trigger trophic cascades.",
          },
        },
        {
          id: "mypb5-u3-impact-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Overexploitation reduces an animal population from 500 to 350 individuals. Calculate the decrease and the percentage decrease.",
          figure: acctTable(
            ["Population", "Individuals"],
            [
              ["Before overexploitation", "500"],
              ["After overexploitation", "350"],
              ["Decrease", "?"],
            ],
            { caption: "Population decline from overexploitation" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Decrease", answer: 150 },
              { label: "Percentage decrease", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage decrease",
                statement: "Percentage decrease = decrease / original × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Decrease = $500-350=150$ individuals.",
                working: "500-350=150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage decrease = $150/500\\times100=30\\%$.",
                working: "150/500=0.30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 individuals lost; 30% decrease",
          },
        },
        {
          id: "mypb5-u3-impact-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a trophic cascade?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The movement of water in xylem" },
              { id: "b", text: "A type of nutrient cycle" },
              {
                id: "c",
                text: "A change in one trophic level that affects levels below and above it",
              },
              { id: "d", text: "A method of cloning" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trophic cascade",
                statement:
                  "Removal of a top predator can change prey numbers and then vegetation and ecosystem structure.",
              },
            ],
            steps: [
              {
                reasoning: "Effects ripple through food-web levels.",
                working: "cascade",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** A change in one trophic level that affects levels below and above it",
          },
        },
        {
          id: "mypb5-u3-impact-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Warming makes 25% of a species' 200 km range unsuitable. Calculate the unsuitable length and the remaining suitable length.",
          figure: acctTable(
            ["Range status", "Length (km)"],
            [
              ["Total range", "200"],
              ["Unsuitable (25%)", "?"],
              ["Still suitable", "?"],
            ],
            { caption: "Species range under climate warming" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Unsuitable length (km)", answer: 50 },
              { label: "Suitable length (km)", answer: 150 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Range loss",
                statement: "Unsuitable length = total range × percentage lost.",
              },
            ],
            steps: [
              {
                reasoning: "Unsuitable length = $200\\times0.25=50$ km.",
                working: "200\\times0.25=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Suitable length = $200-50=150$ km.",
                working: "200-50=150",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 km unsuitable; 150 km suitable",
          },
        },
        {
          id: "mypb5-u3-impact-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A top predator is removed from an ecosystem.",
          parts: [
            {
              label: "a",
              prompt: "Explain what may happen to prey numbers.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe one wider ecosystem consequence.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Trophic cascade",
                statement:
                  "Loss of a predator can increase prey, reduce vegetation and destabilise the ecosystem.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "With fewer predators, prey numbers may increase.",
                working: "prey\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Overgrazing or altered behaviour may then affect plants.",
                working: "prey\\text{ effects}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Reduced vegetation can change habitat and affect other species.",
                working: "vegetation\\text{ loss}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The whole food web may become less stable, showing ecosystem interdependence.",
                working: "instability",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Prey may increase and overgraze vegetation, triggering ecosystem-wide changes.",
          },
        },
        {
          id: "mypb5-u3-impact-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why are invasive species a threat to ecosystems?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They can outcompete native species and disrupt food webs",
              },
              { id: "b", text: "They always improve biodiversity" },
              { id: "c", text: "They increase soil nutrients everywhere" },
              { id: "d", text: "They prevent all pollution" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Invasive species",
                statement:
                  "Non-native species that spread rapidly can displace natives and alter ecosystems.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Examples include rabbits in Australia and kudzu vines.",
                working: "invasive",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** They can outcompete native species and disrupt food webs",
          },
        },
        {
          id: "mypb5-u3-impact-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A population of 1000 declines by 20% each year. Calculate the population after 1 year and after 2 years.",
          figure: acctTable(
            ["Year", "0", "1", "2"],
            [["Population", "1000", "?", "?"]],
            { caption: "Population declining 20% per year" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "After 1 year", answer: 800 },
              { label: "After 2 years", answer: 640 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage decline",
                statement: "Each year population = previous × (1 - rate).",
              },
            ],
            steps: [
              {
                reasoning: "After year 1 = $1000\\times0.8=800$.",
                working: "1000\\times0.8=800",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After year 2 = $800\\times0.8=640$.",
                working: "800\\times0.8=640",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "800 after year 1; 640 after year 2",
          },
        },
        {
          id: "mypb5-u3-impact-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Climate change affects ecosystems.",
          parts: [
            {
              label: "a",
              prompt: "State two ways species ranges may respond to warming.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain one effect of ocean acidification.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Climate change impacts",
                statement:
                  "Warming shifts ranges, desynchronises mutualisms and acidifies oceans.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Species may move poleward or to higher altitudes.",
                working: "range\\text{ shift}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Timing of flowering and pollinator emergence may become mismatched.",
                working: "phenology",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Absorbed CO$_2$ forms carbonic acid, lowering ocean pH.",
                working: "acidification",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Lower pH harms coral reefs and shell-forming organisms.",
                working: "coral/shells",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ranges shift and mutualisms can desynchronise; ocean acidification harms coral and shellfish.",
          },
        },
        {
          id: "mypb5-u3-impact-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pollution type can create dead zones in aquatic ecosystems?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lower temperature only" },
              { id: "b", text: "Nutrient enrichment causing eutrophication" },
              { id: "c", text: "Increased oxygen only" },
              { id: "d", text: "Reduced light only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Nutrient pollution causes algal blooms and oxygen depletion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Decomposers remove oxygen, creating hypoxic dead zones.",
                working: "dead\\text{ zone}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Nutrient enrichment causing eutrophication",
          },
        },
        {
          id: "mypb5-u3-impact-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is extinction considered irreversible?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Extinction only affects one population temporarily",
              },
              { id: "b", text: "All species are endangered" },
              { id: "c", text: "Extinct species can always be cloned" },
              {
                id: "d",
                text: "The last individual has died and the species cannot reproduce",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Extinction",
                statement:
                  "Extinction is the permanent loss of a species when the last individual dies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without living members, the species cannot recover naturally.",
                working: "permanent",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The last individual has died and the species cannot reproduce",
          },
        },
      ],
    },
    {
      id: "mypb5-u3-conservation",
      title: "Conservation strategies and sustainability",
      skill:
        "Distinguish in situ and ex situ conservation and evaluate sustainable practices for species and resources.",
      lesson: {
        sections: [
          {
            heading: "Conservation strategies",
            figure: compareTables(
              {
                title: "In situ conservation",
                columns: ["Approach", "Example"],
                rows: [
                  ["Protected areas", "National parks, nature reserves"],
                  ["Connectivity", "Wildlife corridors"],
                  ["Legal protection", "Anti-poaching laws"],
                  ["Community-based", "Local people benefit and protect"],
                ],
              },
              {
                title: "Ex situ conservation",
                columns: ["Approach", "Example"],
                rows: [
                  ["Zoos and aquaria", "Captive breeding for reintroduction"],
                  ["Botanical gardens", "Growing threatened plants"],
                  ["Seed banks", "Stored genetic material"],
                  ["Insurance populations", "Backup against extinction"],
                ],
              },
              { caption: "In situ versus ex situ conservation" },
            ),
            body: "**In situ** protects species in their habitat: national parks, nature reserves, wildlife corridors, anti-poaching laws, community-based conservation (local people benefit and protect). **Ex situ** protects outside habitat: zoos and aquaria, botanical gardens, seed banks, captive breeding for reintroduction. Both have roles; in situ preserves whole ecosystems while ex situ provides insurance against extinction.",
          },
          {
            heading: "Sustainable use",
            figure: compareTables(
              {
                title: "Sustainable practice",
                columns: ["Example", "How it works"],
                rows: [
                  ["Selective logging", "Harvest below regeneration rate"],
                  ["Fisheries quotas", "Catch limits within sustainable yield"],
                  ["Certification (FSC, MSC)", "Labels verify sustainable sourcing"],
                ],
              },
              {
                title: "Unsustainable practice",
                columns: ["Example", "Consequence"],
                rows: [
                  ["Clear-cutting / overfishing", "Resource stock collapses"],
                  ["Ignoring quotas", "Stocks fall below viable levels"],
                ],
              },
              { caption: "Sustainable versus unsustainable resource use" },
            ),
            body: "**Sustainable yield** harvests resources at rates allowing renewal — e.g. forestry using selective logging, fisheries under quotas. **Certification schemes** (FSC timber, MSC fish) label sustainably sourced products. **Ecosystem-based management** protects watersheds, pollinators and soil as natural capital.",
          },
          {
            heading: "Individual and global action",
            figure: compareTables(
              {
                title: "Individual actions",
                columns: ["Action", "Effect"],
                rows: [
                  ["Reduce consumption", "Lowers resource demand"],
                  ["Choose certified products", "Supports sustainable producers"],
                  ["Restore habitat / support reserves", "Direct conservation help"],
                ],
              },
              {
                title: "Global agreements",
                columns: ["Agreement", "Role"],
                rows: [
                  ["CITES", "Regulates trade in endangered species"],
                  ["Convention on Biological Diversity", "Sets global conservation targets"],
                ],
              },
              { caption: "Action at individual and international scales" },
            ),
            body: "Reduce consumption, choose sustainable products, support protected areas, restore habitats. International agreements (CITES regulates trade in endangered species; the Convention on Biological Diversity sets targets) coordinate global action. Success stories include the California condor and southern white rhino recovery through captive breeding.",
          },
        ],
        keyFormulas: [
          {
            name: "In situ",
            statement: "Protect habitat: parks, reserves, corridors, laws",
          },
          {
            name: "Ex situ",
            statement:
              "Protect individuals: zoos, seed banks, captive breeding",
          },
          {
            name: "Sustainable yield",
            statement: "Harvest rate ≤ regeneration rate",
          },
        ],
        workedExample: {
          figure: compareTables(
            {
              title: "In situ",
              columns: ["Action", "Detail"],
              rows: [
                ["Protected reserve", "Designate the mountainside a protected area"],
                ["Anti-collection enforcement", "Stop removal of the orchid"],
              ],
            },
            {
              title: "Ex situ",
              columns: ["Action", "Detail"],
              rows: [
                ["Seed bank", "Collect and store seeds for the future"],
                ["Botanical garden", "Propagate plants for possible reintroduction"],
              ],
            },
            { caption: "Two conservation approaches for a threatened orchid" },
          ),
          problem:
            "A rare orchid survives only on one mountainside threatened by development. Suggest two conservation approaches.",
          solution:
            "In situ: designate the site a protected reserve with anti-collection enforcement. Ex situ: collect seeds for a seed bank and propagate plants in a botanical garden for possible reintroduction.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-cons-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Captive breeding of the California condor in zoos is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sustainable yield" },
              { id: "b", text: "In situ conservation" },
              { id: "c", text: "Ex situ conservation" },
              { id: "d", text: "Habitat restoration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ex situ",
                statement:
                  "Conservation outside natural habitat — zoos, seed banks, captive breeding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zoos breed species away from their natural habitat.",
                working: "\\text{ex situ}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ex situ conservation",
            commonErrors: [
              "Confusing in situ (protected habitat) with ex situ (captivity).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-cons-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does sustainable yield mean in fisheries management?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Catching as many fish as possible" },
              {
                id: "b",
                text: "Harvesting at a rate that allows fish stocks to replenish",
              },
              { id: "c", text: "Only catching large fish" },
              { id: "d", text: "Banning all fishing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sustainable yield",
                statement:
                  "Maximum harvest that does not reduce the stock's ability to regenerate.",
              },
            ],
            steps: [
              {
                reasoning: "Harvest must not exceed reproduction/growth rate.",
                working: "\\text{renewable harvest}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Prevents stock collapse while allowing continued use.",
                working: "\\text{prevents collapse}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Harvesting at a rate that allows fish stocks to replenish",
            commonErrors: ["Confusing sustainability with elimination of use."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-cons-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A species is reduced to 30 individuals in one small reserve. Why is captive breeding combined with reintroduction preferable to leaving the population alone?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It boosts numbers and genetic diversity insurance, reducing extinction risk from a single catastrophe",
              },
              {
                id: "b",
                text: "Captive breeding guarantees immediate success",
              },
              { id: "c", text: "Reintroduction is never attempted" },
              { id: "d", text: "It removes the need for habitat protection" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population viability",
                statement:
                  "Very small populations risk inbreeding depression and stochastic extinction; captive breeding adds insurance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Small populations lose genetic diversity through inbreeding.",
                working: "\\text{inbreeding}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A single disease or disaster could eliminate all 30.",
                working: "\\text{stochastic risk}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Captive breeding increases numbers and preserves genes for reintroduction.",
                working: "\\text{insurance population}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It boosts numbers and genetic diversity insurance, reducing extinction risk from a single catastrophe",
            commonErrors: [
              "Thinking captive breeding alone suffices — habitat protection remains essential.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-cons-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A government must choose between funding a new national park or expanding an existing successful marine reserve.",
          parts: [
            {
              label: "a",
              prompt:
                "State a hypothesis predicting which option would protect more species.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how biodiversity would be measured in each option.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Identify one economic and one social factor affecting the decision.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the decision from environmental, economic and social perspectives.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation prioritisation",
                statement:
                  "Decisions balance biodiversity outcomes against cost and social benefit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Hypothesis: the option protecting more habitat area or unique species will conserve more biodiversity.",
                working: "\\text{testable prediction}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Hypothesis is specific and measurable.",
                working: "\\text{measurable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Measure species richness and abundance (quadrats/transects for land; dive surveys for marine); compare before and after protection.",
                working: "\\text{richness + abundance}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Method applies to both options.",
                working: "\\text{both options}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Economic: land/fishery value vs tourism and jobs; social: access, recreation, cultural significance, displacement of communities.",
                working: "\\text{econ + social}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "One of each identified.",
                working: "\\text{2 factors}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Environmental: new park may protect unique terrestrial species; marine reserve may support fisheries; economic: costs vs tourism/jobs; social: access vs protection.",
                working: "\\text{3 perspectives}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Balanced judgement across all three perspectives.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) hypothesis on species protected; (b) richness/abundance surveys before/after; (c) economic = tourism/fisheries, social = access/culture; (d) weigh unique species protection, jobs/tourism and community access",
            commonErrors: [
              "In (b), proposing only a one-off count — monitoring requires repeated measures.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-cons-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many broad conservation categories are described?",
          figure: acctTable(
            ["Category", "Where species are protected", "Examples"],
            [
              ["In situ", "Natural habitat", "Parks, reserves, corridors"],
              ["Ex situ", "Outside natural habitat", "Zoos, seed banks, captive breeding"],
            ],
            { caption: "The two conservation categories" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Conservation categories", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conservation categories",
                statement:
                  "In situ conservation protects habitat, while ex situ conservation protects individuals outside habitat.",
              },
            ],
            steps: [
              {
                reasoning: "In situ and ex situ are the two broad categories.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 categories",
          },
        },
        {
          id: "mypb5-u3-cons-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A forest regenerates 500 trees per year and sustainable harvest is 400 trees per year. Calculate the annual surplus and the harvest as a percentage of regeneration.",
          figure: acctTable(
            ["Forest balance", "Trees per year"],
            [
              ["Regeneration", "500"],
              ["Sustainable harvest", "400"],
              ["Surplus", "?"],
            ],
            { caption: "Regeneration versus sustainable harvest" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Annual surplus", answer: 100 },
              { label: "Harvest percentage", answer: 80 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sustainable yield",
                statement: "Harvest must not exceed regeneration.",
              },
            ],
            steps: [
              {
                reasoning: "Surplus = $500-400=100$ trees per year.",
                working: "500-400=100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Harvest percentage = $400/500\\times100=80\\%$.",
                working: "400/500=0.80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Surplus = 100 trees/year; harvest = 80% of regeneration",
          },
        },
        {
          id: "mypb5-u3-cons-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rare species is threatened by habitat loss and poaching.",
          parts: [
            {
              label: "a",
              prompt:
                "Compare one in situ and one ex situ conservation strategy.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Evaluate which strategy is more appropriate if the habitat is being destroyed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Conservation strategies",
                statement:
                  "In situ protects habitats; ex situ protects individuals outside their habitat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "In situ could protect a reserve and anti-poaching laws.",
                working: "in\\text{ situ}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Ex situ could use captive breeding or a seed bank as insurance.",
                working: "ex\\text{ situ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "If habitat destruction is severe, ex situ may preserve the species temporarily.",
                working: "ex\\text{ situ insurance}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Long-term survival still requires habitat protection or restoration for in situ recovery.",
                working: "habitat\\text{ needed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "In situ protects ecosystems; ex situ provides insurance, but habitat restoration/protection is still needed long term.",
          },
        },
        {
          id: "mypb5-u3-cons-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A protected area covers 200 km$^2$ of a 1000 km$^2$ region. Calculate the percentage protected and the unprotected area.",
          figure: acctTable(
            ["Area", "Size (km²)"],
            [
              ["Protected area", "200"],
              ["Total region", "1000"],
              ["Unprotected", "?"],
            ],
            { caption: "Protected versus unprotected land" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Protected percentage", answer: 20 },
              { label: "Unprotected area (km^2)", answer: 800 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Protected area",
                statement:
                  "Percentage protected = protected area / total area × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Percentage protected = $200/1000\\times100=20\\%$.",
                working: "200/1000=0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Unprotected area = $1000-200=800$ km$^2$.",
                working: "1000-200=800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20% protected; 800 km$^2$ unprotected",
          },
        },
        {
          id: "mypb5-u3-cons-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many ex situ conservation approaches are named in the lesson?",
          figure: acctTable(
            ["Ex situ approach", "1", "2", "3", "4"],
            [["Example", "Zoos/aquaria", "Botanical gardens", "Seed banks", "Captive breeding"]],
            { caption: "Ex situ conservation approaches" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Ex situ approaches", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ex situ conservation",
                statement:
                  "Ex situ approaches include zoos/aquaria, botanical gardens, seed banks and captive breeding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zoos/aquaria, botanical gardens, seed banks and captive breeding give four approaches.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4 approaches",
          },
        },
        {
          id: "mypb5-u3-cons-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A rhino population is 50 individuals. Captive breeding adds 8 per year and deaths remove 5 per year. Calculate the net annual change and the population after 2 years.",
          figure: acctTable(
            ["Yearly change", "Individuals"],
            [
              ["Starting population", "50"],
              ["Captive breeding adds", "+8"],
              ["Deaths remove", "−5"],
              ["Net change per year", "?"],
            ],
            { caption: "Rhino population balance" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Net annual change", answer: 3 },
              { label: "Population after 2 years", answer: 56 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Population change",
                statement: "Net change = births - deaths.",
              },
            ],
            steps: [
              {
                reasoning: "Net annual change = $8-5=3$ individuals.",
                working: "8-5=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After 2 years = $50+2\\times3=56$ individuals.",
                working: "50+6=56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Net +3/year; population = 56 after 2 years",
          },
        },
        {
          id: "mypb5-u3-cons-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Sustainable use aims to manage resources without depleting them.",
          parts: [
            { label: "a", prompt: "Define sustainable yield.", marks: 2 },
            {
              label: "b",
              prompt:
                "Give one example of a certification scheme for sustainable products.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sustainable yield",
                statement:
                  "Resources are harvested at or below the rate at which they regenerate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sustainable yield means harvest rate does not exceed regeneration rate.",
                working: "harvest\\le regen",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "This allows the resource to be used indefinitely without depletion.",
                working: "indefinite\\text{ use}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Any valid certification, e.g. FSC for timber or MSC for fish.",
                working: "certification",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The label informs consumers that the product was sustainably sourced.",
                working: "consumer\\text{ information}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sustainable yield = harvest ≤ regeneration; FSC/MSC certification labels sustainable products.",
          },
        },
        {
          id: "mypb5-u3-cons-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What does CITES do?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It regulates international trade in endangered species",
              },
              { id: "b", text: "It creates zoos only" },
              { id: "c", text: "It measures biodiversity" },
              { id: "d", text: "It bans all agriculture" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CITES",
                statement:
                  "CITES regulates trade in endangered species to protect them from overexploitation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It is an international agreement controlling wildlife trade.",
                working: "CITES",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It regulates international trade in endangered species",
          },
        },
        {
          id: "mypb5-u3-cons-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A fishery has a sustainable yield of 150 tonnes and a quota of 120 tonnes. Calculate how far below the sustainable yield the quota is and the quota as a percentage of the yield.",
          figure: acctTable(
            ["Fishery limit", "Catch (tonnes)"],
            [
              ["Sustainable yield", "150"],
              ["Quota", "120"],
              ["Below yield", "?"],
            ],
            { caption: "Quota versus sustainable yield" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Below yield (tonnes)", answer: 30 },
              { label: "Quota percentage", answer: 80 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sustainable quota",
                statement: "Quota should not exceed sustainable yield.",
              },
            ],
            steps: [
              {
                reasoning: "Below yield = $150-120=30$ tonnes.",
                working: "150-120=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Quota percentage = $120/150\\times100=80\\%$.",
                working: "120/150=0.80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 tonnes below yield; quota = 80%",
          },
        },
        {
          id: "mypb5-u3-cons-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Individuals and governments can support conservation.",
          parts: [
            {
              label: "a",
              prompt:
                "State two individual actions that support sustainability.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State one international agreement that coordinates conservation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation action",
                statement:
                  "Sustainable choices and international agreements reduce biodiversity loss.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any two valid actions, e.g. reduce consumption, choose certified products, support protected areas or restore habitat.",
                working: "actions",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Each action must be specific and conservation-related.",
                working: "specific",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Any valid agreement, e.g. CITES or the Convention on Biological Diversity.",
                working: "agreement",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It coordinates global action on trade, targets or protected areas.",
                working: "global\\text{ coordination}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Individuals can reduce consumption and choose sustainable products; CITES/CBD coordinate global action.",
          },
        },
        {
          id: "mypb5-u3-cons-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the purpose of a wildlife corridor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To stop all migration" },
              {
                id: "b",
                text: "To connect habitats and allow movement between populations",
              },
              { id: "c", text: "To keep animals in zoos" },
              { id: "d", text: "To increase pollution" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Wildlife corridor",
                statement:
                  "Corridors link habitats, allowing gene flow and reducing isolation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "They help maintain genetic diversity and population viability.",
                working: "corridor",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To connect habitats and allow movement between populations",
          },
        },
        {
          id: "mypb5-u3-cons-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When is captive breeding most useful?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "When a species is endangered and needs numbers increased before reintroduction",
              },
              { id: "b", text: "Only when a species is extinct" },
              {
                id: "c",
                text: "Never, because it replaces in situ conservation",
              },
              { id: "d", text: "When habitat is abundant and stable" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Captive breeding",
                statement:
                  "Captive breeding increases numbers of endangered species for possible reintroduction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It is an ex situ insurance strategy, not a replacement for habitat protection.",
                working: "captive\\text{ breeding}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** When a species is endangered and needs numbers increased before reintroduction",
          },
        },
        {
          id: "mypb5-u3-cons-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a fishery's catch data over four years. Calculate the total catch over the four years, the mean annual catch, and the percentage by which year 4's catch exceeds the sustainable yield of 140 tonnes.",
          figure: acctTable(
            ["Year", "1", "2", "3", "4"],
            [["Catch (tonnes)", "120", "130", "135", "150"]],
            { caption: "Annual fishery catch over four years" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total catch (tonnes)", answer: 535 },
              { label: "Mean annual catch (tonnes)", answer: 133.75 },
              { label: "Year 4 excess over yield (%)", answer: 7.14 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fishery statistics",
                statement:
                  "Mean = total / years; percentage excess = (catch − yield) / yield × 100.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total catch = $120+130+135+150=535$ tonnes.",
                working: "120+130+135+150=535",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mean = $535/4=133.75$ tonnes per year.",
                working: "535/4=133.75",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Year 4 exceeds yield by $150-140=10$ tonnes: $10/140\\times100=7.14\\%$.",
                working: "10/140=0.0714",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "535 tonnes; 133.75 tonnes/year; 7.14%",
          },
        },
      ],
    },
  ],
};
