import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
  selectionFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "edialbio-u3-lesson-3-2",
  code: "3-2",
  title: "Evolution by Natural Selection",
  goal: "I CAN explain natural selection, speciation and evidence for evolution.",
  standards: ["IB3 Biodiversity, evolution and disease", "Evolution"],
  vocabulary: [
    {
      term: "Natural selection",
      definition:
        "Differential survival/reproduction of individuals with advantageous traits.",
    },
    {
      term: "Adaptation",
      definition:
        "Inherited feature improving survival/reproduction in environment.",
    },
    {
      term: "Speciation",
      definition: "Formation of new species from existing ones.",
    },
    {
      term: "Genetic drift",
      definition:
        "Random change in allele frequencies, important in small populations.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u3-selection",
      title: "Natural selection and adaptation",
      skill:
        "Explain how natural selection leads to adaptation and microevolution.",
      lesson: {
        sections: [
          {
            heading: "Mechanism",
            figure: selectionFigure(
              "Better-camouflaged moths survive predation — advantageous alleles increase",
            ),
            body: "1) Variation exists in populations (mutations, recombination). 2) Some variants better adapted → survive/reproduce more. 3) Advantageous alleles increase in frequency. 4) Over generations population changes. Classic example: Darwin's finches — beak shape adapted to food source.",
          },
          {
            heading: "Types of selection",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 8], [2, 5], [4, 2.5], [5, 1.5], [6, 2.5], [8, 5], [10, 8],
                  ],
                  color: "#7c3aed",
                  label: "stabilising (intermediate favoured)",
                },
                {
                  kind: "points",
                  points: [
                    [0, 8], [2, 6.5], [4, 4.5], [5, 3], [6, 2], [8, 1], [10, 0.5],
                  ],
                  color: "#1d4ed8",
                  label: "directional (one extreme favoured)",
                },
                {
                  kind: "points",
                  points: [
                    [0, 1], [2, 2], [4, 4], [5, 6], [6, 7], [8, 8], [10, 9],
                  ],
                  color: "#b45309",
                  label: "disruptive (both extremes favoured)",
                  dashed: true,
                },
              ],
              caption: "Three types of natural selection on a trait distribution",
            }),
            body: "Directional: favours one extreme (peppered moth darkening). Stabilising: favours intermediate (human birth weight). Disruptive: favours both extremes. Artificial selection: humans select traits (crop breeding, dog breeds).",
          },
          {
            heading: "Evidence",
            figure: compareTables(
              {
                title: "Homologous structures",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Definition", "Same evolutionary origin, different function"],
                  ["Example", "Whale flipper, bat wing, human arm"],
                  ["Significance", "Evidence of common ancestry"],
                ],
              },
              {
                title: "Analogous structures",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Definition", "Same function, different origin"],
                  ["Example", "Insect wing, bird wing, bat wing"],
                  ["Significance", "Convergent evolution"],
                ],
              },
              { caption: "Homologous vs analogous structures" },
            ),
            body: "Fossil record (gradual change), comparative anatomy (homologous structures — same origin different function; analogous — same function different origin), embryology (shared development), molecular biology (DNA/protein similarity).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how antibiotic resistance evolves in bacteria.",
          figure: processFigure(
            [
              { title: "Mutation", subtitle: "random resistance variant appears", icon: "repeat" },
              { title: "Antibiotic applied", subtitle: "susceptible bacteria killed", icon: "flask" },
              { title: "Resistant survive", subtitle: "reproduce preferentially", icon: "check-circle" },
              { title: "Population resistant", subtitle: "allele frequency rises", icon: "globe" },
            ],
            { layout: "row", caption: "Evolution of antibiotic resistance" },
          ),
          solution:
            "Mutation creates resistant variant; antibiotic kills susceptible bacteria; resistant survive and reproduce; allele frequency rises → population becomes resistant.",
        },
      },
      questions: [
        {
          id: "edialbio-evo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Natural selection acts on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Populations over generations" },
              { id: "b", text: "Individual organisms directly" },
              { id: "c", text: "Species intentionally" },
              { id: "d", text: "Ecosystems" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural selection",
                statement: "Allele frequency changes in populations.",
              },
            ],
            steps: [
              {
                reasoning: "Individuals don't evolve; populations do.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Populations",
          },
        },
        {
          id: "edialbio-evo-q2",
          difficulty: "core",
          totalMarks: 4,
          stem: "State the four steps of natural selection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Natural selection",
                statement: "Variation→selection→inheritance→change.",
              },
            ],
            steps: [
              {
                reasoning: "Variation exists in population.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Differential survival/reproduction (selection).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Advantageous traits inherited by offspring.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Allele frequencies change over generations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Variation, selection, inheritance, change",
            commonErrors: ["Saying individuals evolve."],
          },
        },
        {
          id: "edialbio-evo-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between homologous and analogous structures with examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homologous/analogous",
                statement: "Same origin vs same function.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Homologous: same evolutionary origin, different function (whale flipper, bat wing, human arm).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Analogous: same function, different origin (insect wing, bird wing, bat wing).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Homologous = evidence of common ancestry.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Analogous = convergent evolution.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Homologous: same origin; analogous: convergent",
            commonErrors: ["Reversing examples."],
          },
        },
        {
          id: "edialbio-evo-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe Darwin's theory of evolution by natural selection.",
          figure: processFigure(
            [
              { title: "Variation", subtitle: "random differences exist", icon: "dna" },
              { title: "Struggle", subtitle: "competition for resources", icon: "repeat" },
              { title: "Selection", subtitle: "better adapted survive", icon: "check-circle" },
              { title: "Inheritance", subtitle: "traits passed on", icon: "git-branch" },
              { title: "Change", subtitle: "allele frequencies shift", icon: "globe" },
            ],
            { layout: "row", caption: "Natural selection over generations" },
          ),
          parts: [
            { label: "a", prompt: "Variation and inheritance.", marks: 3 },
            {
              label: "b",
              prompt: "Struggle for existence and selection.",
              marks: 4,
            },
            { label: "c", prompt: "Descent with modification.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Darwin",
                statement: "Variation + selection + inheritance = evolution.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Individuals in population show variation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Variation is inherited (passed to offspring).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Variation arises randomly (Darwin didn't know genetics).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "More offspring produced than can survive.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Struggle for existence — competition for resources.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Those better adapted survive and reproduce more.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Less adapted eliminated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Over many generations advantageous traits accumulate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Populations change → descent with modification.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Can lead to new species.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Variation + selection + inheritance → descent with modification",
            commonErrors: ["Saying organisms try to adapt."],
          },
        },
      ],
    },
    {
      id: "edialbio-u3-speciation",
      title: "Speciation and genetic drift",
      skill:
        "Explain allopatric and sympatric speciation and the role of genetic drift.",
      lesson: {
        sections: [
          {
            heading: "Allopatric speciation",
            figure: processFigure(
              [
                { title: "One population", subtitle: "gene flow throughout", icon: "globe" },
                { title: "Geographic barrier", subtitle: "mountain range or sea", icon: "map" },
                { title: "Two isolated pops", subtitle: "no gene flow", icon: "git-branch" },
                { title: "Divergent selection", subtitle: "different pressures", icon: "repeat" },
                { title: "Reproductive isolation", subtitle: "cannot interbreed", icon: "check-circle" },
                { title: "Two species", subtitle: "speciation complete", icon: "dna" },
              ],
              { layout: "row", caption: "Allopatric speciation — 'allo' means other place" },
            ),
            body: "Geographic barrier separates population → no gene flow → different selection pressures → populations diverge → reproductive isolation → new species. Example: Darwin's finches on Galápagos islands.",
          },
          {
            heading: "Sympatric speciation",
            figure: processFigure(
              [
                { title: "Diploid parent", subtitle: "2n chromosomes", icon: "dna" },
                { title: "Polyploid gamete", subtitle: "extra chromosome set", icon: "repeat" },
                { title: "Tetraploid offspring", subtitle: "4n — instant isolation", icon: "git-branch" },
                { title: "Cannot breed", subtitle: "sterile with diploid", icon: "x-circle" },
                { title: "New species", subtitle: "no barrier needed", icon: "check-circle" },
              ],
              { layout: "row", caption: "Sympatric speciation by polyploidy" },
            ),
            body: "No geographic barrier — occurs in same area. Mechanisms: polyploidy (extra chromosome sets — common in plants), behavioural isolation (different mating calls/times), ecological niche specialisation.",
          },
          {
            heading: "Genetic drift",
            figure: compareTables(
              {
                title: "Bottleneck effect",
                columns: ["Stage", "Detail"],
                rows: [
                  ["Trigger", "Population crash (disaster)"],
                  ["Survivors", "Few, chosen by chance"],
                  ["Result", "Allele frequencies shift randomly"],
                  ["Diversity", "Reduced"],
                ],
              },
              {
                title: "Founder effect",
                columns: ["Stage", "Detail"],
                rows: [
                  ["Trigger", "Small group colonises new area"],
                  ["Colonists", "Subset of original gene pool"],
                  ["Result", "Allele frequencies differ from source"],
                  ["Diversity", "Reduced"],
                ],
              },
              { caption: "Two mechanisms of genetic drift" },
            ),
            body: "Random change in allele frequencies due to chance events — bottleneck effect (population crash) and founder effect (small group establishes new population). More significant in small populations; can reduce genetic diversity.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how a volcanic eruption could cause genetic drift.",
          figure: processFigure(
            [
              { title: "Large population", subtitle: "wide allele range", icon: "globe" },
              { title: "Eruption", subtitle: "most individuals killed", icon: "zap" },
              { title: "Few survivors", subtitle: "chosen at random", icon: "repeat" },
              { title: "Drift", subtitle: "allele frequencies shift", icon: "git-branch" },
            ],
            { layout: "row", caption: "Bottleneck effect after a volcanic eruption" },
          ),
          solution:
            "Bottleneck: eruption kills most population → survivors' allele frequencies may differ from original → drift.",
        },
      },
      questions: [
        {
          id: "edialbio-spec-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Allopatric speciation requires:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Large population" },
              { id: "b", text: "Polyploidy" },
              { id: "c", text: "Different mating calls" },
              { id: "d", text: "Geographic isolation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Allopatric",
                statement: "Geographic barrier separates.",
              },
            ],
            steps: [
              { reasoning: "allo = other place.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** Geographic isolation",
          },
        },
        {
          id: "edialbio-spec-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the founder effect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Founder effect",
                statement:
                  "Small group → new population → allele frequencies change.",
              },
            ],
            steps: [
              {
                reasoning: "Small number of individuals colonise new area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Their allele frequencies may differ from source population.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "New population has reduced genetic diversity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Small founding group → different allele frequencies",
            commonErrors: ["Confusing with bottleneck."],
          },
        },
        {
          id: "edialbio-spec-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how polyploidy can cause speciation in plants.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Polyploidy",
                statement: "Extra chromosome sets → instant isolation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mutation produces gamete with extra chromosome set (e.g. 3n instead of 2n).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "When two polyploid gametes fuse → tetraploid (4n) offspring.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Tetraploid can't breed with diploid parent (sterile offspring).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Instant reproductive isolation → new species.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Polyploid → can't interbreed with parent → instant speciation",
            commonErrors: ["Saying it needs geographic isolation."],
          },
        },
        {
          id: "edialbio-spec-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare allopatric and sympatric speciation.",
          figure: compareTables(
            {
              title: "Allopatric speciation",
              columns: ["Feature", "Detail"],
              rows: [
                ["Barrier", "Geographic isolation required"],
                ["Example", "Darwin's finches on islands"],
                ["Mechanism", "Divergent selection pressures"],
                ["Pace", "Gradual over generations"],
              ],
            },
            {
              title: "Sympatric speciation",
              columns: ["Feature", "Detail"],
              rows: [
                ["Barrier", "No geographic isolation"],
                ["Example", "Polyploid plants"],
                ["Mechanism", "Instant reproductive isolation"],
                ["Pace", "Can be immediate"],
              ],
            },
            { caption: "Allopatric vs sympatric speciation" },
          ),
          parts: [
            { label: "a", prompt: "Define each.", marks: 3 },
            {
              label: "b",
              prompt: "Give one mechanism/example for each.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "State which is more common and why.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Allopatric vs sympatric",
                statement: "Geographic vs same-area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Allopatric: geographic barrier separates populations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Sympatric: speciation without geographic isolation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both require reproductive isolation eventually.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Allopatric example: Darwin's finches on islands.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Allopatric mechanism: different selection → divergence.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sympatric example: polyploid plants.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Sympatric mechanism: instant isolation via chromosome doubling.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Allopatric more common in animals.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Sympatric more common in plants (polyploidy).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Geographic isolation easier to achieve.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Allopatric: geographic; sympatric: same area (polyploidy)",
            commonErrors: ["Saying sympatric needs isolation."],
          },
        },
        {
          id: "edialbio-spec-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the frequency of two alleles ($A$ and $a$) in a lizard population before and after a bottleneck event. (a) Calculate the change in frequency of allele $A$. (b) Explain whether this change is more likely due to natural selection or genetic drift, using the data.",
          figure: acctTable(
            ["Allele", "Before bottleneck", "After bottleneck"],
            [
              ["$A$", "0.60", "0.45"],
              ["$a$", "0.40", "0.55"],
            ],
            { title: "Allele frequencies before and after a bottleneck", caption: "Lizard population data" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Genetic drift vs selection",
                statement: "Drift is random; selection favours advantageous alleles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Change in $A$ = $0.45 - 0.60 = -0.15$ (a decrease of 0.15, or 15 percentage points).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A bottleneck kills individuals at random — no allele is 'better adapted', so the shift is drift.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Selection would require $A$ or $a$ to confer a survival advantage; nothing in the data suggests this.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conclusion: the allele frequency change is consistent with genetic drift after the bottleneck.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$A$ fell by 0.15; change due to genetic drift (random survival), not selection",
            commonErrors: ["Calling any allele frequency change 'evolution by selection'."],
          },
        },
      ],
    },
  ],
};
