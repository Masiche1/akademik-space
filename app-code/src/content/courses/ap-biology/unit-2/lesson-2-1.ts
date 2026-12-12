import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
  punnettFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "apbio-u2-lesson-2-1",
  code: "2-1",
  title: "Meiosis and Mendelian Inheritance",
  goal: "I CAN predict offspring ratios and explain the sources of genetic variation.",
  standards: ["GEN-1"],
  vocabulary: [
    {
      term: "Meiosis",
      definition:
        "Two divisions producing four haploid gametes with half the chromosomes.",
    },
    {
      term: "Crossing over",
      definition:
        "Exchange of chromosome segments in prophase I creating new allele combinations.",
    },
    {
      term: "Independent assortment",
      definition: "Random alignment of homologous pairs in metaphase I.",
    },
    { term: "Homozygous", definition: "Two identical alleles ($AA$ or $aa$)." },
    { term: "Heterozygous", definition: "Two different alleles ($Aa$)." },
    {
      term: "Punnett square",
      definition: "Grid predicting offspring genotypes from parental alleles.",
    },
  ],
  concepts: [
    {
      id: "apbio-u2-meiosis-inheritance",
      title: "Meiosis and inheritance",
      skill: "Predict genetic outcomes and explain variation sources.",
      lesson: {
        sections: [
          {
            heading: "Meiosis",
            figure: processFigure(
              [
                {
                  title: "Prophase I",
                  subtitle: "homologs pair; crossing over shuffles alleles",
                  icon: "dna",
                },
                {
                  title: "Metaphase I",
                  subtitle: "homologous pairs align randomly",
                  icon: "git-branch",
                },
                {
                  title: "Anaphase I → II",
                  subtitle: "homologs then sister chromatids separate",
                  icon: "arrow-right",
                },
                {
                  title: "Four haploid gametes",
                  subtitle: "n chromosomes each — genetically unique",
                  icon: "circle-dot",
                },
              ],
              {
                layout: "row",
                caption:
                  "Meiosis: 2n → 4 haploid gametes with new allele combinations",
              },
            ),
            body: "Diploid cells ($2n$) divide twice to produce four haploid ($n$) gametes. Crossing over in prophase I and independent assortment in metaphase I shuffle alleles — together with random fertilization, these generate nearly infinite genetic variation.",
          },
          {
            heading: "Mendelian genetics",
            figure: punnettFigure({
              caption: "Monohybrid cross Tt × Tt — 1:2:1 genotype, 3:1 phenotype",
            }),
            body: "Dominant alleles mask recessive ones in heterozygotes. A monohybrid cross $Aa \\times Aa$ yields $1 AA : 2 Aa : 1 aa$ — the classic $3:1$ phenotype ratio when $A$ is dominant. Test crosses ($Aa \\times aa$) reveal hidden recessive alleles via $1:1$ ratios.",
          },
        ],
        keyFormulas: [
          {
            name: "Monohybrid ratio",
            statement: "$Aa \\times Aa \\to 1:2:1$ genotype, $3:1$ phenotype",
          },
          {
            name: "Dihybrid ratio",
            statement: "$AaBb \\times AaBb \\to 9:3:3:1$ phenotype",
          },
        ],
        workedExample: {
          problem:
            "Tall ($T$) is dominant to short ($t$). Two heterozygous parents cross. What fraction of offspring are short?",
          figure: punnettFigure({
            caption:
              "Tt × Tt — only the tt box gives the short phenotype",
          }),
          solution:
            "$Tt \\times Tt \\to 1 TT : 2 Tt : 1 tt$. Only $tt$ is short: fraction $= \\frac{1}{4} = 25\\%$.",
        },
      },
      questions: [
        {
          id: "apbio-u2-meiosis-inheritance-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Crossing over occurs during ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "anaphase II",
              },
              {
                id: "b",
                text: "prophase I of meiosis",
              },
              {
                id: "c",
                text: "metaphase II",
              },
              {
                id: "d",
                text: "interphase",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Crossing over",
                statement:
                  "Homologous chromosomes exchange segments early in meiosis I.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Crossing over happens in prophase I when homologs pair as tetrads.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Prophase I",
            commonErrors: [
              "Placing crossing over in meiosis II where no homologs exist.",
            ],
          },
        },
        {
          id: "apbio-u2-meiosis-inheritance-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "$Aa \\times Aa$ where $A$ is dominant. What fraction shows the dominant phenotype?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{1}{4}$",
              },
              {
                id: "b",
                text: "$\\frac{1}{2}$",
              },
              {
                id: "c",
                text: "$\\frac{3}{4}$",
              },
              {
                id: "d",
                text: "$1$",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Punnett ratio",
                statement: "$AA + Aa$ show dominant = $1 + 2 = 3$ of $4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dominant phenotype appears in $AA$ and $Aa$ — $\\frac{3}{4} = 75\\%$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$\\frac{3}{4}$",
            commonErrors: ["Counting only $AA$ as dominant phenotype."],
          },
        },
        {
          id: "apbio-u2-meiosis-inheritance-q3",
          figure: acctTable(
            ["Phenotype class", "Genotypes", "Ratio"],
            [
              ["Both dominant traits", "A_B_", "9"],
              ["A dominant, b recessive", "A_bb", "3"],
              ["a recessive, B dominant", "aaB_", "3"],
              ["Both recessive", "aabb", "1"],
            ],
            {
              title: "Dihybrid cross AaBb × AaBb",
              caption: "Classic 9:3:3:1 phenotypic ratio",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "In a dihybrid cross $AaBb \\times AaBb$, what fraction of offspring show both dominant traits? Enter as a decimal.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Fraction",
                answer: 0.5625,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Dihybrid ratio",
                statement:
                  "Both dominant = $\\frac{3}{4} \\times \\frac{3}{4}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{9}{16} = 0.5625$ — the $9$ in the $9:3:3:1$ ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$0.5625$ or $\\frac{9}{16}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.5625$",
            commonErrors: [
              "Adding probabilities instead of multiplying independent traits.",
            ],
          },
        },
        {
          id: "apbio-u2-meiosis-inheritance-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain three mechanisms that generate genetic variation in sexually reproducing organisms.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Crossing over",
                statement: "New allele combinations on chromosomes.",
              },
              {
                kind: "concept",
                name: "Independent assortment",
                statement: "Random homolog alignment.",
              },
              {
                kind: "concept",
                name: "Random fertilization",
                statement: "Any sperm can meet any egg.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Crossing over in prophase I creates recombinant chromosomes with novel allele combinations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Independent assortment in metaphase I gives $2^n$ possible gamete combinations for $n$ chromosome pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Random fertilization ensures each zygote gets a unique combination of parental gametes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Crossing over, independent assortment, random fertilization",
            commonErrors: [
              "Listing only one mechanism or confusing them with mutation.",
            ],
          },
        },
        {
          id: "apbio-u2-meiosis-inheritance-q5",
          figure: acctTable(
            ["Offspring phenotype", "Count (out of 80)"],
            [
              ["Tall", "38"],
              ["Short", "42"],
            ],
            {
              title: "Test cross results — tall (T) dominant to short (t)",
              caption: "A tall plant of unknown genotype was crossed with a short (tt) plant",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A tall plant (dominant T, unknown genotype) was test-crossed with a short plant (tt). The offspring counts are in the table.\n\n(a) State the expected offspring ratio if the tall parent were TT.\n\n(b) State the expected ratio if the tall parent were Tt.\n\n(c) Deduce the tall parent's genotype and justify your answer.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Test cross",
                statement:
                  "Crossing a dominant-phenotype individual with a homozygous recessive reveals hidden alleles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If the parent were TT: TT × tt → all offspring tall (100% Tt) — ratio 1:0 tall:short.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If the parent were Tt: Tt × tt → 1 Tt : 1 tt — expected 1:1 tall:short.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Observed 38:42 ≈ 1:1 — no all-tall or all-short skew — consistent ONLY with Tt parent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: the tall parent is heterozygous (Tt); it carried a hidden recessive t allele.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Parent is Tt — test cross gave ≈1:1, ruling out TT",
            commonErrors: [
              "Ignoring that TT × tt can never produce short offspring.",
              "Assuming the tall parent must be TT because tall is dominant.",
            ],
          },
        },
      ],
    },
  ],
};
