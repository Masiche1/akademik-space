import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  populationCurveFigure,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "mypb5-u3-lesson-3-1",
  code: "3-1",
  title: "Population Dynamics and Nutrient Cycles",
  goal: "I CAN explain population growth, carrying capacity and succession, and describe the carbon and nitrogen cycles in detail.",
  standards: [
    "Key concept: Change",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Population",
      definition:
        "Group of organisms of the same species living in a particular area at a particular time.",
    },
    {
      term: "Carrying capacity (K)",
      definition:
        "Maximum population size an environment can sustain indefinitely given available resources.",
    },
    {
      term: "Succession",
      definition:
        "Directional change in community composition over time, from pioneer species to climax community.",
    },
    {
      term: "Pioneer species",
      definition:
        "First organisms to colonise bare habitat; typically small, fast-reproducing and hardy.",
    },
    {
      term: "Decomposer",
      definition:
        "Organism (bacteria, fungi) that breaks down dead organic matter, releasing nutrients.",
    },
    {
      term: "Nitrification",
      definition:
        "Conversion of ammonia to nitrites then nitrates by bacteria, making nitrogen available to plants.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u3-populations",
      title: "Population growth and succession",
      skill:
        "Interpret population growth curves, explain carrying capacity and limiting factors, and describe ecological succession.",
      lesson: {
        sections: [
          {
            heading: "Population growth",
            figure: populationCurveFigure(
              "S-shaped population growth curve with lag, exponential, deceleration and stationary phases",
            ),
            body: "In unlimited resources, populations grow **exponentially** ($N = N_0 e^{rt}$): the S-curve shows **lag phase** (slow start), **log/exponential phase** (rapid growth), **deceleration** (resources tighten) and **stationary phase** at **carrying capacity K**. If overshoot occurs, a **crash** may follow. **Density-dependent** factors (food, disease, predation) intensify with crowding; **density-independent** factors (fire, frost) act regardless of density.",
          },
          {
            heading: "Limiting factors and competition",
            figure: compareTables(
              {
                title: "Density-dependent factors",
                columns: ["Factor", "How it acts"],
                rows: [
                  ["Food shortage", "Worsens as numbers rise"],
                  ["Disease", "Spreads faster in crowds"],
                  ["Predation / competition", "Intensifies with density"],
                ],
              },
              {
                title: "Density-independent factors",
                columns: ["Factor", "How it acts"],
                rows: [
                  ["Fire", "Acts regardless of population size"],
                  ["Flood / frost", "Kills proportionally at any density"],
                  ["Volcanic eruption", "Sudden, density-independent kill"],
                ],
              },
              { caption: "Density-dependent vs density-independent limiting factors" },
            ),
            body: "**Abiotic limits**: light, water, temperature, nutrients. **Biotic limits**: food availability, predators, parasites, competition. Intraspecific competition within a species and interspecific competition between species regulate numbers. Predator–prey cycles oscillate: more prey → more predators → fewer prey → fewer predators.",
          },
          {
            heading: "Succession",
            figure: processFigure(
              [
                { title: "Pioneers", subtitle: "Lichens and mosses colonise bare rock", icon: "leaf" },
                { title: "Grasses & shrubs", subtitle: "Soil builds; small plants establish", icon: "git-branch" },
                { title: "Trees", subtitle: "Woody species dominate", icon: "leaf" },
                { title: "Climax community", subtitle: "Relatively stable final community", icon: "check-circle" },
              ],
              { caption: "Primary succession from bare rock to climax" },
            ),
            body: "**Primary succession** starts on bare rock or lava (lichens/mosses → grasses → shrubs → trees). **Secondary succession** follows disturbance of an existing community (faster, soil remains). Pioneer species modify the environment — soil builds, shade increases — enabling later species. The final relatively stable **climax community** may take decades to centuries.",
          },
        ],
        keyFormulas: [
          {
            name: "Exponential growth",
            statement: "dN/dt = rN — rate proportional to population size",
          },
          {
            name: "Carrying capacity",
            statement:
              "K = maximum sustainable population; births ≈ deaths at K",
          },
          {
            name: "Succession sequence",
            statement: "Pioneers → grasses/shrubs → trees (climax community)",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["Hour", "0", "1", "2", "3", "4"],
            [["Bacteria", "100", "200", "400", "800", "1600"]],
            { caption: "Bacterial population doubling every hour" },
          ),
          problem:
            "A population of 100 bacteria doubles every hour. How many after 4 hours?",
          solution:
            "Exponential growth: $100 \\times 2^4 = 100 \\times 16 = 1600$ bacteria.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-pop-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is carrying capacity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The maximum population size an environment can sustain",
              },
              { id: "b", text: "The fastest rate of population growth" },
              { id: "c", text: "The number of predators in an area" },
              { id: "d", text: "The smallest viable population" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carrying capacity",
                statement:
                  "K is the population size where resource supply matches demand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "K represents sustainable population limited by resources.",
                working: "\\text{K = max sustainable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Maximum population size an environment can sustain",
            commonErrors: ["Confusing K with growth rate."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-pop-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which is a density-dependent limiting factor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A flood" },
              { id: "b", text: "Competition for food" },
              { id: "c", text: "An early frost" },
              { id: "d", text: "A volcanic eruption" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Density-dependent factor",
                statement:
                  "Effect intensifies as population density rises — food, disease, competition.",
              },
            ],
            steps: [
              {
                reasoning: "Competition for food worsens as numbers increase.",
                working: "\\text{density-dependent}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Natural disasters act regardless of density — they are density-independent.",
                working: "\\text{disasters = independent}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Competition for food",
            commonErrors: [
              "Choosing a natural disaster — those are density-independent.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-pop-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "After a forest fire destroys vegetation but leaves soil intact, grasses and shrubs quickly regrow followed by trees. What type of succession is this and why is it faster than primary succession?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pioneer stage — no soil exists" },
              {
                id: "b",
                text: "Primary succession — soil must form from rock first",
              },
              { id: "c", text: "Climax community — succession is complete" },
              {
                id: "d",
                text: "Secondary succession — surviving soil, seeds and organic matter speed recovery",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Secondary succession",
                statement:
                  "Recovery after disturbance with soil intact proceeds faster than primary succession on bare rock.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Soil remaining means pioneer stages can be skipped or shortened.",
                working: "\\text{soil intact}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Surviving seeds, roots and organic matter accelerate recolonisation.",
                working: "\\text{seeds + soil}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This is secondary succession.",
                working: "\\text{secondary}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Secondary succession — surviving soil, seeds and organic matter speed recovery",
            commonErrors: [
              "Calling it primary — primary begins on lifeless substrate with no soil.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-pop-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A conservation team monitors a deer population introduced to an island reserve.",
          parts: [
            {
              label: "a",
              prompt:
                "State a hypothesis predicting how the deer population will change over five years.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify the independent and dependent variables in a monitoring study.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how the team could estimate the deer population size without counting every animal.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the impact of introducing deer on the island's plant communities and food web.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population ecology",
                statement:
                  "Populations are regulated by resources; introduced species can alter community structure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Prediction: population will grow exponentially then stabilise at carrying capacity as resources limit growth.",
                working: "\\text{S-curve}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning:
                  "Hypothesis is testable with a clear expected pattern.",
                working: "\\text{testable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Independent: time (or resources available); dependent: population size/number of deer counted.",
                working: "\\text{IV time, DV numbers}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both variables correctly identified.",
                working: "\\text{both}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Mark-recapture: capture, mark, release, recapture later and estimate N from proportion marked.",
                working: "\\text{mark-recapture}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Method described with enough detail to be repeatable.",
                working: "\\text{repeatable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Impact: deer browse vegetation, reduce plant diversity, may starve if K exceeded; also provide food for predators.",
                working: "\\text{grazing impact}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Balanced evaluation of benefit and harm.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) growth to carrying capacity; (b) IV = time/resources, DV = population size; (c) mark-recapture estimate; (d) deer may overgraze plants but support predators — management needed",
            commonErrors: [
              "In (c), proposing a full count — mark-recapture is the standard indirect estimate.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-pop-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many phases are shown in the population growth curve?",
          figure: acctTable(
            ["Phase", "1", "2", "3", "4"],
            [["Name", "Lag", "Log/exponential", "Deceleration", "Stationary"]],
            { caption: "Phases of the S-shaped growth curve" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Growth phases", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Population growth phases",
                statement:
                  "The S-curve shows lag, log/exponential, deceleration and stationary phases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lag, log/exponential, deceleration and stationary give four phases.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4 phases",
          },
        },
        {
          id: "mypb5-u3-pop-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A bacterial population starts at 50 cells and doubles every hour. Calculate the population after 3 hours and the number of doublings.",
          figure: acctTable(
            ["Time (h)", "0", "1", "2", "3"],
            [["Cells", "50", "100", "200", "400"]],
            { caption: "Doubling every hour" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Population after 3 h", answer: 400 },
              { label: "Doublings", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Exponential growth",
                statement: "Population = initial × $2^{doublings}$.",
              },
            ],
            steps: [
              {
                reasoning: "Three doublings give $50\\times2^3=400$ cells.",
                working: "50\\times8=400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The stated number of doublings is 3.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 cells after 3 doublings",
          },
        },
        {
          id: "mypb5-u3-pop-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A population grows rapidly after colonising a new habitat.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the typical stages of an S-shaped population growth curve.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain two density-dependent limiting factors.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Population growth",
                statement:
                  "Growth is slow in lag phase, rapid in log phase, then slows near carrying capacity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Lag phase has slow growth, followed by exponential/log phase.",
                working: "lag\\to log",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Deceleration and stationary phase occur as resources approach carrying capacity.",
                working: "stationary",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Density-dependent factors include food shortage, disease and predation.",
                working: "food+disease+predation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "They intensify as population density increases.",
                working: "density\\uparrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "S-curve has lag, log, deceleration and stationary phases; density-dependent limits include food, disease and predation.",
          },
        },
        {
          id: "mypb5-u3-pop-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A habitat has carrying capacity $K=500$ and currently supports 300 individuals. Calculate the population as a percentage of K and the number of individuals that could still be added sustainably.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Current population", "300"],
              ["Carrying capacity $K$", "500"],
            ],
            { caption: "Population relative to carrying capacity" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage of K", answer: 60 },
              { label: "Remaining capacity", answer: 200 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Carrying capacity",
                statement: "Percentage of K = population / K × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Percentage = $300/500\\times100=60\\%$.",
                working: "300/500=0.60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remaining capacity = $500-300=200$ individuals.",
                working: "500-300=200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60% of K; 200 individuals remaining",
          },
        },
        {
          id: "mypb5-u3-pop-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "During which phase does population growth occur most rapidly?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stationary phase" },
              { id: "b", text: "Log/exponential phase" },
              { id: "c", text: "Lag phase" },
              { id: "d", text: "Extinction phase" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Log phase",
                statement:
                  "During log/exponential phase resources are abundant and growth is fastest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Growth rate is proportional to population size when resources are unlimited.",
                working: "log\\text{ phase}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Log/exponential phase",
          },
        },
        {
          id: "mypb5-u3-pop-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A population increases from 100 to 1600 in four generations with unlimited resources. Calculate the fold increase and the number of generations.",
          figure: acctTable(
            ["Generation", "0", "1", "2", "3", "4"],
            [["Population", "100", "200", "400", "800", "1600"]],
            { caption: "Population over four generations" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Fold increase", answer: 16 },
              { label: "Generations", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fold increase",
                statement: "Fold increase = final / initial population.",
              },
            ],
            steps: [
              {
                reasoning: "Fold increase = $1600/100=16$.",
                working: "1600/100=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The stated number of generations is 4.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16-fold increase over 4 generations",
          },
        },
        {
          id: "mypb5-u3-pop-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Bare rock is gradually colonised by lichens, mosses, grasses, shrubs and finally trees.",
          parts: [
            {
              label: "a",
              prompt:
                "Name this process and state whether it is primary or secondary succession.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how pioneer species modify the environment for later species.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Succession",
                statement:
                  "Succession is directional change in community composition over time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "This is succession on bare rock without soil.",
                working: "succession",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Because it starts on bare rock, it is primary succession.",
                working: "primary",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Pioneers such as lichens and mosses break down rock and add organic matter.",
                working: "soil\\text{ formation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They create conditions, such as soil and shade, that allow grasses, shrubs and trees to establish.",
                working: "habitat\\text{ modification}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Primary succession; pioneers build soil and modify conditions for later species.",
          },
        },
        {
          id: "mypb5-u3-pop-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which factor is density-dependent?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Disease spreading faster when population density is high",
              },
              { id: "b", text: "A volcanic eruption" },
              { id: "c", text: "A flood" },
              { id: "d", text: "A frost killing plants regardless of density" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Density-dependent factor",
                statement:
                  "Its effect changes with population density, e.g. disease, food shortage and predation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Frost, volcanoes and floods act regardless of density.",
                working: "density\\text{ dependent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Disease spreading faster when population density is high",
          },
        },
        {
          id: "mypb5-u3-pop-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Prey numbers rise from 100 to 200 while predator numbers rise from 20 to 40. Calculate the increase in prey, the increase in predators and the ratio of prey increase to predator increase.",
          figure: acctTable(
            ["Group", "Before", "After", "Increase"],
            [
              ["Prey", "100", "200", "?"],
              ["Predators", "20", "40", "?"],
            ],
            { caption: "Prey–predator population changes" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Prey increase", answer: 100 },
              { label: "Predator increase", answer: 20 },
              { label: "Ratio", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Population change",
                statement:
                  "Increase = final - initial; ratio = prey increase / predator increase.",
              },
            ],
            steps: [
              {
                reasoning: "Prey increase = $200-100=100$.",
                working: "200-100=100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Predator increase = $40-20=20$.",
                working: "40-20=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio = $100/20=5$.",
                working: "100/20=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Prey +100, predators +20, ratio 5",
          },
        },
        {
          id: "mypb5-u3-pop-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which organisms are usually pioneer species?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Small hardy fast-reproducing organisms such as lichens",
              },
              { id: "b", text: "Large slow-growing trees" },
              { id: "c", text: "Top predators" },
              { id: "d", text: "Domestic animals" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pioneer species",
                statement:
                  "Pioneers are hardy, fast-colonising organisms that tolerate harsh conditions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lichens and mosses can survive on bare rock and start soil formation.",
                working: "pioneers",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Small hardy fast-reproducing organisms such as lichens",
          },
        },
        {
          id: "mypb5-u3-pop-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What distinguishes secondary succession from primary succession?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Secondary succession starts on bare rock" },
              { id: "b", text: "Secondary succession has no climax community" },
              { id: "c", text: "Secondary succession cannot produce trees" },
              {
                id: "d",
                text: "Secondary succession occurs where soil and some organisms remain after disturbance",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Succession types",
                statement:
                  "Primary starts without soil; secondary starts after disturbance with soil remaining.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Remaining soil makes secondary succession faster than primary.",
                working: "soil remains",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Secondary succession occurs where soil and some organisms remain after disturbance",
          },
        },
        {
          id: "mypb5-u3-pop-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is a climax community?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A population below carrying capacity" },
              {
                id: "b",
                text: "A relatively stable final community in succession",
              },
              { id: "c", text: "A community destroyed by fire" },
              { id: "d", text: "The first organisms to arrive" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Climax community",
                statement:
                  "The climax community is the relatively stable endpoint of succession.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It is usually dominated by late-successional species such as trees.",
                working: "climax",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A relatively stable final community in succession",
          },
        },
      ],
    },
    {
      id: "mypb5-u3-nutrient-cycles",
      title: "Carbon and nitrogen cycles",
      skill:
        "Describe the processes moving carbon and nitrogen through ecosystems and explain human impacts on the cycles.",
      lesson: {
        sections: [
          {
            heading: "The carbon cycle",
            figure: processFigure(
              [
                { title: "Atmosphere", subtitle: "CO₂ reservoir", icon: "globe" },
                { title: "Photosynthesis", subtitle: "Producers fix CO₂ into glucose", icon: "leaf" },
                { title: "Consumers & decomposers", subtitle: "Respiration releases CO₂", icon: "repeat" },
                { title: "Fossil fuels & oceans", subtitle: "Combustion and dissolution return or store carbon", icon: "database" },
              ],
              { layout: "cycle", loop: true, caption: "The carbon cycle" },
            ),
            body: "Carbon moves between the atmosphere (CO$_2$), producers (photosynthesis fixes it into glucose), consumers (respiration releases it), decomposers and fossil fuels. **Photosynthesis** removes CO$_2$; **cellular respiration** and **combustion** of fossil fuels release it. Oceans act as a carbon sink via dissolution; **ocean acidification** results when absorbed CO$_2$ forms carbonic acid.",
          },
          {
            heading: "The nitrogen cycle",
            figure: processFigure(
              [
                { title: "N₂ gas", subtitle: "Atmospheric nitrogen, unusable by plants", icon: "globe" },
                { title: "Fixation", subtitle: "Rhizobium or lightning → ammonia", icon: "leaf" },
                { title: "Nitrification", subtitle: "Ammonia → nitrites → nitrates", icon: "arrow-right" },
                { title: "Plants → animals", subtitle: "Nitrates absorbed; proteins built; decomposers return ammonia", icon: "repeat" },
                { title: "Denitrification", subtitle: "Nitrates → N₂, completing the cycle", icon: "check-circle" },
              ],
              { layout: "cycle", loop: true, caption: "The nitrogen cycle" },
            ),
            body: "Atmospheric N$_2$ is unusable by plants. **Nitrogen fixation** (by Rhizobium in legume root nodules or lightning) converts N$_2$ to ammonia. **Nitrification** converts ammonia → nitrites → nitrates for plant uptake. Plants incorporate nitrogen into proteins; consumers obtain it by eating. **Decomposers** return ammonia. **Denitrification** converts nitrates back to N$_2$, completing the cycle.",
          },
          {
            heading: "Human impacts",
            figure: compareTables(
              {
                title: "Fossil fuels",
                columns: ["Impact", "Mechanism"],
                rows: [
                  ["Rising atmospheric CO₂", "Combustion releases stored carbon"],
                  ["Climate change", "Enhanced greenhouse effect"],
                ],
              },
              {
                title: "Fertilisers",
                columns: ["Impact", "Mechanism"],
                rows: [
                  ["Eutrophication", "Nitrate/nitrite leaching fuels algal blooms"],
                  ["Oxygen depletion", "Decomposition kills aquatic life"],
                ],
              },
              { caption: "Human impacts on nutrient cycles" },
            ),
            body: "Burning fossil fuels raises atmospheric CO$_2$, driving the **greenhouse effect** and climate change. Synthetic fertilisers add nitrates/nitrites that **leach** into waterways, causing **eutrophication** — algal blooms deplete oxygen, killing aquatic life. Understanding cycles shows why nutrient management matters.",
          },
        ],
        keyFormulas: [
          {
            name: "Carbon fixation",
            statement:
              "CO2 + water → glucose + O2 (photosynthesis); respiration reverses it",
          },
          {
            name: "Nitrogen sequence",
            statement:
              "N2 →(fixation)→ NH3 →(nitrification)→ NO3− → plants → decomposers → denitrification → N2",
          },
          {
            name: "Eutrophication",
            statement:
              "Nutrient enrichment → algal bloom → decomposition → oxygen depletion → fish kills",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Nitrate fertiliser", subtitle: "Excess nitrate added to fields", icon: "flask" },
              { title: "Runoff", subtitle: "Nitrates leach into the river", icon: "droplets" },
              { title: "Algal bloom", subtitle: "Algae flourish — eutrophication", icon: "leaf" },
              { title: "Decomposition", subtitle: "Decomposers consume dissolved oxygen", icon: "repeat" },
              { title: "Hypoxia", subtitle: "Fish and invertebrates die", icon: "x-circle" },
            ],
            { caption: "Sequence of events leading to eutrophication" },
          ),
          problem:
            "A farmer adds excess nitrate fertiliser to fields beside a river. Explain the likely sequence of events in the river.",
          solution:
            "Nitrates leach into the river → algae flourish (eutrophication) → algae die → decomposers multiply and consume dissolved oxygen → fish and invertebrates die from hypoxia.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-nutrient-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process converts atmospheric nitrogen (N$_2$) into a form plants can use?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Respiration" },
              { id: "b", text: "Photosynthesis" },
              { id: "c", text: "Nitrogen fixation" },
              { id: "d", text: "Denitrification" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen fixation",
                statement:
                  "Conversion of N2 gas to ammonia by bacteria or lightning.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fixation makes atmospheric N2 available to living things.",
                working: "\\text{fixation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Nitrogen fixation",
            commonErrors: [
              "Choosing nitrification — that converts ammonia to nitrates, not N2 to ammonia.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-nutrient-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which pair of processes removes CO$_2$ from and returns CO$_2$ to the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transpiration and combustion" },
              { id: "b", text: "Decomposition and evaporation" },
              { id: "c", text: "Photosynthesis and cellular respiration" },
              { id: "d", text: "Nitrogen fixation and denitrification" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carbon cycle",
                statement:
                  "Photosynthesis fixes CO2; respiration, decomposition and combustion release it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Photosynthesis consumes CO2; respiration releases it.",
                working: "\\text{photosynthesis/respiration}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These are the dominant opposing fluxes in the cycle.",
                working: "\\text{opposing fluxes}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Photosynthesis and cellular respiration",
            commonErrors: [
              "Choosing decomposition alone — it releases CO2 but is not paired with a removal process here.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-nutrient-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Legume crops such as beans are planted in rotation with cereals. Explain the benefit using knowledge of the nitrogen cycle.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Legumes release oxygen that kills soil bacteria",
              },
              {
                id: "b",
                text: "Legumes absorb all nitrates, preventing leaching",
              },
              { id: "c", text: "Legumes convert nitrates directly to N2 gas" },
              {
                id: "d",
                text: "Legumes fix nitrogen via Rhizobium in root nodules, enriching soil for following crops",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Nitrogen fixation in agriculture",
                statement:
                  "Rhizobium symbiosis adds fixed nitrogen to soil, reducing fertiliser demand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rhizobium bacteria in legume root nodules fix atmospheric N2.",
                working: "\\text{Rhizobium}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fixed nitrogen enters soil organic matter for subsequent crops.",
                working: "\\text{soil enrichment}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Choose the option describing this benefit.",
                working: "\\text{rotation benefit}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Legumes fix nitrogen via Rhizobium in root nodules, enriching soil for following crops",
            commonErrors: [
              "Claiming legumes remove nitrates — they add nitrogen, not remove it.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-nutrient-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A lake downstream from farmland shows algal blooms each summer.",
          parts: [
            {
              label: "a",
              prompt: "State a hypothesis explaining the summer algal blooms.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify the independent and dependent variables in a test of this hypothesis.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how a scientist could measure nutrient levels in the lake.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate one farming practice that could reduce the blooms and its possible drawback.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Nutrient enrichment fuels algal growth; decomposition then depletes oxygen.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Hypothesis: nitrate/nitrite fertiliser runoff increases in summer, causing algal blooms.",
                working: "\\text{nutrient hypothesis}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Hypothesis is specific and testable.",
                working: "\\text{testable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Independent: nutrient concentration/runoff; dependent: algal biomass or bloom occurrence.",
                working: "\\text{IV nutrients, DV algae}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both variables identified correctly.",
                working: "\\text{both}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Collect water samples at sites upstream/downstream; test with nitrate/nitrite kits or send for laboratory analysis.",
                working: "\\text{water sampling}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Method is repeatable and quantitative.",
                working: "\\text{quantitative}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Practice: buffer strips, reduced fertiliser, precision agriculture; drawback: lower yields or higher costs for farmers.",
                working: "\\text{mitigation + drawback}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Balanced evaluation with a drawback acknowledged.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fertiliser runoff → nutrient enrichment → blooms; (b) IV = nutrient level, DV = algal growth; (c) sample water and measure nitrate/nitrite; (d) buffer strips/precision fertiliser reduce runoff but cost yield or money",
            commonErrors: [
              "In (c), proposing to count fish — that measures the effect, not the nutrient cause.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-nutrient-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to the carbon cycle description, how many named processes release carbon dioxide?",
          response: {
            type: "numeric",
            parts: [{ label: "CO2-releasing processes", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carbon cycle",
                statement:
                  "Cellular respiration and combustion release carbon dioxide to the atmosphere.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Respiration and combustion are the two named CO$_2$ release processes.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 processes",
          },
        },
        {
          id: "mypb5-u3-nutrient-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A forest absorbs 1000 units of carbon dioxide and respiration releases 400 units. Calculate the net carbon stored and the carbon released.",
          figure: acctTable(
            ["Flux", "Carbon (units)"],
            [
              ["Absorbed by photosynthesis", "1000"],
              ["Released by respiration", "400"],
              ["Net stored", "?"],
            ],
            { caption: "Carbon balance of a forest" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Net carbon stored", answer: 600 },
              { label: "Carbon released", answer: 400 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Carbon balance",
                statement: "Net storage = carbon fixed - carbon released.",
              },
            ],
            steps: [
              {
                reasoning: "Net storage = $1000-400=600$ units.",
                working: "1000-400=600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The stated release is 400 units.",
                working: "400",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "600 units net stored; 400 units released",
          },
        },
        {
          id: "mypb5-u3-nutrient-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Atmospheric nitrogen must be made available to plants.",
          parts: [
            {
              label: "a",
              prompt: "Describe nitrogen fixation and nitrification.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how nitrogen returns to the atmosphere.",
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
                  "N$_2$ is fixed to ammonia, nitrified to nitrate, used by plants, returned by decomposers and denitrified to N$_2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Nitrogen fixation converts N$_2$ to ammonia, e.g. by Rhizobium or lightning.",
                working: "N_2\\to NH_3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Nitrification converts ammonia to nitrites then nitrates for plant uptake.",
                working: "NH_3\\to NO_3^-",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Decomposers break down proteins and return ammonia to soil.",
                working: "decomposers",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Denitrification converts nitrates back to atmospheric N$_2$.",
                working: "NO_3^-\\to N_2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fixation makes ammonia, nitrification makes nitrate; decomposers recycle nitrogen and denitrification returns N$_2$ to air.",
          },
        },
        {
          id: "mypb5-u3-nutrient-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The nitrogen cycle includes fixation, nitrification, plant uptake, decomposition and denitrification. Count the main processes and state how many major human impacts on nutrient cycles are described in the lesson.",
          figure: acctTable(
            ["Item", "Count"],
            [
              ["Nitrogen-cycle processes", "5"],
              ["Major human impacts", "2"],
            ],
            { caption: "Processes and human impacts in the cycles" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Nitrogen processes", answer: 5 },
              { label: "Major human impacts", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen cycle",
                statement:
                  "The cycle converts N$_2$ through ammonia and nitrate to proteins and back.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Five processes are listed: fixation, nitrification, uptake, decomposition and denitrification.",
                working: "5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Two major impacts are fossil-fuel combustion and fertiliser runoff/eutrophication.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 processes; 2 major human impacts",
          },
        },
        {
          id: "mypb5-u3-nutrient-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many nitrogen forms are linked during nitrification?",
          response: {
            type: "numeric",
            parts: [{ label: "Nitrogen forms", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrification",
                statement:
                  "Nitrification converts ammonia to nitrite and then nitrate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ammonia, nitrite and nitrate are the three linked forms.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 nitrogen forms",
          },
        },
        {
          id: "mypb5-u3-nutrient-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An algal bloom consumes 8 mg/L of dissolved oxygen from water containing 12 mg/L. Calculate the oxygen remaining and the amount consumed.",
          figure: acctTable(
            ["Measurement", "Dissolved oxygen (mg/L)"],
            [
              ["Before bloom", "12"],
              ["Consumed by decomposers", "−8"],
              ["After bloom", "?"],
            ],
            { caption: "Oxygen depletion during an algal bloom" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Oxygen remaining (mg/L)", answer: 4 },
              { label: "Oxygen consumed (mg/L)", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Algal decomposition by decomposers consumes dissolved oxygen.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen remaining = $12-8=4$ mg/L.",
                working: "12-8=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The stated consumption is 8 mg/L.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 mg/L remaining; 8 mg/L consumed",
          },
        },
        {
          id: "mypb5-u3-nutrient-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Carbon moves between the atmosphere, organisms, oceans and fossil fuels.",
          parts: [
            {
              label: "a",
              prompt:
                "Name two processes that remove carbon dioxide from the atmosphere.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Name two processes that release carbon dioxide.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carbon cycle",
                statement:
                  "Photosynthesis and ocean uptake remove CO$_2$; respiration and combustion release it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Photosynthesis fixes CO$_2$ into glucose in producers.",
                working: "photosynthesis",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Oceans absorb CO$_2$ by dissolution, acting as a carbon sink.",
                working: "ocean\\text{ sink}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Cellular respiration releases CO$_2$ from organisms.",
                working: "respiration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Combustion of fossil fuels releases stored carbon as CO$_2$.",
                working: "combustion",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Removal: photosynthesis and ocean uptake; release: respiration and fossil-fuel combustion.",
          },
        },
        {
          id: "mypb5-u3-nutrient-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which process returns nitrogen gas to the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transpiration" },
              { id: "b", text: "Denitrification" },
              { id: "c", text: "Nitrification" },
              { id: "d", text: "Nitrogen fixation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denitrification",
                statement:
                  "Denitrifying bacteria convert nitrates back to atmospheric N$_2$.",
              },
            ],
            steps: [
              {
                reasoning: "Denitrification completes the nitrogen cycle.",
                working: "NO_3^-\\to N_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Denitrification",
          },
        },
        {
          id: "mypb5-u3-nutrient-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A simplified nitrogen cycle contains six processes. Count the main processes and the number of nitrogen forms mentioned: N$_2$, NH$_3$, NO$_2^-$, NO$_3^-$ and protein.",
          figure: acctTable(
            ["Nitrogen form", "Formula"],
            [
              ["Nitrogen gas", "N$_2$"],
              ["Ammonia", "NH$_3$"],
              ["Nitrite", "NO$_2^-$"],
              ["Nitrate", "NO$_3^-$"],
              ["Protein", "organic N"],
            ],
            { caption: "Nitrogen forms in the cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Processes", answer: 6 },
              { label: "Nitrogen forms", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen forms",
                statement:
                  "Nitrogen cycles through gas, ammonia, nitrite, nitrate and organic compounds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The six processes are fixation, nitrification, uptake, protein formation, decomposition and denitrification.",
                working: "6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Five forms are listed in the stem.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 processes and 5 nitrogen forms",
          },
        },
        {
          id: "mypb5-u3-nutrient-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Fertiliser runoff enters a river.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the sequence of events that leads to eutrophication.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain one way this harms aquatic life.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement:
                  "Nutrient enrichment causes algal blooms; decomposition depletes oxygen.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Nitrates/nitrites leach into the river and fertilise algal growth.",
                working: "nutrients\\to algae",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Algae die and decomposers multiply, consuming dissolved oxygen.",
                working: "decomposition",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Low oxygen causes fish and invertebrates to die from hypoxia.",
                working: "hypoxia",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The loss of oxygen and biodiversity reduces ecosystem health.",
                working: "ecosystem\\text{ damage}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fertiliser causes algal blooms; decomposition depletes oxygen and kills aquatic organisms.",
          },
        },
        {
          id: "mypb5-u3-nutrient-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Where is biological nitrogen fixation commonly carried out?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In root nodules of legumes by Rhizobium" },
              { id: "b", text: "In the stomach only" },
              { id: "c", text: "In the lungs" },
              { id: "d", text: "In xylem vessels" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen fixation",
                statement:
                  "Rhizobium bacteria in legume root nodules fix atmospheric N$_2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The plant–bacterium mutualism provides usable nitrogen.",
                working: "Rhizobium",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** In root nodules of legumes by Rhizobium",
          },
        },
        {
          id: "mypb5-u3-nutrient-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does absorbing more CO$_2$ cause ocean acidification?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It increases salt concentration only" },
              { id: "b", text: "CO$_2$ forms carbonic acid in seawater" },
              { id: "c", text: "It removes oxygen from water" },
              { id: "d", text: "It stops all photosynthesis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ocean acidification",
                statement:
                  "Dissolved CO$_2$ reacts with water to form carbonic acid, lowering pH.",
              },
            ],
            steps: [
              {
                reasoning: "Lower pH harms coral and shell-forming organisms.",
                working: "carbonic\\text{ acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** CO$_2$ forms carbonic acid in seawater",
          },
        },
        {
          id: "mypb5-u3-nutrient-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows carbon fluxes in an ecosystem over one year. Calculate the net carbon stored by the ecosystem, the percentage of absorbed carbon released by respiration, and the total carbon processed through the atmosphere.",
          figure: acctTable(
            ["Carbon flux", "Amount (units)"],
            [
              ["Absorbed by photosynthesis", "2000"],
              ["Released by respiration", "1400"],
              ["Released by decomposition", "200"],
            ],
            { caption: "Annual carbon fluxes in the ecosystem" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Net carbon stored", answer: 400 },
              { label: "Percentage released by respiration", answer: 70 },
              { label: "Total processed through atmosphere", answer: 2000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Carbon balance",
                statement:
                  "Net storage = carbon absorbed − total carbon released; percentage = part / whole × 100.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Net stored = $2000-(1400+200)=400$ units.",
                working: "2000-1600=400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Respiration share = $1400/2000\\times100=70\\%$ of absorbed carbon.",
                working: "1400/2000=0.70",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "All 2000 units of absorbed carbon pass through the atmosphere as CO$_2$ fixed by producers.",
                working: "2000\\text{ units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 units net stored; 70%; 2000 units",
          },
        },
      ],
    },
  ],
};
