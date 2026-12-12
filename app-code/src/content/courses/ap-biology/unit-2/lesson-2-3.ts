import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "apbio-u2-lesson-2-3",
  code: "2-3",
  title: "Evolution and Natural Selection",
  goal: "I CAN explain mechanisms of evolution and interpret evidence.",
  standards: ["EVO-1"],
  vocabulary: [
    {
      term: "Evolution",
      definition:
        "Change in allele frequencies in a population over generations.",
    },
    {
      term: "Natural selection",
      definition:
        "Differential survival/reproduction of phenotypes better suited to the environment.",
    },
    {
      term: "Genetic drift",
      definition:
        "Random change in allele frequencies, especially strong in small populations.",
    },
    {
      term: "Gene flow",
      definition: "Transfer of alleles between populations via migration.",
    },
    {
      term: "Speciation",
      definition:
        "Formation of new species, typically via reproductive isolation.",
    },
    {
      term: "Evidence",
      definition:
        "Fossil record, comparative anatomy, embryology, molecular biology, observed selection.",
    },
  ],
  concepts: [
    {
      id: "apbio-u2-evolution-natural-selection",
      title: "Mechanisms of evolution",
      skill: "Distinguish evolutionary mechanisms and evaluate evidence.",
      lesson: {
        sections: [
          {
            heading: "Mechanisms",
            figure: acctTable(
              ["Mechanism", "Systematic or random?", "Effect on allele frequencies", "Example"],
              [
                ["Natural selection", "systematic", "favors advantageous alleles", "antibiotic resistance"],
                ["Genetic drift", "random", "sampling error; strong in small pops", "bottleneck, founder effect"],
                ["Gene flow", "—", "homogenizes populations", "migration between pops"],
                ["Mutation + recombination", "random", "supplies new variation", "new alleles, crossing over"],
              ],
              {
                title: "Mechanisms of evolution",
                caption: "Only selection is systematic — the rest act randomly or supply variation",
              },
            ),
            body: "**Natural selection** favors advantageous alleles systematically. **Genetic drift** changes frequencies randomly — bottlenecks and founder effects are extreme cases. **Gene flow** homogenizes populations. **Mutation** and **recombination** supply new variation. Non-random mating (assortative, inbreeding) changes genotype frequencies without changing allele frequencies.",
          },
          {
            heading: "Evidence and speciation",
            figure: processFigure(
              [
                {
                  title: "Population split",
                  subtitle: "geographic barrier stops gene flow",
                  icon: "globe",
                },
                {
                  title: "Divergence",
                  subtitle: "mutation, drift, different selection pressures",
                  icon: "git-branch",
                },
                {
                  title: "Reproductive isolation",
                  subtitle: "groups can no longer interbreed successfully",
                  icon: "x-circle",
                },
                {
                  title: "New species",
                  subtitle: "independent evolutionary paths",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Allopatric speciation — isolation → divergence → reproductive isolation",
              },
            ),
            body: "The fossil record shows transitional forms; homologous structures (same bones, different functions) reveal common ancestry; DNA similarities confirm relationships; observed cases like antibiotic resistance and Darwin's finches demonstrate selection in action. Speciation requires reproductive isolation — geographic, behavioral, or temporal barriers.",
          },
        ],
        keyFormulas: [
          {
            name: "Hardy-Weinberg",
            statement:
              "$p^2 + 2pq + q^2 = 1$ — no evolution when allele frequencies stable",
          },
          {
            name: "Selection",
            statement:
              "Fitness differences change allele frequencies over time",
          },
        ],
        workedExample: {
          problem:
            "In a population, $p = 0.6$ (dominant allele). Under Hardy-Weinberg, what fraction is heterozygous?",
          figure: acctTable(
            ["Genotype", "Frequency", "Value (p = 0.6, q = 0.4)"],
            [
              ["AA (homozygous dominant)", "$p^2$", "$0.36$"],
              ["Aa (heterozygous)", "$2pq$", "$0.48$"],
              ["aa (homozygous recessive)", "$q^2$", "$0.16$"],
              ["Check sum", "$p^2+2pq+q^2$", "$1.00$"],
            ],
            {
              title: "Hardy-Weinberg genotype frequencies",
              caption: "$p^2 + 2pq + q^2 = 1$ when the population is not evolving",
            },
          ),
          solution:
            "$2pq = 2(0.6)(0.4) = 0.48$ — $48\\%$ of the population is heterozygous.",
        },
      },
      questions: [
        {
          id: "apbio-u2-evolution-natural-selection-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Antibiotic resistance spreading in bacteria is an example of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "genetic drift",
              },
              {
                id: "b",
                text: "natural selection",
              },
              {
                id: "c",
                text: "gene flow",
              },
              {
                id: "d",
                text: "speciation",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Natural selection",
                statement:
                  "Antibiotic creates selective pressure favoring resistant variants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resistant bacteria survive and reproduce more — classic directional selection.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Natural selection",
            commonErrors: [
              "Calling it random drift — selection is directional, not random.",
            ],
          },
        },
        {
          id: "apbio-u2-evolution-natural-selection-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A population crashes from $10{,}000$ to $50$ individuals, then recovers. Allele frequencies change randomly. This is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the bottleneck effect",
              },
              {
                id: "b",
                text: "gene flow",
              },
              {
                id: "c",
                text: "natural selection",
              },
              {
                id: "d",
                text: "adaptive radiation",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Bottleneck",
                statement: "Severe population reduction amplifies drift.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The crash is a bottleneck — surviving alleles are a random sample, shifting frequencies drastically.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Bottleneck effect",
            commonErrors: [
              "Attributing frequency shifts to selection when they're random.",
            ],
          },
        },
        {
          id: "apbio-u2-evolution-natural-selection-q3",
          figure: acctTable(
            ["Quantity", "Expression", "Value (q = 0.3, p = 0.7)"],
            [
              ["Homozygous dominant AA", "$p^2$", "$0.49$"],
              ["Heterozygous Aa", "$2pq$", "$0.42$"],
              ["Homozygous recessive aa", "$q^2$", "$0.09$"],
            ],
            {
              title: "Hardy-Weinberg frequencies",
              caption: "Recessive phenotype = aa = q²",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "Under Hardy-Weinberg, $q = 0.3$ for a recessive allele. What fraction shows the recessive phenotype? Enter the decimal.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Fraction",
                answer: 0.09,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "H-W",
                statement: "Recessive phenotype = $q^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$q^2 = 0.3^2 = 0.09$ — $9\\%$ show the recessive trait.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$0.09$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.09$",
            commonErrors: ["Using $2pq$ (heterozygotes) instead of $q^2$."],
          },
        },
        {
          id: "apbio-u2-evolution-natural-selection-q4",
          figure: processFigure(
            [
              {
                title: "Geographic barrier",
                subtitle: "river / mountain splits the population",
                icon: "globe",
              },
              {
                title: "Independent divergence",
                subtitle: "no gene flow — alleles drift and are selected differently",
                icon: "git-branch",
              },
              {
                title: "Reproductive isolation",
                subtitle: "even if reunited, groups cannot produce fertile offspring",
                icon: "x-circle",
              },
            ],
            {
              layout: "row",
              caption: "How geographic isolation drives speciation",
            },
          ),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Describe how geographic isolation can lead to speciation, naming the key steps.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Reproductive isolation",
                statement: "Barrier prevents gene flow.",
              },
              {
                kind: "concept",
                name: "Divergence",
                statement: "Populations evolve independently.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A physical barrier (river, mountain) splits a population into two groups.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With no gene flow, mutations, drift, and different selection pressures cause the groups' allele frequencies to diverge independently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Over time they become so different that even if the barrier disappears, they cannot interbreed successfully — new species formed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Isolation $\\to$ divergence $\\to$ reproductive incompatibility",
            commonErrors: [
              "Skipping the divergence step or assuming instant speciation.",
            ],
          },
        },
        {
          id: "apbio-u2-evolution-natural-selection-q5",
          figure: acctTable(
            ["Population", "Size (N)", "Allele A freq — gen 0", "gen 1", "gen 2", "gen 3", "gen 4"],
            [
              ["A (mainland)", "10,000", "0.50", "0.50", "0.51", "0.50", "0.50"],
              ["B (island)", "20", "0.50", "0.68", "0.41", "0.83", "0.29"],
            ],
            {
              title: "Allele frequencies over 4 generations",
              caption:
                "Same starting frequency — very different trajectories",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two populations started with allele-A frequency 0.50. After 4 generations their frequencies are shown in the table.\n\n(a) Which population's data are consistent with Hardy-Weinberg equilibrium (no evolution)? Explain.\n\n(b) Which population shows the signature of genetic drift? Explain using population size and the pattern of change.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Hardy-Weinberg",
                statement:
                  "$p^2 + 2pq + q^2 = 1$ holds when no evolution occurs.",
              },
              {
                kind: "concept",
                name: "Genetic drift",
                statement:
                  "Random allele-frequency change; strongest in small populations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Population A stays at ≈0.50 every generation — frequencies are stable, consistent with H-W equilibrium (no net evolution).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Population B swings wildly (0.50 → 0.68 → 0.41 → 0.83 → 0.29) — large, directionless fluctuations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "B has only N = 20 — small samples make random sampling error huge, the classic signature of genetic drift (e.g., founder effect).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A's stability in a large population (N = 10,000) shows drift is negligible — allele frequencies only change systematically under selection, flow, mutation, or non-random mating.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "A ≈ H-W stable; B shows genetic drift (small N, random large swings)",
            commonErrors: [
              "Calling B's change 'natural selection' — selection is directional, not erratic.",
              "Ignoring the population-size difference between the two cases.",
            ],
          },
        },
      ],
    },
  ],
};
