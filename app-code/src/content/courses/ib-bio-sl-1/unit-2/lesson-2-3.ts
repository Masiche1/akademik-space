import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  ibBioSlMeiosisFigure,
  processFigure,
  punnettFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "biosl-u2-lesson-2-3",
  code: "2-3",
  title: "Inheritance and Biotechnology",
  goal: "I CAN describe meiosis and genetic inheritance, apply Punnett squares, and explain the steps of genetic engineering and its applications.",
  standards: ["Paper 1", "Paper 2", "Topic B.4"],
  vocabulary: [
    {
      term: "Meiosis",
      definition:
        "Two successive nuclear divisions that produce four haploid gametes, introducing genetic variation.",
    },
    {
      term: "Haploid",
      definition:
        "A cell or nucleus containing half the normal number of chromosomes (n), e.g. gametes.",
    },
    {
      term: "Diploid",
      definition:
        "A cell or nucleus containing two full sets of chromosomes (2n), one from each parent.",
    },
    {
      term: "Genotype",
      definition:
        "The genetic makeup of an organism, e.g. the combination of alleles it carries.",
    },
    {
      term: "Phenotype",
      definition:
        "The observable characteristics of an organism, produced by its genotype and environment.",
    },
    {
      term: "Recombinant DNA",
      definition:
        "DNA formed by joining DNA from different sources, used in genetic engineering.",
    },
  ],
  concepts: [
    {
      id: "biosl-u2-inheritance",
      title: "Meiosis and inheritance",
      skill:
        "Describe meiosis, explain how it creates variation, and use Punnett squares to predict inheritance.",
      lesson: {
        sections: [
          {
            heading: "Meiosis",
            figure: ibBioSlMeiosisFigure(
              "Meiosis — prophase I: homologous chromosomes pair and crossing over occurs",
            ),
            body: "**Meiosis** is two successive divisions (meiosis I and II) that reduce the chromosome number by half. It begins with a diploid (2n) cell and produces four haploid (n) gametes. Meiosis I separates homologous chromosome pairs; crossing over between homologous chromosomes during prophase I and independent assortment of chromosomes create genetic variation. Meiosis II separates sister chromatids, like mitosis.",
          },
          {
            heading: "Mendelian inheritance",
            figure: acctTable(
              ["Term", "Meaning"],
              [
                ["Allele", "One version of a gene, e.g. B or b"],
                ["Dominant", "Expressed whenever present — capital letter"],
                ["Recessive", "Expressed only when no dominant allele present"],
                ["Genotype", "Allele combination, e.g. BB, Bb, bb"],
                ["Phenotype", "Observable characteristic"],
              ],
              { caption: "Key terms in Mendelian inheritance" },
            ),
            body: "Each gene has **alleles** — versions of the gene. A **dominant** allele is expressed in the phenotype whenever present (e.g. capital letter B); a **recessive** allele is only expressed when no dominant allele is present (e.g. b). An organism's **genotype** is its allele combination (BB, Bb or bb); its **phenotype** is what is observed. A **Punnett square** shows all possible offspring genotypes from a cross.",
          },
          {
            heading: "Monohybrid crosses",
            figure: punnettFigure({
              rowHeader: ["B", "b"],
              colHeader: ["B", "b"],
              cells: ["BB", "Bb", "Bb", "bb"],
              caption: "Bb × Bb gives 1 BB : 2 Bb : 1 bb genotype and 3:1 phenotype",
            }),
            body: "For a cross between two heterozygotes (Bb × Bb), the Punnett square gives genotypes BB, Bb, Bb, bb — a 1:2:1 genotype ratio and a 3:1 phenotype ratio (three dominant phenotype to one recessive). This 3:1 ratio was observed by Mendel in pea plants.",
          },
        ],
        keyFormulas: [
          {
            name: "Meiosis result",
            statement:
              "4 haploid gametes from 1 diploid cell; variation via crossing over and independent assortment",
          },
          {
            name: "Genotype notation",
            statement: "Dominant allele capital letter; recessive lowercase",
          },
          {
            name: "Heterozygote cross",
            statement: "Bb × Bb → 1 BB : 2 Bb : 1 bb genotype; 3:1 phenotype",
          },
        ],
        workedExample: {
          problem:
            "In peas, tall (T) is dominant to dwarf (t). A tall plant (Tt) is crossed with a dwarf plant (tt). What proportion of offspring are expected to be dwarf?",
          figure: punnettFigure({
            rowHeader: ["T", "t"],
            colHeader: ["t", "t"],
            cells: ["Tt", "Tt", "tt", "tt"],
            caption: "Tt × tt — half the offspring are tt (dwarf)",
          }),
          solution:
            "The Tt parent produces gametes T and t; the tt parent produces only t. Offspring genotypes are Tt, Tt, tt, tt, so 2 out of 4 (50%) are dwarf (tt).",
        },
      },
      questions: [
        {
          id: "biosl-u2-inheritance-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "How many chromosomes does a human gamete contain after meiosis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "92" },
              { id: "b", text: "44" },
              { id: "c", text: "23" },
              { id: "d", text: "46" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Haploid gametes",
                statement:
                  "Gametes are haploid (n); humans have 2n = 46 in body cells and n = 23 in gametes.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis halves the chromosome number.",
                working: "\\text{2n}\\to\\text{n}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Human gametes contain 23 chromosomes.",
                working: "n=23",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 23",
            commonErrors: [
              "Answering 46 — that is the diploid number in body cells.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two heterozygous parents (Bb × Bb) are crossed, where B is dominant. What is the expected phenotypic ratio of the offspring?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1:1" },
              { id: "b", text: "3:1" },
              { id: "c", text: "9:3:3:1" },
              { id: "d", text: "1:2:1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monohybrid cross",
                statement:
                  "Bb × Bb gives genotypes BB, Bb, Bb, bb — a 3:1 phenotype ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Genotype ratio is 1 BB : 2 Bb : 1 bb.",
                working: "1:2:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Three genotypes show the dominant phenotype, one shows recessive — 3:1.",
                working: "3:1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 3:1",
            commonErrors: [
              "Confusing genotype ratio (1:2:1) with phenotype ratio (3:1).",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which two processes during meiosis are the main sources of genetic variation in gametes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mitosis and fertilisation" },
              { id: "b", text: "Crossing over and independent assortment" },
              { id: "c", text: "DNA replication and cytokinesis" },
              { id: "d", text: "Transcription and translation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Genetic variation in meiosis",
                statement:
                  "Crossing over exchanges alleles between homologous chromosomes; independent assortment shuffles chromosome pairs into gametes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Crossing over during prophase I exchanges genetic material.",
                working: "\\text{crossing over}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Independent assortment randomly distributes chromosome pairs.",
                working: "\\text{independent assortment}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Together they produce genetically unique gametes.",
                working: "\\text{variation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Crossing over and independent assortment",
            commonErrors: [
              "Naming mitosis or DNA replication — these do not create new allele combinations.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "In maize, purple kernels (P) are dominant to yellow kernels (p). A purple-kernelled plant is crossed with a yellow-kernelled plant, and the offspring are all purple.",
          parts: [
            {
              label: "a",
              prompt: "Deduce the genotypes of the two parent plants.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain your reasoning using a Punnett square or genetic diagram.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "If two of the offspring are crossed, what proportion of their offspring would be expected to be yellow?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one advantage of genetic variation in a population.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monohybrid inheritance",
                statement:
                  "Dominant allele expressed whenever present; recessive only when homozygous; Punnett squares predict offspring ratios.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Purple parent must be PP because all offspring are purple.",
                working: "PP",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Yellow parent is pp (recessive phenotype must be homozygous).",
                working: "pp",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "PP × pp gives all Pp offspring — all show dominant purple phenotype.",
                working: "Pp offspring",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "This is consistent with the observed result.",
                working: "\\text{all purple}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Offspring are all Pp; Pp × Pp gives 1 PP : 2 Pp : 1 pp.",
                working: "Pp \\times Pp",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "pp is yellow, so 1 in 4 (25%) are yellow.",
                working: "25\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Variation means some individuals may survive environmental change or disease.",
                working: "\\text{adaptation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This increases the population's chance of long-term survival (evolution by natural selection).",
                working: "\\text{survival advantage}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) PP and pp (b) PP × pp → all Pp, all purple (c) 25% yellow (d) variation allows adaptation and survival",
            commonErrors: [
              "In (a), guessing the purple parent is Pp — if it were Pp × pp, half the offspring would be yellow, so it must be PP.",
              "In (c), forgetting the offspring of the F1 are heterozygous Pp.",
            ],
            examinerNote:
              "M1 A1 for (a); M1 A1 for (b); M1 A1 for (c); M1 A1 for (d).",
          },
        },
        {
          id: "biosl-u2-inheritance-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does meiosis produce from one diploid cell?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two haploid cells only" },
              { id: "b", text: "Two diploid cells" },
              { id: "c", text: "Four haploid gametes" },
              { id: "d", text: "One diploid gamete" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meiosis",
                statement:
                  "Meiosis is two divisions that produce four haploid gametes from one diploid cell.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis halves the chromosome number.",
                working: "2n \\to n",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The products are four haploid gametes.",
                working: "4 \\text{ gametes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Four haploid gametes",
            commonErrors: [
              "Confusing meiosis with mitosis, which produces two diploid cells.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement correctly distinguishes genotype from phenotype?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Genotype is the observable characteristic; phenotype is the allele combination",
              },
              {
                id: "b",
                text: "Genotype applies only to gametes; phenotype only to zygotes",
              },
              { id: "c", text: "Both terms mean the same thing" },
              {
                id: "d",
                text: "Genotype is the allele combination; phenotype is the observable characteristic",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Genotype and phenotype",
                statement:
                  "Genotype is the genetic makeup (alleles); phenotype is the observable characteristic produced by genotype and environment.",
              },
            ],
            steps: [
              {
                reasoning: "Genotype refers to alleles such as BB, Bb or bb.",
                working: "\\text{allele combination}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Phenotype refers to what is observed, such as tall or dwarf.",
                working: "\\text{observable trait}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Genotype = allele combination; phenotype = observable characteristic",
            commonErrors: ["Reversing the two definitions."],
          },
        },
        {
          id: "biosl-u2-inheritance-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a cross Bb × bb, where B is dominant, what is the expected phenotypic ratio of the offspring?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1:2:1" },
              { id: "b", text: "All dominant" },
              { id: "c", text: "3:1" },
              { id: "d", text: "1:1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Test cross",
                statement:
                  "A heterozygote crossed with a homozygous recessive produces equal numbers of dominant and recessive phenotypes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Offspring genotypes are Bb and bb in equal proportions.",
                working: "Bb : bb = 1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bb shows the dominant phenotype and bb the recessive phenotype, giving 1:1.",
                working: "1:1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 1:1",
            commonErrors: [
              "Using the 3:1 ratio — that applies to Bb × Bb, not Bb × bb.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "When is a dominant allele expressed in the phenotype?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only in gametes" },
              { id: "b", text: "Whenever at least one copy is present" },
              { id: "c", text: "Only when it is homozygous" },
              { id: "d", text: "Never if a recessive allele is also present" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dominant allele",
                statement:
                  "A dominant allele is expressed in the phenotype whenever it is present, even if a recessive allele is also present.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One copy of the dominant allele is sufficient for expression.",
                working: "BB \\text{ or } Bb",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The recessive phenotype appears only in bb individuals.",
                working: "bb \\text{ only}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Whenever at least one copy is present",
            commonErrors: [
              "Thinking dominance requires two copies — that describes recessive expression.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A plant with genotype BB is crossed with a plant of genotype Bb. Calculate the expected numbers of BB, Bb and bb offspring out of four offspring.",
          response: {
            type: "numeric",
            parts: [
              { label: "BB offspring", answer: 2 },
              { label: "Bb offspring", answer: 2 },
              { label: "bb offspring", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monohybrid cross",
                statement:
                  "Gametes combine randomly; a Punnett square predicts the genotype and phenotype ratios of offspring.",
              },
            ],
            steps: [
              {
                reasoning:
                  "BB produces only B gametes; Bb produces B and b gametes.",
                working: "B \\text{ and } B,b",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Possible offspring are BB, Bb, BB and Bb.",
                working: "BB,Bb,BB,Bb",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two offspring are BB and two are Bb.",
                working: "2 \\text{ each}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "No bb offspring are possible because one parent always contributes B.",
                working: "0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "BB = 2; Bb = 2; bb = 0",
            commonErrors: ["Assuming a 1:2:1 ratio — that requires Bb × Bb."],
          },
        },
        {
          id: "biosl-u2-inheritance-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A heterozygote Bb is crossed with a homozygous recessive bb. If 200 offspring are produced, calculate the expected numbers of Bb offspring, bb offspring and offspring showing the recessive phenotype.",
          response: {
            type: "numeric",
            parts: [
              { label: "Bb offspring", answer: 100 },
              { label: "bb offspring", answer: 100 },
              { label: "Recessive phenotype offspring", answer: 100 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Test cross",
                statement:
                  "Bb × bb gives a 1:1 genotype ratio; bb offspring show the recessive phenotype.",
              },
            ],
            steps: [
              {
                reasoning: "Bb × bb produces Bb and bb in equal proportions.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Half of 200 = 100 Bb offspring.",
                working: "200/2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The other half = 100 bb offspring.",
                working: "200/2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Only bb shows the recessive phenotype, so 100 offspring are recessive.",
                working: "100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Bb = 100; bb = 100; recessive phenotype = 100",
            commonErrors: [
              "Counting Bb as recessive — Bb shows the dominant phenotype.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A human body cell contains 46 chromosomes. Calculate the number of chromosomes in each cell after meiosis I and after meiosis II.",
          response: {
            type: "numeric",
            parts: [
              { label: "After meiosis I", answer: 23 },
              { label: "After meiosis II", answer: 23 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meiosis",
                statement:
                  "Meiosis I separates homologous chromosomes, halving the chromosome number; meiosis II separates sister chromatids without further reducing chromosome number.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis I reduces 46 chromosomes to 23 per cell.",
                working: "46/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After meiosis I each cell has 23 chromosomes.",
                working: "23",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Meiosis II separates chromatids but does not change the chromosome number, so cells still have 23.",
                working: "23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "23 after meiosis I; 23 after meiosis II",
            commonErrors: [
              "Thinking meiosis II halves the number again — it separates sister chromatids only.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A diploid cell has chromosome number 2n = 8. Calculate the haploid number n and the total number of gametes produced when this cell undergoes meiosis.",
          response: {
            type: "numeric",
            parts: [
              { label: "Haploid number n", answer: 4 },
              { label: "Gametes produced", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Haploid and diploid",
                statement:
                  "Diploid cells have two sets of chromosomes (2n); haploid gametes have one set (n). Meiosis produces four gametes.",
              },
            ],
            steps: [
              {
                reasoning: "n = 2n ÷ 2 = 8 ÷ 2.",
                working: "8/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The haploid number is 4.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Meiosis produces four gametes.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "n = 4; 4 gametes",
            commonErrors: [
              "Answering n = 8 — the haploid number is half the diploid number.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Two heterozygous parents Bb × Bb have four children. Assuming independent assortment, calculate the probability that all four children show the dominant phenotype, expressed as a percentage.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Probability (%)",
                answer: 31.640625,
                unit: "%",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Probability in inheritance",
                statement:
                  "Each child of Bb × Bb has a 3/4 probability of the dominant phenotype; independent events multiply probabilities.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Probability one child shows dominant phenotype = 3/4.",
                working: "3/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Probability for four children = (3/4)^4 = 81/256.",
                working: "(3/4)^{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "81/256 × 100 = 31.640625%.",
                working: "81/256 \\times 100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "31.640625%",
            commonErrors: [
              "Using 3/4 once instead of raising it to the fourth power.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A heterozygote Tt is crossed with a homozygous recessive tt, where T is dominant for tall stems. If 240 offspring are produced, calculate the expected number showing the tall phenotype and the expected number showing the dwarf phenotype.",
          response: {
            type: "numeric",
            parts: [
              { label: "Tall offspring", answer: 120 },
              { label: "Dwarf offspring", answer: 120 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Test cross",
                statement:
                  "Tt × tt gives a 1:1 phenotypic ratio because half the offspring are Tt (tall) and half are tt (dwarf).",
              },
            ],
            steps: [
              {
                reasoning: "Tt × tt produces Tt and tt in equal proportions.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Tall Tt = half of 240 = 120.",
                working: "240/2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Dwarf tt = half of 240 = 120.",
                working: "240/2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 tall; 120 dwarf",
            commonErrors: [
              "Expecting a 3:1 ratio — this is a test cross, not Bb × Bb.",
            ],
          },
        },
        {
          id: "biosl-u2-inheritance-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A diploid cell with 2n = 6 undergoes meiosis.",
          parts: [
            {
              label: "a",
              prompt: "Distinguish between haploid and diploid cells.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe what happens to chromosomes during meiosis I and meiosis II.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State two processes that create genetic variation during meiosis.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the number and chromosome number of the gametes produced.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meiosis",
                statement:
                  "Meiosis produces four haploid gametes; meiosis I separates homologous chromosomes and meiosis II separates sister chromatids.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Diploid cells contain two sets of chromosomes (2n).",
                working: "2n",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Haploid cells contain one set (n).",
                working: "n",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Meiosis I separates homologous chromosome pairs.",
                working: "\\text{homologous pairs}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Meiosis II separates sister chromatids.",
                working: "\\text{sister chromatids}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Crossing over exchanges alleles between homologous chromosomes.",
                working: "\\text{crossing over}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Independent assortment randomly distributes chromosome pairs.",
                working: "\\text{independent assortment}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Meiosis produces four gametes.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Each gamete is haploid with n = 3 chromosomes.",
                working: "n=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) diploid 2n, haploid n (b) meiosis I homologous pairs; meiosis II sister chromatids (c) crossing over and independent assortment (d) four haploid gametes with n = 3",
            commonErrors: [
              "Saying meiosis II separates homologous chromosomes — it separates sister chromatids.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-inheritance-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "In peas, purple flowers (P) are dominant to white flowers (p). A plant heterozygous for flower colour is crossed with a homozygous recessive plant.",
          parts: [
            {
              label: "a",
              prompt: "State the genotypes of the two parents.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use a Punnett square or genetic diagram to show the possible offspring genotypes.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the expected phenotypic ratio of the offspring.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one advantage of genetic variation in a population.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monohybrid inheritance",
                statement:
                  "Dominant alleles are expressed when present; Punnett squares predict offspring ratios from parental gametes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The heterozygous parent is Pp.",
                working: "Pp",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "The homozygous recessive parent is pp.",
                working: "pp",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Pp produces P and p gametes; pp produces only p gametes.",
                working: "P,p \\text{ and } p",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Offspring genotypes are Pp, Pp, pp and pp.",
                working: "Pp,Pp,pp,pp",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Pp shows purple and pp shows white.",
                working: "\\text{purple vs white}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "The phenotypic ratio is 1 purple : 1 white.",
                working: "1:1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Variation means some individuals may survive disease or environmental change.",
                working: "\\text{survival advantage}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This increases the chance that the population persists and adapts over time.",
                working: "\\text{adaptation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Pp and pp (b) Pp, Pp, pp, pp (c) 1:1 purple:white (d) variation allows adaptation and survival",
            commonErrors: [
              "Using a 3:1 ratio — this is a test cross, so the ratio is 1:1.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
      ],
    },
    {
      id: "biosl-u2-biotech",
      title: "Biotechnology and genetic engineering",
      skill:
        "Describe PCR, gel electrophoresis and the steps of genetic engineering, and evaluate applications and risks.",
      lesson: {
        sections: [
          {
            heading: "PCR and gel electrophoresis",
            figure: compareTables(
              {
                title: "PCR",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Purpose", "Amplifies a specific DNA sequence"],
                  ["Steps", "Denaturation → annealing → extension"],
                  ["Key enzyme", "Heat-stable Taq polymerase"],
                  ["Output", "Exponential copies of target DNA"],
                ],
              },
              {
                title: "Gel electrophoresis",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Purpose", "Separates DNA fragments by size"],
                  ["Steps", "Load wells → apply field → read bands"],
                  ["Key feature", "Smaller fragments move further"],
                  ["Output", "Band pattern ('DNA fingerprint')"],
                ],
              },
              { caption: "PCR amplifies DNA; gel electrophoresis separates fragments" },
            ),
            body: "**PCR (polymerase chain reaction)** amplifies a specific DNA sequence exponentially through repeated cycles of denaturation, primer annealing and extension by heat-stable **Taq polymerase**. **Gel electrophoresis** separates DNA fragments by size: DNA is loaded into wells in an agarose gel and an electric field draws the negatively charged DNA towards the positive electrode; smaller fragments move further. The pattern of bands acts as a 'DNA fingerprint'.",
          },
          {
            heading: "Genetic engineering steps",
            figure: processFigure(
              [
                { title: "Isolate the gene", subtitle: "Restriction enzyme cuts DNA at a specific sequence", icon: "zap" },
                { title: "Cut the vector", subtitle: "Same enzyme opens the plasmid", icon: "dna" },
                { title: "Join fragments", subtitle: "DNA ligase forms recombinant DNA", icon: "repeat" },
                { title: "Transform host", subtitle: "Recombinant vector enters cells", icon: "arrow-right" },
                { title: "Select and culture", subtitle: "Transformed cells produce the product", icon: "check-circle" },
              ],
              { caption: "Steps of genetic engineering to make recombinant DNA" },
            ),
            body: "To insert a gene into a host: (1) a **restriction enzyme** cuts the DNA at a specific sequence to isolate the gene; (2) the same enzyme cuts a **vector** (e.g. a plasmid or virus) to open it; (3) **DNA ligase** joins the gene into the vector, forming **recombinant DNA**; (4) the vector is introduced into host cells (transformation); (5) transformed cells are selected and cultured. The host then produces the desired protein or trait.",
          },
          {
            heading: "Applications and evaluation",
            figure: compareTables(
              {
                title: "Benefits",
                columns: ["Application", "Benefit"],
                rows: [
                  ["GM crops", "Pest resistance, higher yield"],
                  ["GM bacteria", "Human insulin and medicines"],
                  ["Gene therapy", "Potential treatment of genetic disease"],
                ],
              },
              {
                title: "Concerns",
                columns: ["Risk", "Issue"],
                rows: [
                  ["Ecological", "Unknown long-term effects, gene flow"],
                  ["Health", "Allergenicity, antibiotic resistance markers"],
                  ["Ethical", "Modifying living organisms"],
                ],
              },
              { caption: "Benefits and risks of genetic engineering" },
            ),
            body: "Genetic engineering produces **GM crops** with pest resistance or improved yield, **GM bacteria** that produce human insulin and other medicines, and is used in gene therapy research. Benefits include increased food production and cheaper medicines. Concerns include unknown long-term ecological effects, gene flow to wild relatives, antibiotic resistance markers, and ethical questions about modifying organisms. Each application must be evaluated for benefits against risks.",
          },
        ],
        keyFormulas: [
          {
            name: "PCR",
            statement:
              "Repeated denaturation, annealing, extension — exponential DNA amplification",
          },
          {
            name: "Gel electrophoresis",
            statement:
              "Separates DNA fragments by size; smaller fragments move further",
          },
          {
            name: "Recombinant DNA",
            statement:
              "Restriction enzyme cuts gene and vector; DNA ligase joins them",
          },
        ],
        workedExample: {
          problem:
            "Outline the steps used to produce bacteria that manufacture human insulin.",
          figure: processFigure(
            [
              { title: "Human insulin gene", subtitle: "Isolated with a restriction enzyme", icon: "dna" },
              { title: "Plasmid vector", subtitle: "Cut with the same restriction enzyme", icon: "database" },
              { title: "Recombinant plasmid", subtitle: "Gene ligated into the vector", icon: "repeat" },
              { title: "GM bacteria", subtitle: "Transformed cells cultured to make insulin", icon: "flask" },
            ],
            { caption: "Producing insulin in bacteria by genetic engineering" },
          ),
          solution:
            "1) The human insulin gene is isolated using a restriction enzyme. 2) A bacterial plasmid is cut with the same enzyme. 3) DNA ligase joins the insulin gene into the plasmid. 4) The recombinant plasmid is introduced into bacteria. 5) Transformed bacteria are cultured and produce insulin.",
        },
      },
      questions: [
        {
          id: "biosl-u2-biotech-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the purpose of the polymerase chain reaction (PCR)?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "To amplify (copy) a specific DNA sequence many times",
              },
              { id: "b", text: "To join two DNA fragments together" },
              { id: "c", text: "To cut DNA at specific sequences" },
              { id: "d", text: "To separate DNA fragments by size" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "PCR",
                statement:
                  "PCR exponentially amplifies a target DNA sequence through repeated cycles of denaturation, annealing and extension.",
              },
            ],
            steps: [
              {
                reasoning: "PCR makes many copies of a specific DNA sequence.",
                working: "\\text{amplification}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Gel electrophoresis separates; restriction enzymes cut; ligase joins.",
                working: "\\text{other techniques}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To amplify a specific DNA sequence",
            commonErrors: [
              "Confusing PCR with gel electrophoresis or restriction digestion.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In gel electrophoresis, why do smaller DNA fragments travel further than larger ones?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because the electric field pushes them harder",
              },
              {
                id: "b",
                text: "Because smaller fragments move more easily through the pores of the gel",
              },
              {
                id: "c",
                text: "Because larger fragments are destroyed by the current",
              },
              {
                id: "d",
                text: "Because smaller fragments are positively charged",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gel electrophoresis",
                statement:
                  "DNA fragments are negatively charged and move towards the positive electrode; smaller fragments pass through the gel pores more easily and travel further.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All DNA is negatively charged and moves towards the anode.",
                working: "\\text{negative charge}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Smaller fragments navigate the gel pores more easily, so travel further.",
                working: "\\text{smaller = further}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Smaller fragments move more easily through the gel pores",
            commonErrors: [
              "Thinking larger fragments travel further — they are held back by the gel.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which pair of enzymes is used in genetic engineering to cut DNA and then join the fragments?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Helicase and DNA polymerase" },
              { id: "b", text: "Restriction enzyme and DNA ligase" },
              { id: "c", text: "Amylase and protease" },
              { id: "d", text: "DNA polymerase and RNA polymerase" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Restriction enzyme and ligase",
                statement:
                  "Restriction enzymes cut DNA at specific sequences; DNA ligase joins the fragments together.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Restriction enzymes cut the gene and the vector at matching sites.",
                working: "\\text{restriction enzyme cuts}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "DNA ligase seals the gene into the vector.",
                working: "\\text{ligase joins}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Polymerases synthesise DNA; amylase and protease are digestive enzymes.",
                working: "\\text{other enzymes}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Restriction enzyme and DNA ligase",
            commonErrors: [
              "Choosing polymerase enzymes — they replicate DNA, not cut and join for engineering.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Scientists want to produce a bacterial strain that manufactures human insulin for treating diabetes.",
          parts: [
            {
              label: "a",
              prompt:
                "Outline the steps of genetic engineering used to create this bacterial strain.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the role of a plasmid in this process.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain one benefit of producing insulin using genetically modified bacteria.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Discuss one potential risk or ethical concern of genetic engineering.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Genetic engineering",
                statement:
                  "Restriction enzyme cuts gene and vector; DNA ligase joins them into recombinant DNA; transformed host cells produce the target protein.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Isolate the human insulin gene and cut it with a restriction enzyme; cut a plasmid with the same enzyme.",
                working: "\\text{cut gene and vector}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Join with DNA ligase, introduce into bacteria, select and culture transformed cells.",
                working: "\\text{ligase + transformation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The plasmid acts as a vector carrying the insulin gene into the bacterial cell.",
                working: "\\text{vector}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It replicates inside the bacterium so the gene is copied as the cell divides.",
                working: "\\text{replicates in host}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Bacteria reproduce rapidly and cheaply, producing insulin in large quantities.",
                working: "\\text{rapid, cheap production}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This makes the medicine more affordable and consistent than extraction from animals.",
                working: "\\text{affordable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Concern such as gene flow to wild relatives, antibiotic resistance markers, or unknown long-term effects.",
                working: "\\text{gene flow / resistance}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Discuss the concern with a balanced evaluation.",
                working: "\\text{balanced discussion}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) cut gene and plasmid, ligate, transform bacteria, select and culture (b) plasmid is the vector that carries and replicates the gene (c) rapid, cheap, consistent insulin production (d) e.g. gene flow or antibiotic resistance markers",
            commonErrors: [
              "In (a), omitting the selection step or the role of the vector.",
              "In (d), listing a concern without discussing its significance.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-biotech-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the function of a restriction enzyme in genetic engineering?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It separates DNA fragments by size" },
              { id: "b", text: "It copies DNA during PCR" },
              { id: "c", text: "It cuts DNA at specific base sequences" },
              { id: "d", text: "It joins DNA fragments together" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Restriction enzyme",
                statement:
                  "Restriction enzymes are bacterial enzymes that cut DNA at specific recognition sequences.",
              },
            ],
            steps: [
              {
                reasoning: "Restriction enzymes cut DNA at specific sites.",
                working: "\\text{specific cut}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "DNA ligase joins fragments; Taq polymerase copies DNA; electrophoresis separates fragments.",
                working: "\\text{other techniques}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It cuts DNA at specific base sequences",
            commonErrors: ["Confusing restriction enzymes with DNA ligase."],
          },
        },
        {
          id: "biosl-u2-biotech-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of a vector in genetic engineering?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It carries the gene into a host cell and allows it to be replicated",
              },
              { id: "b", text: "It provides the energy for protein synthesis" },
              { id: "c", text: "It separates DNA fragments by size" },
              { id: "d", text: "It cuts the gene from the chromosome" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector",
                statement:
                  "A vector such as a plasmid or virus carries foreign DNA into a host cell and replicates with it.",
              },
            ],
            steps: [
              {
                reasoning: "The vector delivers the gene into the host cell.",
                working: "\\text{delivery vehicle}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It also replicates inside the host so the gene is copied.",
                working: "\\text{replicates in host}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** It carries the gene into a host cell and allows replication",
            commonErrors: [
              "Thinking the vector is the gene itself — the vector carries the inserted gene.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Why is Taq polymerase used in PCR?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It joins DNA fragments together" },
              { id: "b", text: "It cuts DNA at specific sequences" },
              { id: "c", text: "It separates DNA fragments by size" },
              {
                id: "d",
                text: "It is heat-stable and can survive the high temperatures used to denature DNA",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Taq polymerase",
                statement:
                  "Taq polymerase is a heat-stable DNA polymerase from Thermus aquaticus used to amplify DNA in PCR.",
              },
            ],
            steps: [
              {
                reasoning: "PCR repeatedly heats DNA to separate strands.",
                working: "\\text{heat denaturation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Taq polymerase remains functional at high temperature and extends the new strands.",
                working: "\\text{heat-stable}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** It is heat-stable and survives denaturation temperatures",
            commonErrors: [
              "Confusing Taq polymerase with restriction enzymes or ligase.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "In gel electrophoresis, towards which electrode does DNA move, and why?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Towards the positive electrode because DNA is negatively charged",
              },
              {
                id: "b",
                text: "Towards the negative electrode because DNA is positively charged",
              },
              {
                id: "c",
                text: "Towards the negative electrode because DNA is neutral",
              },
              {
                id: "d",
                text: "Towards the positive electrode because the gel pushes it",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "DNA charge",
                statement:
                  "DNA is negatively charged because of its phosphate groups, so it moves towards the positive electrode in an electric field.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The phosphate backbone gives DNA a negative charge.",
                working: "\\text{negative charge}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Opposite charges attract, so DNA moves towards the positive electrode.",
                working: "\\text{anode}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Towards the positive electrode because DNA is negatively charged",
            commonErrors: [
              "Reversing the direction — negative DNA moves to the positive electrode.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A PCR reaction starts with 3 DNA molecules containing the target sequence. Each cycle doubles the number of target copies. Calculate the number of copies after 5 cycles and after 7 cycles.",
          figure: acctTable(
            ["Cycle", "Target copies"],
            [
              ["Start", "$3$"],
              ["After 1 cycle", "$6$"],
              ["After 5 cycles", "$3 \\times 2^{5} = 96$"],
              ["After 7 cycles", "$3 \\times 2^{7} = 384$"],
            ],
            { caption: "Exponential amplification of target DNA by PCR" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Copies after 5 cycles", answer: 96 },
              { label: "Copies after 7 cycles", answer: 384 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "PCR amplification",
                statement:
                  "Each PCR cycle doubles the number of target DNA molecules, so copies = initial number × 2^cycles.",
              },
            ],
            steps: [
              {
                reasoning: "Copies after n cycles = initial × 2^n.",
                working: "3 \\times 2^{n}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After 5 cycles = 3 × 32 = 96.",
                working: "3 \\times 2^{5}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "After 7 cycles = 3 × 128 = 384.",
                working: "3 \\times 2^{7}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "96 copies after 5 cycles; 384 after 7 cycles",
            commonErrors: [
              "Adding a fixed number of copies each cycle instead of doubling.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "During gel electrophoresis, a 250 bp DNA fragment travels 8.0 cm. Assuming migration distance is inversely proportional to fragment size, calculate the distances travelled by a 500 bp fragment and a 1000 bp fragment.",
          response: {
            type: "numeric",
            parts: [
              { label: "500 bp fragment distance (cm)", answer: 4, unit: "cm" },
              {
                label: "1000 bp fragment distance (cm)",
                answer: 2,
                unit: "cm",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gel electrophoresis",
                statement:
                  "Smaller DNA fragments move further through the gel; under the stated assumption distance is inversely proportional to size.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distance × size is constant: 8.0 × 250 = 2000 bp·cm.",
                working: "8.0 \\times 250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "500 bp distance = 2000 ÷ 500 = 4.0 cm.",
                working: "2000/500",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "1000 bp distance = 2000 ÷ 1000.",
                working: "2000/1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1000 bp distance = 2.0 cm.",
                working: "2.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.0 cm for 500 bp; 2.0 cm for 1000 bp",
            commonErrors: [
              "Assuming larger fragments travel further — they travel less far.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A plasmid vector of 3000 bp is used to carry a 1200 bp human gene. Calculate the size of the recombinant DNA molecule after the gene is inserted.",
          response: {
            type: "numeric",
            parts: [
              { label: "Recombinant DNA size (bp)", answer: 4200, unit: "bp" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Recombinant DNA",
                statement:
                  "Recombinant DNA is formed by inserting a foreign gene into a vector; its size is the sum of vector and insert sizes.",
              },
            ],
            steps: [
              {
                reasoning: "Recombinant size = vector + insert.",
                working: "3000+1200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The recombinant DNA is 4200 bp.",
                working: "4200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4200 bp",
            commonErrors: ["Subtracting the insert size instead of adding it."],
          },
        },
        {
          id: "biosl-u2-biotech-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "In a transformation experiment, about 1 in 500 bacterial cells successfully takes up the recombinant plasmid. If 250 000 cells are exposed to the plasmid, calculate the expected number of transformants and the percentage of cells transformed.",
          response: {
            type: "numeric",
            parts: [
              { label: "Transformants", answer: 500 },
              { label: "Percentage transformed (%)", answer: 0.2, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transformation",
                statement:
                  "Only cells that take up the vector become transformants; efficiency can be calculated from the fraction of cells exposed.",
              },
            ],
            steps: [
              {
                reasoning: "Transformants = 250 000 ÷ 500.",
                working: "250000/500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Expected transformants = 500.",
                working: "500",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Percentage = 500 ÷ 250 000 × 100%.",
                working: "500/250000 \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage transformed = 0.2%.",
                working: "0.2\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500 transformants; 0.2%",
            commonErrors: [
              "Using 1/500 as a percentage directly — 1/500 = 0.2%.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Each genetically modified bacterium produces 0.20 pg of insulin per hour. Calculate the total insulin produced in picograms and in micrograms by $5.0 \\times 10^{8}$ bacteria during 4 hours.",
          response: {
            type: "numeric",
            parts: [
              { label: "Insulin (pg)", answer: 400000000 },
              { label: "Insulin (µg)", answer: 400 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unit conversion",
                statement:
                  "Total product = number of cells × rate per cell × time; 1 µg = 1 000 000 pg.",
              },
            ],
            steps: [
              {
                reasoning: "Cell-hours = 5.0 × 10⁸ × 4 = 2.0 × 10⁹.",
                working: "5.0 \\times 10^{8} \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Insulin = 2.0 × 10⁹ × 0.20 pg = 4.0 × 10⁸ pg.",
                working: "2.0 \\times 10^{9} \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total insulin = 400 000 000 pg.",
                working: "4.0 \\times 10^{8}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Convert using 1 µg = 10⁶ pg.",
                working: "1 \\mu g=10^{6}\\text{ pg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "4.0 × 10⁸ pg = 400 µg.",
                working: "4.0 \\times 10^{8}/10^{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 000 000 pg = 400 µg",
            commonErrors: [
              "Forgetting to multiply by the 4-hour culture time.",
            ],
          },
        },
        {
          id: "biosl-u2-biotech-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A restriction enzyme cuts a 6000 bp plasmid into three fragments in the size ratio 1:2:3. Calculate the sizes of the smallest, middle and largest fragments.",
          response: {
            type: "numeric",
            parts: [
              { label: "Smallest fragment (bp)", answer: 1000 },
              { label: "Middle fragment (bp)", answer: 2000 },
              { label: "Largest fragment (bp)", answer: 3000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Restriction digest",
                statement:
                  "Fragment sizes in a ratio can be found by dividing the total length by the sum of ratio parts.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio parts sum to 1 + 2 + 3 = 6.",
                working: "1+2+3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One ratio unit = 6000 ÷ 6 = 1000 bp.",
                working: "6000/6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fragments are 1000 bp, 2000 bp and 3000 bp.",
                working: "1000,2000,3000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The sizes sum to 6000 bp, matching the plasmid.",
                working: "1000+2000+3000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1000 bp, 2000 bp and 3000 bp",
            commonErrors: ["Treating the ratio numbers as bp values directly."],
          },
        },
        {
          id: "biosl-u2-biotech-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "Scientists use genetic engineering to produce human insulin in bacteria.",
          parts: [
            {
              label: "a",
              prompt:
                "Outline the steps needed to insert the human insulin gene into a bacterial plasmid.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State the role of DNA ligase and the transformed bacteria.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why bacteria are useful for producing human proteins.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one advantage of this method compared with extracting insulin from animals.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Genetic engineering",
                statement:
                  "Restriction enzymes cut the gene and vector, DNA ligase joins them into recombinant DNA, and transformed host cells produce the target protein.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Cut the human insulin gene and a plasmid with the same restriction enzyme.",
                working: "\\text{restriction enzyme}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Join the gene into the plasmid using DNA ligase.",
                working: "\\text{DNA ligase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "DNA ligase forms the phosphodiester bonds joining gene and vector.",
                working: "\\text{joins DNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Transformed bacteria contain recombinant plasmids and can produce insulin.",
                working: "\\text{insulin production}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Bacteria reproduce rapidly and are easy to culture in fermenters.",
                working: "\\text{rapid growth}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "They can be grown in large quantities cheaply to produce protein.",
                working: "\\text{large-scale production}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Bacterial production is faster, cheaper and more consistent than animal extraction.",
                working: "\\text{cheaper and consistent}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "It also avoids ethical concerns associated with using animals as a source.",
                working: "\\text{ethical benefit}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) cut gene and plasmid, ligate (b) ligase joins; transformed bacteria produce insulin (c) rapid, cheap large-scale growth (d) faster, cheaper, consistent and avoids animal use",
            commonErrors: [
              "Omitting the selection/culture step or confusing restriction enzymes with ligase.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-biotech-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Genetic engineering is used to produce GM crops and GM bacteria. Evaluate its benefits and risks.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how PCR and gel electrophoresis are used in biotechnology.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State two benefits of genetic engineering.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State two potential risks or ethical concerns.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Conclude whether genetic engineering should be used, giving a balanced judgement.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biotechnology evaluation",
                statement:
                  "PCR amplifies DNA and gel electrophoresis separates fragments; genetic engineering offers benefits but also ecological, health and ethical risks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "PCR amplifies a specific DNA sequence through repeated cycles.",
                working: "\\text{PCR amplification}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Gel electrophoresis separates DNA fragments by size, e.g. for analysis or DNA fingerprinting.",
                working: "\\text{gel separation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Benefits include increased crop yield or pest resistance and cheaper medicines such as insulin.",
                working: "\\text{yield/medicines}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A second valid benefit such as disease-resistant crops or gene therapy research is credited.",
                working: "\\text{second benefit}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risks include unknown long-term ecological effects or gene flow to wild relatives.",
                working: "\\text{ecological risk}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Other concerns include antibiotic resistance markers or ethical issues about modifying organisms.",
                working: "\\text{ethical concern}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A balanced conclusion recognises both benefits and risks.",
                working: "\\text{balanced judgement}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Use should be regulated and evaluated case by case rather than accepted or rejected absolutely.",
                working: "\\text{case-by-case}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) PCR amplifies DNA; gel electrophoresis separates fragments (b) e.g. higher yield, cheaper medicines (c) e.g. gene flow, antibiotic resistance, ethical concerns (d) balanced conclusion supporting regulated use",
            commonErrors: [
              "Listing only benefits or only risks without a judgement.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
      ],
    },
  ],
};
