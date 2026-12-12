import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  quadratFigure,
  selectionFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "mypb5-u3-lesson-3-2",
  code: "3-2",
  title: "Natural Selection and Biodiversity",
  goal: "I CAN explain natural selection and the evidence for evolution, and describe measures of biodiversity.",
  standards: [
    "Key concept: Change",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Natural selection",
      definition:
        "Process where individuals with advantageous traits survive and reproduce more, changing allele frequencies over generations.",
    },
    {
      term: "Adaptation",
      definition:
        "Inherited feature that improves survival or reproduction in a particular environment.",
    },
    {
      term: "Selective breeding",
      definition:
        "Artificial selection by humans choosing parents with desired traits to produce offspring.",
    },
    {
      term: "Speciation",
      definition:
        "Formation of new species when populations become reproductively isolated and diverge genetically.",
    },
    {
      term: "Biodiversity",
      definition: "Variety of life at genetic, species and ecosystem levels.",
    },
    {
      term: "Endemic species",
      definition:
        "Species found naturally only in one geographic area, often highly vulnerable to extinction.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u3-evolution",
      title: "Natural selection and evidence for evolution",
      skill:
        "Explain natural selection, distinguish it from selective breeding, and cite evidence for evolution.",
      lesson: {
        sections: [
          {
            heading: "Natural selection",
            figure: selectionFigure(
              "Directional selection: darker moths survive better on soot-darkened bark",
            ),
            body: "Populations contain **variation** from mutation and recombination. When the environment changes, individuals with advantageous **adaptations** survive and reproduce more — passing on alleles (**survival of the fittest** is misleading: it's survival of the best adapted). Over generations allele frequencies shift: **microevolution**. **Selective breeding** is the human-directed equivalent, producing breeds like dairy cattle or disease-resistant crops.",
          },
          {
            heading: "Evidence for evolution",
            figure: acctTable(
              ["Evidence type", "Example", "What it shows"],
              [
                ["Fossils", "Transitional forms in rock layers", "Species change over time"],
                ["Comparative anatomy", "Vertebrate forelimbs", "Common ancestry (homologous structures)"],
                ["Embryology", "Similar early development", "Shared ancestry"],
                ["Biogeography", "Marsupials concentrated in Australia", "Species distribution matches history"],
                ["DNA comparison", "Genetic relatedness", "Quantitative evolutionary relationships"],
              ],
              { caption: "Five lines of evidence for evolution" },
            ),
            body: "**Fossils** show transitional forms and extinction patterns; **comparative anatomy** reveals homologous structures (e.g. vertebrate forelimbs); **embryology** shows similar early development; **biogeography** explains species distribution (e.g. marsupials in Australia); **DNA comparisons** reveal genetic relatedness quantitatively.",
          },
          {
            heading: "Speciation",
            figure: processFigure(
              [
                { title: "One population", subtitle: "Shared gene pool", icon: "network" },
                { title: "Isolation", subtitle: "Geographic or behavioural barrier splits the population", icon: "git-branch" },
                { title: "Divergence", subtitle: "Different selection pressures and drift separate gene pools", icon: "repeat" },
                { title: "New species", subtitle: "Hybrid offspring inviable or infertile", icon: "check-circle" },
              ],
              { caption: "How speciation occurs" },
            ),
            body: "When populations are separated (geographically or behaviourally), they stop interbreeding — **reproductive isolation**. Different selection pressures and genetic drift cause divergence until hybrids are inviable or infertile: **speciation**. Darwin's finches on the Galápagos illustrate adaptive radiation from a common ancestor.",
          },
        ],
        keyFormulas: [
          {
            name: "Selection process",
            statement:
              "Variation → differential survival/reproduction → allele frequency change",
          },
          {
            name: "Speciation requirement",
            statement: "Reproductive isolation + divergence = new species",
          },
          {
            name: "Evidence types",
            statement: "Fossils, anatomy, embryology, biogeography, DNA",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Mutation", subtitle: "Random change creates rare resistant bacteria", icon: "repeat" },
              { title: "Antibiotic applied", subtitle: "Susceptible bacteria are killed", icon: "x-circle" },
              { title: "Resistant survive", subtitle: "Resistant bacteria reproduce", icon: "check-circle" },
              { title: "Frequency rises", subtitle: "Resistance allele frequency increases over generations", icon: "arrow-right" },
            ],
            { caption: "Antibiotic resistance by natural selection" },
          ),
          problem: "Explain how antibiotic resistance evolves in bacteria.",
          solution:
            "Random mutation produces a few resistant bacteria; antibiotics kill susceptible cells but resistant ones survive and reproduce; over generations the resistant allele frequency rises — natural selection in action.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-evo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which statement best describes natural selection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Humans choose which organisms breed" },
              {
                id: "b",
                text: "Better-adapted individuals survive and reproduce more, changing the population",
              },
              {
                id: "c",
                text: "All individuals in a population become identical",
              },
              {
                id: "d",
                text: "Organisms change during their lifetime to suit the environment",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural selection",
                statement:
                  "Differential survival and reproduction of better-adapted variants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Selection acts on existing variation across generations.",
                working: "\\text{differential reproduction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Better-adapted individuals survive and reproduce more",
            commonErrors: [
              "Choosing Lamarckian 'use and disuse' — acquired traits are not inherited.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-evo-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the key difference between natural selection and selective breeding?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Selective breeding produces no variation" },
              { id: "b", text: "Natural selection only works on bacteria" },
              {
                id: "c",
                text: "Natural selection is driven by the environment; selective breeding is directed by humans",
              },
              { id: "d", text: "They are identical processes" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection agent",
                statement:
                  "Environment selects in nature; humans select in artificial breeding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The selecting force differs: environmental pressures vs human choice.",
                working: "\\text{selection agent}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both rely on heritable variation.",
                working: "\\text{heritable variation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Natural selection is driven by the environment; selective breeding is directed by humans",
            commonErrors: [
              "Claiming artificial selection produces no variation — it relies on it.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-evo-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Whale flippers, bat wings and human arms have similar bone arrangements despite different functions. What does this suggest about their evolution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They share a common ancestor that had a similar limb structure",
              },
              {
                id: "b",
                text: "They evolved independently from scratch with no relation",
              },
              { id: "c", text: "The structures are useless in all three" },
              { id: "d", text: "They are identical species" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Homologous structures",
                statement:
                  "Similar underlying anatomy despite different functions indicates common ancestry.",
              },
            ],
            steps: [
              {
                reasoning: "Same bone pattern = homologous structure.",
                working: "\\text{homologous}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Divergent evolution modified the ancestral structure for different functions.",
                working: "\\text{divergent evolution}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore they share a common ancestor.",
                working: "\\text{common ancestor}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "They share a common ancestor that had a similar limb structure",
            commonErrors: [
              "Calling them analogous — analogous structures (e.g. insect and bird wings) differ in origin.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-evo-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A population of moths lives in a forest where tree trunks are light grey. After industrial pollution darkens the trunks, the darker moth variant becomes more common.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the selection pressure acting on the moth population.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how natural selection produces this change over generations.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A student claims 'the moths turned dark to survive'. Correct this misconception.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate how this example illustrates evolution in real time, and suggest a prediction for a cleaned-up environment.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Directional selection",
                statement:
                  "Environmental change shifts which variants survive, changing allele frequencies.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Predation by birds: dark moths are camouflaged on soot-darkened bark, light moths are exposed.",
                working: "\\text{predation pressure}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Selection pressure identified with mechanism.",
                working: "\\text{camouflage}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Dark variants survive predation more often and reproduce, passing dark alleles to offspring.",
                working: "\\text{differential survival}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Over generations the dark allele frequency rises — microevolution.",
                working: "\\text{allele frequency}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Moths did not change in response to need; pre-existing genetic variation meant some were already dark.",
                working: "\\text{pre-existing variation}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Selection acts on existing variants, not acquired traits.",
                working: "\\text{no acquired traits}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Real-time evolution; prediction: if trunks lighten, light moths regain advantage and frequency shifts back.",
                working: "\\text{reversal prediction}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Prediction linked logically to selection pressures.",
                working: "\\text{linked prediction}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bird predation on camouflaged moths; (b) dark moths survive/reproduce more, raising dark allele frequency; (c) variation pre-existed — selection doesn't create traits; (d) real-time microevolution; if trunks lighten, light variants would be favoured again",
            commonErrors: [
              "In (c), accepting the Lamarckian explanation — the key error this question targets.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), R1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-evo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many steps are shown in the natural selection process?",
          figure: acctTable(
            ["Step", "1", "2", "3"],
            [["Process", "Variation", "Differential survival/reproduction", "Allele frequency change"]],
            { caption: "Steps of natural selection" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Selection steps", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural selection",
                statement:
                  "Variation leads to differential survival and reproduction, changing allele frequencies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Variation, differential survival/reproduction and allele-frequency change give three steps.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 steps",
          },
        },
        {
          id: "mypb5-u3-evo-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a diploid population of 1000 individuals, allele A has frequency 0.6. Calculate the number of A alleles and the number of a alleles.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Population size $N$", "1000 (diploid)"],
              ["Total alleles $2N$", "2000"],
              ["Frequency of A", "0.6"],
            ],
            { caption: "Allele frequency data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "A alleles", answer: 1200 },
              { label: "a alleles", answer: 800 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Allele frequency",
                statement:
                  "Allele count = frequency × total alleles; total alleles = $2N$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total alleles = $2\\times1000=2000$; A count = $0.6\\times2000=1200$.",
                working: "0.6\\times2000=1200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "a count = $2000-1200=800$.",
                working: "2000-1200=800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1200 A alleles and 800 a alleles",
          },
        },
        {
          id: "mypb5-u3-evo-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A population of insects is exposed to a new pesticide.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain how natural selection could produce pesticide resistance.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Distinguish natural selection from selective breeding.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection",
                statement:
                  "Natural selection is environment-driven; selective breeding is human-directed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Random mutation creates variation, including rare resistant individuals.",
                working: "variation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Pesticide kills susceptible insects while resistant ones survive and reproduce, raising resistance allele frequency.",
                working: "resistance\\uparrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Natural selection is driven by environmental pressures without deliberate human choice.",
                working: "environment",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Selective breeding is artificial selection where humans choose parents with desired traits.",
                working: "human\\text{ choice}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Resistance evolves by selection favouring resistant mutants; selective breeding is human-directed artificial selection.",
          },
        },
        {
          id: "mypb5-u3-evo-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Count the four common sources of genetic variation and the five main types of evidence for evolution.",
          figure: acctTable(
            ["Category", "Examples"],
            [
              ["Variation sources (4)", "Mutation, recombination, independent assortment, random fertilisation"],
              ["Evidence (5)", "Fossils, anatomy, embryology, biogeography, DNA"],
            ],
            { caption: "Variation sources and evidence for evolution" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Variation sources", answer: 4 },
              { label: "Evidence types", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variation and evidence",
                statement:
                  "Variation arises from mutation, recombination, independent assortment and random fertilisation; evidence includes fossils, anatomy, embryology, biogeography and DNA.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mutation, recombination/crossing over, independent assortment and random fertilisation give four sources.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fossils, comparative anatomy, embryology, biogeography and DNA give five evidence types.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 variation sources; 5 evidence types",
          },
        },
        {
          id: "mypb5-u3-evo-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many examples of selective breeding are given in the lesson?",
          response: {
            type: "numeric",
            parts: [{ label: "Selective-breeding examples", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Selective breeding",
                statement:
                  "Selective breeding produces desired traits, such as dairy cattle and disease-resistant crops.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dairy cattle and disease-resistant crops give two examples.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 examples",
          },
        },
        {
          id: "mypb5-u3-evo-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A bacterial population contains 1000 cells, of which 10% are antibiotic-resistant. Calculate the number of resistant cells before treatment and the percentage resistant among survivors if all susceptible cells are killed.",
          figure: acctTable(
            ["Cell type", "Percentage", "Number"],
            [
              ["Resistant", "10%", "?"],
              ["Susceptible", "90%", "?"],
              ["Total", "100%", "1000"],
            ],
            { caption: "Composition of the bacterial population" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Resistant cells before", answer: 100 },
              { label: "Resistant percentage after", answer: 100 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection",
                statement:
                  "If all susceptible cells die, only resistant cells remain.",
              },
            ],
            steps: [
              {
                reasoning: "Resistant cells = $1000\\times0.10=100$.",
                working: "1000\\times0.1=100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If only resistant cells survive, resistant percentage = 100%.",
                working: "100/100=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "100 resistant cells before; 100% resistant among survivors",
          },
        },
        {
          id: "mypb5-u3-evo-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Scientists present several lines of evidence for evolution.",
          parts: [
            {
              label: "a",
              prompt: "Name three types of evidence for evolution.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how homologous structures support evolution.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evidence for evolution",
                statement:
                  "Fossils, anatomy, embryology, biogeography and DNA all support common ancestry.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any three of fossils, comparative anatomy, embryology, biogeography or DNA comparison.",
                working: "3\\text{ evidence types}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each type shows relatedness or historical change.",
                working: "relatedness",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Homologous structures have similar anatomy but different functions, suggesting common ancestry.",
                working: "homologous",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They imply descent with modification rather than independent design.",
                working: "descent\\text{ with modification}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fossils, anatomy, embryology, biogeography and DNA are evidence; homologous structures suggest common ancestry.",
          },
        },
        {
          id: "mypb5-u3-evo-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is required for speciation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One individual moving to a new area" },
              { id: "b", text: "Only a temporary change in diet" },
              {
                id: "c",
                text: "Reproductive isolation plus genetic divergence",
              },
              { id: "d", text: "Identical allele frequencies" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Speciation",
                statement:
                  "Speciation occurs when populations become reproductively isolated and diverge genetically.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Isolation prevents gene flow; selection and drift then separate the gene pools.",
                working: "isolation+divergence",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Reproductive isolation plus genetic divergence",
          },
        },
        {
          id: "mypb5-u3-evo-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A population of 500 beetles has 300 AA, 150 Aa and 50 aa individuals. Calculate the frequency of allele A and allele a.",
          figure: acctTable(
            ["Genotype", "AA", "Aa", "aa", "Total"],
            [["Individuals", "300", "150", "50", "500"]],
            { caption: "Beetle genotype counts in the population" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Frequency of A", answer: 0.75 },
              { label: "Frequency of a", answer: 0.25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Allele frequency",
                statement:
                  "$f=(copies of allele)/(total alleles)$; heterozygotes carry one copy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A copies = $2\\times300+150=750$; total alleles = $2\\times500=1000$; $f(A)=0.75$.",
                working: "750/1000=0.75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "a copies = $150+2\\times50=250$; $f(a)=0.25$.",
                working: "250/1000=0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(A)=0.75$ and $f(a)=0.25$",
          },
        },
        {
          id: "mypb5-u3-evo-q14",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Site A contains 5 species and site B contains 8 species. Calculate the difference in species richness and the total species richness across both sites.",
          figure: acctTable(
            ["Site", "Species richness"],
            [
              ["Site A", "5"],
              ["Site B", "8"],
            ],
            { caption: "Species richness at two sites" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Difference", answer: 3 },
              { label: "Total richness", answer: 13 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species richness",
                statement:
                  "Species richness is the number of different species in an area.",
              },
            ],
            steps: [
              {
                reasoning: "Difference = $8-5=3$ species.",
                working: "8-5=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = $5+8=13$ species.",
                working: "5+8=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Difference = 3; total = 13",
          },
        },
        {
          id: "mypb5-u3-evo-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What do homologous structures indicate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All species are identical" },
              {
                id: "b",
                text: "Structures may share a common ancestral origin despite different functions",
              },
              { id: "c", text: "DNA cannot be compared" },
              { id: "d", text: "Evolution never occurs" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homologous structures",
                statement:
                  "Similar structures with different functions suggest common ancestry.",
              },
            ],
            steps: [
              {
                reasoning: "Vertebrate forelimbs are a classic example.",
                working: "common\\text{ ancestry}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Structures may share a common ancestral origin despite different functions",
          },
        },
        {
          id: "mypb5-u3-evo-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Darwin's finches on the Galápagos are best explained as an example of what?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nondisjunction" },
              { id: "b", text: "Adaptive radiation from a common ancestor" },
              { id: "c", text: "Selective breeding by humans" },
              { id: "d", text: "Cloning" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Adaptive radiation",
                statement:
                  "One ancestor diversifies into species adapted to different niches.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different beak shapes match different food sources on the islands.",
                working: "adaptive\\text{ radiation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Adaptive radiation from a common ancestor",
          },
        },
      ],
    },
    {
      id: "mypb5-u3-biodiversity",
      title: "Biodiversity and its measurement",
      skill:
        "Define biodiversity at three levels and explain why it matters for ecosystem resilience.",
      lesson: {
        sections: [
          {
            heading: "Levels of biodiversity",
            figure: acctTable(
              ["Level", "What varies", "Example"],
              [
                ["Genetic", "Alleles within a species", "Colour morphs in a moth population"],
                ["Species", "Number and abundance of species", "Species richness and evenness in a meadow"],
                ["Ecosystem", "Variety of habitats", "Forest, wetland and grassland in one region"],
              ],
              { caption: "The three levels of biodiversity" },
            ),
            body: "**Genetic diversity**: variation within a species (alleles). **Species diversity**: number and abundance of species — measured by **species richness** (how many) and **evenness** (how equally abundant). **Ecosystem diversity**: variety of habitats (forests, wetlands, grasslands). High biodiversity generally means greater **resilience** — ecosystems better withstand disturbance.",
          },
          {
            heading: "Why biodiversity matters",
            figure: compareTables(
              {
                title: "Ecosystem services",
                columns: ["Service", "Provided by"],
                rows: [
                  ["Pollination", "Insects, birds, bats"],
                  ["Pest control", "Predators and parasites"],
                  ["Water purification", "Wetland plants and microbes"],
                  ["Soil formation", "Decomposers and plants"],
                ],
              },
              {
                title: "Drivers of biodiversity loss",
                columns: ["Driver", "Effect"],
                rows: [
                  ["Habitat destruction", "Removes species directly"],
                  ["Overexploitation", "Populations fall below viable size"],
                  ["Invasive species", "Outcompete natives"],
                  ["Climate change", "Habitats shift faster than species can adapt"],
                ],
              },
              { caption: "What biodiversity provides — and what threatens it" },
            ),
            body: "Biodiversity provides **ecosystem services**: pollination, pest control, water purification, soil formation, climate regulation, and genetic resources for medicine and crops. Keystone species disproportionately maintain structure; their loss can trigger **trophic cascades**. Biodiversity loss is driven by habitat destruction, overexploitation, pollution, invasive species and climate change.",
          },
          {
            heading: "Measuring and monitoring",
            figure: quadratFigure(
              "A quadrat used to sample species in a defined area",
            ),
            body: "Scientists use **quadrats** to sample species in an area, **transects** for distribution, and indices combining richness and evenness. Long-term monitoring detects declines. **Hotspots** are regions with high endemism and severe threat — priorities for conservation funding.",
          },
        ],
        keyFormulas: [
          {
            name: "Biodiversity levels",
            statement: "Genetic, species (richness + evenness), ecosystem",
          },
          {
            name: "Species richness",
            statement: "Number of different species in an area",
          },
          {
            name: "Ecosystem services",
            statement:
              "Pollination, purification, climate regulation, resources",
          },
        ],
        workedExample: {
          figure: compareTables(
            {
              title: "Pond A",
              columns: ["Species", "Individuals"],
              rows: [
                ["10 species, evenly distributed", "10 of each"],
              ],
            },
            {
              title: "Pond B",
              columns: ["Species", "Individuals"],
              rows: [
                ["10 species, skewed", "9,900 of one species; ~10 each of the rest"],
              ],
            },
            { caption: "Same richness, different evenness" },
          ),
          problem:
            "Two ponds both contain 10 fish species, but pond A has 10 of each species while pond B has 9,900 of one species and 10 each of the rest. Which has higher biodiversity?",
          solution:
            "Both have equal richness (10 species) but pond A has higher evenness — individuals are distributed equally. Pond A therefore has higher species diversity and likely greater stability.",
        },
      },
      questions: [
        {
          id: "mypb5-u3-bio-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Species richness measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The number of different species present" },
              { id: "b", text: "The genetic variety within one species" },
              { id: "c", text: "The size of each species' population" },
              { id: "d", text: "The total number of individuals in an area" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species richness",
                statement: "Count of distinct species in a community.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Richness = number of species, regardless of abundance.",
                working: "\\text{species count}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Number of different species present",
            commonErrors: ["Confusing richness with evenness or abundance."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u3-bio-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a keystone species?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A species found only in one country" },
              { id: "b", text: "The largest species present" },
              { id: "c", text: "The most abundant species in an ecosystem" },
              {
                id: "d",
                text: "A species whose impact on ecosystem structure is disproportionate to its abundance",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Keystone species",
                statement:
                  "Removal causes disproportionate ecosystem change despite modest numbers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Keystone species hold the community structure together.",
                working: "\\text{disproportionate impact}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Example: sea otters controlling sea urchins and kelp forests.",
                working: "\\text{example}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A species whose impact on ecosystem structure is disproportionate to its abundance",
            commonErrors: [
              "Confusing keystone with dominant/most abundant species.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u3-bio-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A marine reserve contains 200 species across seagrass, reef and open-water habitats. Which statement about its biodiversity is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It has only genetic diversity" },
              { id: "b", text: "200 species means low biodiversity" },
              {
                id: "c",
                text: "It has high species and ecosystem diversity but unknown genetic diversity",
              },
              { id: "d", text: "Biodiversity can only be measured on land" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biodiversity levels",
                statement:
                  "Species richness and habitat variety are evident; genetic diversity needs separate measurement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "200 species across multiple habitats indicates high species and ecosystem diversity.",
                working: "\\text{high diversity}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Genetic diversity within each species is not shown by species counts alone.",
                working: "\\text{genetic unknown}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Choose the most accurate statement.",
                working: "\\text{accurate}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It has high species and ecosystem diversity but unknown genetic diversity",
            commonErrors: [
              "Assuming species count reveals genetic diversity — it does not.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u3-bio-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Students compare plant biodiversity in a wild meadow and an intensively managed grass field using quadrats.",
          parts: [
            {
              label: "a",
              prompt: "Describe how a quadrat survey is carried out.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State the hypothesis comparing biodiversity in the two habitats.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Predict the expected difference in species richness and evenness between the sites.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate why protecting the wild meadow benefits the local ecosystem and community.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadrat sampling",
                statement:
                  "Standardised area samples give repeatable estimates of species presence and abundance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Place quadrats randomly, identify and count all plant species within each, repeat several times.",
                working: "\\text{random quadrats}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Method is repeatable and unbiased.",
                working: "\\text{repeatable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Hypothesis: the wild meadow will have greater species richness and evenness than the managed field.",
                working: "\\text{meadow > field}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Hypothesis is testable and comparative.",
                working: "\\text{testable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Meadow: higher richness (more species) and evenness; field: few dominant grass species, low richness.",
                working: "\\text{richness + evenness}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both measures addressed with direction.",
                working: "\\text{both measures}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefits: pollinators, soil health, flood buffering, recreational/cultural value; drawback: land could be more productive farmed.",
                working: "\\text{ecosystem + social}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Balanced evaluation.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) random quadrats, identify/count species, repeat; (b) meadow has higher richness and evenness; (c) meadow more diverse, field dominated by few grasses; (d) pollination/soil/recreation benefits vs opportunity cost of farmland",
            commonErrors: [
              "In (a), placing quadrats only in 'typical' areas — introduces bias.",
            ],
            examinerNote:
              "M1 A1 for (a), R1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u3-bio-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many main levels of biodiversity are described?",
          figure: acctTable(
            ["Level", "1", "2", "3"],
            [["Name", "Genetic", "Species", "Ecosystem"]],
            { caption: "Levels of biodiversity" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Biodiversity levels", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Biodiversity levels",
                statement:
                  "Biodiversity includes genetic, species and ecosystem diversity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Genetic, species and ecosystem diversity give three levels.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 levels",
          },
        },
        {
          id: "mypb5-u3-bio-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Pond A has 10 species and 100 individuals evenly distributed. Calculate species richness and the mean number of individuals per species.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Species", "10"],
              ["Total individuals", "100"],
            ],
            { caption: "Pond A biodiversity data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Species richness", answer: 10 },
              { label: "Mean per species", answer: 10 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species richness",
                statement:
                  "Species richness is the number of species; evenness describes how equally abundant they are.",
              },
            ],
            steps: [
              {
                reasoning: "There are 10 different species.",
                working: "10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean = $100/10=10$ individuals per species.",
                working: "100/10=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Richness = 10; mean = 10 individuals per species",
          },
        },
        {
          id: "mypb5-u3-bio-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A scientist wants to compare biodiversity in two grasslands.",
          parts: [
            {
              label: "a",
              prompt: "Describe how quadrats could be used to sample species.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why both richness and evenness are needed to compare biodiversity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Biodiversity sampling",
                statement:
                  "Quadrats sample species in an area; richness and evenness together describe diversity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Place quadrats randomly or along transects and record species present.",
                working: "quadrat\\text{ sampling}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Repeat sampling gives estimates of species richness and abundance.",
                working: "replicates",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Richness counts how many species are present.",
                working: "richness",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Evenness shows whether individuals are equally distributed among species.",
                working: "evenness",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Use quadrats/transects to estimate richness and abundance; both richness and evenness are needed for a full comparison.",
          },
        },
        {
          id: "mypb5-u3-bio-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Four quadrats contain 8, 12, 6 and 10 individuals. Calculate the total individuals and the mean per quadrat.",
          figure: acctTable(
            ["Quadrat", "1", "2", "3", "4"],
            [["Individuals", "8", "12", "6", "10"]],
            { caption: "Individuals counted in four quadrats" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total individuals", answer: 36 },
              { label: "Mean per quadrat", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "Mean = total / number of quadrats.",
              },
            ],
            steps: [
              {
                reasoning: "Total = $8+12+6+10=36$.",
                working: "8+12+6+10=36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean = $36/4=9$ per quadrat.",
                working: "36/4=9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "36 total; mean 9 per quadrat",
          },
        },
        {
          id: "mypb5-u3-bio-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many measures are used to describe species diversity?",
          response: {
            type: "numeric",
            parts: [{ label: "Diversity measures", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Species diversity measures",
                statement:
                  "Species richness counts species and evenness describes how equally abundant they are.",
              },
            ],
            steps: [
              {
                reasoning: "Richness and evenness are the two measures.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 measures",
          },
        },
        {
          id: "mypb5-u3-bio-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Community A has evenness 0.9 and community B has evenness 0.4, both with 10 species. Calculate the difference in evenness and state which community has more evenly distributed species.",
          figure: acctTable(
            ["Community", "Species richness", "Evenness"],
            [
              ["A", "10", "0.9"],
              ["B", "10", "0.4"],
            ],
            { caption: "Comparing two communities" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Evenness difference", answer: 0.5 },
              { label: "Higher evenness", answer: 0.9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evenness comparison",
                statement:
                  "Higher evenness indicates more equal species abundances.",
              },
            ],
            steps: [
              {
                reasoning: "Difference = $0.9-0.4=0.5$.",
                working: "0.9-0.4=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Community A has the higher evenness value, 0.9.",
                working: "A=0.9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Difference = 0.5; community A has higher evenness (0.9)",
          },
        },
        {
          id: "mypb5-u3-bio-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Biodiversity provides benefits to ecosystems and humans.",
          parts: [
            {
              label: "a",
              prompt: "Name three ecosystem services provided by biodiversity.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why high biodiversity can increase resilience.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ecosystem services",
                statement:
                  "Biodiversity supports pollination, pest control, water purification, soil formation and climate regulation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any three valid services, e.g. pollination, pest control, water purification.",
                working: "services",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Each service must be linked to organisms or ecosystems.",
                working: "linked\\text{ services}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "More species provide alternative pathways for essential functions.",
                working: "redundancy",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "If one species declines, others can maintain ecosystem processes, increasing resilience.",
                working: "resilience",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Services include pollination, pest control and purification; diverse communities better withstand disturbance.",
          },
        },
        {
          id: "mypb5-u3-bio-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is a keystone species?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A species found everywhere" },
              { id: "b", text: "The most abundant species" },
              {
                id: "c",
                text: "A species whose removal causes disproportionate ecosystem change",
              },
              { id: "d", text: "A domesticated species" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Keystone species",
                statement:
                  "Keystone species have effects on ecosystem structure disproportionate to their abundance.",
              },
            ],
            steps: [
              {
                reasoning: "Their loss can trigger trophic cascades.",
                working: "keystone",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** A species whose removal causes disproportionate ecosystem change",
          },
        },
        {
          id: "mypb5-u3-bio-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A biodiversity hotspot has 30 endemic species out of 120 total species. Calculate the percentage of endemic species and the number of non-endemic species.",
          figure: acctTable(
            ["Category", "Number of species"],
            [
              ["Endemic", "30"],
              ["Total species", "120"],
              ["Non-endemic", "?"],
            ],
            { caption: "Species in a biodiversity hotspot" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Endemic percentage", answer: 25 },
              { label: "Non-endemic species", answer: 90 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endemic species",
                statement:
                  "Endemic species occur naturally only in a particular area.",
              },
            ],
            steps: [
              {
                reasoning: "Endemic percentage = $30/120\\times100=25\\%$.",
                working: "30/120=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Non-endemic species = $120-30=90$.",
                working: "120-30=90",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25% endemic; 90 non-endemic species",
          },
        },
        {
          id: "mypb5-u3-bio-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student defines biodiversity for an exam answer.",
          parts: [
            { label: "a", prompt: "Define genetic diversity.", marks: 2 },
            {
              label: "b",
              prompt: "Define species diversity and ecosystem diversity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Biodiversity",
                statement:
                  "Biodiversity is the variety of life at genetic, species and ecosystem levels.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Genetic diversity is variation in alleles within a species.",
                working: "alleles",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It allows populations to adapt to changing environments.",
                working: "adaptation",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Species diversity is the number and abundance of species; ecosystem diversity is variety of habitats.",
                working: "richness+evenness",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Both levels contribute to overall biodiversity and ecosystem function.",
                working: "ecosystem\\text{ function}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Genetic = allele variation; species = number/abundance; ecosystem = habitat variety.",
          },
        },
        {
          id: "mypb5-u3-bio-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sampling method uses a square frame to estimate species in a small area?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radio tracking" },
              { id: "b", text: "Quadrat" },
              { id: "c", text: "PCR" },
              { id: "d", text: "Transect" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Quadrat",
                statement:
                  "Quadrats sample a defined area for species richness and abundance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Transects sample along a line; quadrats sample an area.",
                working: "quadrat",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Quadrat",
          },
        },
        {
          id: "mypb5-u3-bio-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does high biodiversity generally increase ecosystem resilience?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It guarantees no species ever die" },
              { id: "b", text: "It reduces the need for sunlight" },
              { id: "c", text: "It prevents all competition" },
              {
                id: "d",
                text: "Functional redundancy allows other species to maintain processes after disturbance",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resilience",
                statement:
                  "Diverse communities contain species that can compensate for losses of others.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Redundancy buffers ecosystems against species loss or environmental change.",
                working: "redundancy",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Functional redundancy allows other species to maintain processes after disturbance",
          },
        },
        {
          id: "mypb5-u3-bio-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows quadrat survey results from two habitats. Calculate the total individuals in the meadow, the total individuals in the field, and the mean individuals per quadrat in the meadow.",
          figure: acctTable(
            ["Habitat / Quadrat", "Q1", "Q2", "Q3", "Q4"],
            [
              ["Meadow (individuals)", "14", "9", "17", "10"],
              ["Field (individuals)", "22", "18", "25", "15"],
            ],
            { caption: "Individuals counted in quadrats at two sites" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Meadow total", answer: 50 },
              { label: "Field total", answer: 80 },
              { label: "Meadow mean per quadrat", answer: 12.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quadrat totals",
                statement: "Total = sum of quadrats; mean = total / number of quadrats.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Meadow total = $14+9+17+10=50$ individuals.",
                working: "14+9+17+10=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Field total = $22+18+25+15=80$ individuals; difference = $80-50=30$.",
                working: "22+18+25+15=80;\\ 80-50=30",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Meadow mean = $50/4=12.5$ individuals per quadrat.",
                working: "50/4=12.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 meadow; 80 field; 12.5 per quadrat",
          },
        },
      ],
    },
  ],
};
