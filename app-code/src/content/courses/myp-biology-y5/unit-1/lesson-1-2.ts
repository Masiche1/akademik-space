import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "mypb5-u1-lesson-1-2",
  code: "1-2",
  title: "Mitosis, Meiosis and Monohybrid Inheritance",
  goal: "I CAN compare mitosis and meiosis, construct Punnett squares for monohybrid crosses, and predict offspring genotypes and phenotypes.",
  standards: [
    "Key concept: Change",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Mitosis",
      definition:
        "Nuclear division producing two genetically identical diploid daughter cells; used for growth and repair.",
    },
    {
      term: "Meiosis",
      definition:
        "Two-stage nuclear division producing four genetically different haploid gametes; introduces variation.",
    },
    {
      term: "Haploid (n)",
      definition:
        "Cell with one set of chromosomes, e.g. gametes (n = 23 in humans).",
    },
    {
      term: "Diploid (2n)",
      definition:
        "Cell with two sets of chromosomes, e.g. body cells (2n = 46 in humans).",
    },
    {
      term: "Crossing over",
      definition:
        "Exchange of chromosome segments between homologous pairs during prophase I of meiosis, creating new allele combinations.",
    },
    {
      term: "Punnett square",
      definition:
        "Grid used to predict offspring genotypes and phenotypes from parental gametes.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u1-mitosis-meiosis",
      title: "Mitosis versus meiosis",
      skill:
        "Distinguish the stages and outcomes of mitosis and meiosis, including chromosome number changes and sources of variation.",
      lesson: {
        sections: [
          {
            heading: "Mitosis",
            figure: processFigure(
              [
                {
                  title: "Prophase",
                  subtitle: "Chromosomes condense; spindle forms",
                  icon: "dna",
                },
                {
                  title: "Metaphase",
                  subtitle: "Chromosomes align at the equator",
                  icon: "circle-dot",
                },
                {
                  title: "Anaphase",
                  subtitle: "Sister chromatids separate",
                  icon: "arrow-right",
                },
                {
                  title: "Telophase",
                  subtitle: "Two nuclei form; cytokinesis follows",
                  icon: "check-circle",
                },
              ],
              { caption: "The stages of mitosis" },
            ),
            body: "Mitosis is one division giving **two diploid daughter cells genetically identical** to the parent. Stages: **prophase** (chromosomes condense, spindle forms), **metaphase** (chromosomes align at the equator), **anaphase** (sister chromatids separate), **telophase** (two nuclei form), then cytokinesis. Used for growth, repair and asexual reproduction.",
          },
          {
            heading: "Meiosis",
            figure: processFigure(
              [
                {
                  title: "Prophase I",
                  subtitle:
                    "Homologous chromosomes pair; crossing over occurs",
                  icon: "git-branch",
                },
                {
                  title: "Anaphase I",
                  subtitle: "Homologous pairs separate",
                  icon: "arrow-right",
                },
                {
                  title: "Meiosis II",
                  subtitle: "Sister chromatids separate like mitosis",
                  icon: "repeat",
                },
                {
                  title: "Four gametes",
                  subtitle: "Haploid and genetically different",
                  icon: "check-circle",
                },
              ],
              { caption: "Meiosis produces four varied haploid gametes" },
            ),
            body: "Meiosis is **two divisions** giving **four haploid gametes**, each genetically different. In **prophase I** homologous chromosomes pair and **crossing over** occurs; in anaphase I homologous pairs separate (not sister chromatids). Independent assortment of chromosomes in metaphase I adds further variation.",
          },
          {
            heading: "Why the difference matters",
            figure: compareTables(
              {
                title: "Mitosis",
                columns: ["Divisions", "Products", "Variation"],
                rows: [
                  ["1", "2 diploid identical cells", "None (clones)"],
                ],
              },
              {
                title: "Meiosis",
                columns: ["Divisions", "Products", "Variation"],
                rows: [
                  [
                    "2",
                    "4 haploid different gametes",
                    "Crossing over + independent assortment",
                  ],
                ],
              },
              { caption: "Mitosis versus meiosis" },
            ),
            body: "Mitosis preserves the chromosome number for growth; meiosis halves it so fertilisation can restore 2n, and its variation (crossing over + independent assortment + random fertilisation) provides raw material for evolution. Errors such as **nondisjunction** produce aneuploidy like Down syndrome (trisomy 21).",
          },
        ],
        keyFormulas: [
          {
            name: "Mitosis",
            statement: "1 division → 2 diploid identical cells",
          },
          {
            name: "Meiosis",
            statement: "2 divisions → 4 haploid varied gametes",
          },
          {
            name: "Human chromosome numbers",
            statement: "Somatic cells 2n = 46; gametes n = 23",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["Cell type", "Mitosis", "Meiosis"],
            [
              ["Divisions", "1", "2"],
              ["Products", "2 diploid cells", "4 haploid gametes"],
              ["46 chromosomes →", "46 each", "23 each"],
            ],
            { caption: "Chromosome number halving in meiosis" },
          ),
          problem:
            "A cell with 46 chromosomes undergoes meiosis. How many chromosomes are in each gamete?",
          solution:
            "Meiosis halves the chromosome number: $46 \\div 2 = 23$ chromosomes per haploid gamete.",
        },
      },
      questions: [
        {
          id: "mypb5-u1-mitosis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many daughter cells does one round of mitosis produce?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One identical diploid cell" },
              { id: "b", text: "Four varied haploid cells" },
              { id: "c", text: "Two identical diploid cells" },
              { id: "d", text: "Two varied haploid cells" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis",
                statement:
                  "One division producing two genetically identical diploid cells.",
              },
            ],
            steps: [
              {
                reasoning: "Mitosis yields two diploid clones of the parent.",
                working: "\\text{2 diploid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Two identical diploid cells",
            commonErrors: [
              "Confusing mitosis with meiosis, which gives four haploid cells.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypb5-u1-mitosis-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "During which stage of meiosis does crossing over occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Metaphase II" },
              { id: "b", text: "Telophase II" },
              { id: "c", text: "Anaphase I" },
              { id: "d", text: "Prophase I" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Crossing over",
                statement:
                  "Exchange of segments between homologous chromosomes during prophase I.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Homologous chromosomes pair at the chiasmata in prophase I.",
                working: "\\text{prophase I}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the stage.",
                working: "\\text{prophase I}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Prophase I",
            commonErrors: [
              "Choosing anaphase I — that is when homologous pairs separate, after crossing over has occurred.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-mitosis-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A human cell with 46 chromosomes undergoes meiosis followed by fertilisation. What is the chromosome number of the zygote?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "46" },
              { id: "b", text: "23" },
              { id: "c", text: "69" },
              { id: "d", text: "92" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromosome number",
                statement:
                  "Meiosis halves 2n to n; fertilisation of two gametes restores 2n.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Meiosis produces gametes with $46 \\div 2 = 23$ chromosomes.",
                working: "46 \\div 2 = 23",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two gametes fuse: $23 + 23 = 46$.",
                working: "23 + 23 = 46",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zygote is diploid with 46 chromosomes.",
                working: "\\text{2n = 46}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "46",
            commonErrors: [
              "Answering 23 — forgetting fertilisation restores the diploid number.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-mitosis-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student counts chromosomes in onion root tip cells (mitosis) and in anther cells (meiosis).",
          parts: [
            {
              label: "a",
              prompt:
                "State why root tip cells are a good choice for observing mitosis.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how you would prepare and stain a root tip squash to observe chromosomes.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Predict the chromosome number in a root tip cell if the anther cell has 16 chromosomes and meiosis has occurred.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain one advantage to a species of producing genetically varied gametes by meiosis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cell division",
                statement:
                  "Mitosis maintains chromosome number; meiosis halves it and creates variation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Root tips contain actively dividing meristem cells; many cells in mitosis at once.",
                working: "\\text{meristem}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "High mitotic index makes chromosomes easy to find.",
                working: "\\text{many dividing cells}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Cut root tip, hydrolyse in acid to separate cells, stain with acetic orcein/Feulgen, squash under coverslip.",
                working: "\\text{hydrolysis + stain}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Observe under microscope, identify stages by chromosome arrangement.",
                working: "\\text{microscope}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Anther cells are gametocytes: after meiosis haploid n = 16, so body cells are 2n = 32.",
                working: "2n = 32",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Root tip cells are diploid body cells with 32 chromosomes.",
                working: "\\text{32 chromosomes}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Genetic variation allows populations to adapt to changing environments and resist disease.",
                working: "\\text{variation}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Link variation to survival/reproduction advantage.",
                working: "\\text{adaptation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) meristem cells divide rapidly; (b) acid hydrolysis, stain, squash, observe; (c) root tip cells have 32 chromosomes; (d) variation aids adaptation and survival",
            commonErrors: [
              "In (c), answering 16 — forgetting that root cells are diploid while gametes are haploid.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-mitosis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many genetically identical daughter cells are produced by one mitotic division?",
          response: {
            type: "numeric",
            parts: [{ label: "Daughter cells", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis",
                statement:
                  "Mitosis produces two genetically identical diploid daughter cells.",
              },
            ],
            steps: [
              {
                reasoning: "One mitotic division produces two daughter cells.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 daughter cells",
          },
        },
        {
          id: "mypb5-u1-mitosis-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A human body cell has $2n=46$ chromosomes. Calculate the chromosome number in a gamete and in each daughter cell after mitosis.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gamete chromosomes", answer: 23 },
              { label: "Daughter-cell chromosomes", answer: 46 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chromosome number",
                statement:
                  "Meiosis halves $2n$ to $n$; mitosis preserves $2n$.",
              },
            ],
            steps: [
              {
                reasoning: "Gametes are haploid, so $46/2=23$.",
                working: "46/2=23",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mitosis conserves the diploid number in each daughter.",
                working: "2n=46",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "23 chromosomes in a gamete and 46 in each mitotic daughter",
          },
        },
        {
          id: "mypb5-u1-mitosis-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student compares mitosis and meiosis in a diploid organism.",
          parts: [
            {
              label: "a",
              prompt:
                "Compare the number of divisions and daughter cells produced.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Compare the genetic similarity of the products.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Mitosis and meiosis",
                statement:
                  "Mitosis gives two identical diploid cells; meiosis gives four varied haploid gametes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Mitosis involves one division and produces two daughter cells.",
                working: "mitosis:1\\to2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Meiosis involves two divisions and produces four daughter cells.",
                working: "meiosis:2\\to4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Mitotic daughters are genetically identical to the parent and each other.",
                working: "identical",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Meiotic gametes differ because of crossing over, independent assortment and random fertilisation later.",
                working: "varied",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mitosis: one division, two identical diploid cells; meiosis: two divisions, four varied haploid cells.",
          },
        },
        {
          id: "mypb5-u1-mitosis-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A cell containing 6 chromosomes undergoes mitosis. Calculate the number of daughter cells and the chromosome number in each daughter.",
          response: {
            type: "numeric",
            parts: [
              { label: "Daughter cells", answer: 2 },
              { label: "Chromosomes per daughter", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis outcome",
                statement:
                  "Mitosis conserves chromosome number and produces two daughters.",
              },
            ],
            steps: [
              {
                reasoning: "One mitotic division produces two daughter cells.",
                working: "1\\to2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each daughter receives the same chromosome complement, 6.",
                working: "2n=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 daughter cells with 6 chromosomes each",
          },
        },
        {
          id: "mypb5-u1-mitosis-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many named mitotic stages occur from prophase to telophase?",
          response: {
            type: "numeric",
            parts: [{ label: "Mitotic stages", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitotic stages",
                statement:
                  "Mitosis is divided into prophase, metaphase, anaphase and telophase.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Prophase, metaphase, anaphase and telophase give four stages.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4 stages",
          },
        },
        {
          id: "mypb5-u1-mitosis-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An organism has $2n=20$ chromosomes. Calculate the chromosome number in each gamete and the total chromosomes in four gametes.",
          figure: acctTable(
            ["Stage", "Diploid (2n)", "Haploid (n)"],
            [
              ["Body cell", "20", "—"],
              ["Gamete", "—", "10"],
              ["Four gametes", "—", "40 total"],
            ],
            { caption: "Chromosome numbers after meiosis" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Chromosomes per gamete", answer: 10 },
              { label: "Total in four gametes", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Meiosis chromosome number",
                statement:
                  "Meiosis halves the chromosome number and produces four haploid gametes.",
              },
            ],
            steps: [
              {
                reasoning: "Each gamete receives half the diploid complement.",
                working: "20/2=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Four gametes contain $4\\times10=40$ chromosomes in total.",
                working: "4\\times10=40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 chromosomes per gamete; 40 in four gametes",
          },
        },
        {
          id: "mypb5-u1-mitosis-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A teacher asks students to order the stages of mitosis.",
          parts: [
            {
              label: "a",
              prompt: "List the stages from first to last.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State what happens to the nucleus at the end of mitosis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitotic stages",
                statement:
                  "Mitosis proceeds through prophase, metaphase, anaphase and telophase before cytokinesis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The correct sequence is prophase, metaphase, anaphase, telophase.",
                working: "P-M-A-T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Cytokinesis follows telophase to separate the cytoplasm.",
                working: "cytokinesis",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "During telophase two nuclei reform around the separated chromosome sets.",
                working: "2\\text{ nuclei}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each nucleus contains the same chromosome number as the parent cell.",
                working: "same\\text{ chromosome number}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Prophase → metaphase → anaphase → telophase → cytokinesis; two identical nuclei form.",
          },
        },
        {
          id: "mypb5-u1-mitosis-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which process creates new allele combinations during meiosis I?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Crossing over and independent assortment" },
              { id: "b", text: "Cytokinesis" },
              { id: "c", text: "Sister chromatid separation" },
              { id: "d", text: "DNA replication" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Meiotic variation",
                statement:
                  "Crossing over and independent assortment generate genetically different gametes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "These mechanisms shuffle alleles between homologous chromosomes and gametes.",
                working: "crossing\\text{ over}+assortment",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Crossing over and independent assortment",
          },
        },
        {
          id: "mypb5-u1-mitosis-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A diploid cell has $2n=14$ chromosomes. Calculate the number of mitotic divisions required to produce two daughter cells and the total chromosomes in both daughters.",
          response: {
            type: "numeric",
            parts: [
              { label: "Divisions", answer: 1 },
              { label: "Total chromosomes", answer: 28 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis conservation",
                statement:
                  "Mitosis conserves chromosome number while increasing cell number.",
              },
            ],
            steps: [
              {
                reasoning: "One mitotic division produces two daughter cells.",
                working: "1\\text{ division}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each daughter has 14 chromosomes, so the total is $2\\times14=28$.",
                working: "2\\times14=28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 division and 28 total chromosomes",
          },
        },
        {
          id: "mypb5-u1-mitosis-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nondisjunction?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Failure of chromosomes to separate correctly during meiosis",
              },
              { id: "b", text: "Normal splitting of sister chromatids" },
              {
                id: "c",
                text: "Exchange of segments between homologous chromosomes",
              },
              { id: "d", text: "A type of fertilisation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nondisjunction",
                statement:
                  "Failure of homologous chromosomes or sister chromatids to separate during division.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nondisjunction can produce gametes with abnormal chromosome numbers.",
                working: "aneuploidy",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Failure of chromosomes to separate correctly during meiosis",
          },
        },
        {
          id: "mypb5-u1-mitosis-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which process separates the cytoplasm after nuclear division?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Osmosis" },
              { id: "b", text: "Crossing over" },
              { id: "c", text: "Transcription" },
              { id: "d", text: "Cytokinesis" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cytokinesis",
                statement:
                  "Cytokinesis divides the cytoplasm after mitosis or meiosis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nuclear division is completed before the cytoplasm is partitioned.",
                working: "cytokinesis",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Cytokinesis",
          },
        },
        {
          id: "mypb5-u1-mitosis-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gamete contains 24 chromosomes. What is the diploid chromosome number of the organism?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "24" },
              { id: "b", text: "12" },
              { id: "c", text: "96" },
              { id: "d", text: "48" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Haploid–diploid relation",
                statement:
                  "Fertilisation restores $2n$ by combining two $n$ gametes.",
              },
            ],
            steps: [
              {
                reasoning: "Diploid number is twice the haploid number.",
                working: "2\\times24=48",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 48",
          },
        },
      ],
    },
    {
      id: "mypb5-u1-inheritance",
      title: "Monohybrid inheritance and Punnett squares",
      skill:
        "Use genetic crosses to predict genotypes and phenotypes, including carriers and test crosses.",
      lesson: {
        sections: [
          {
            heading: "Alleles and genotypes",
            figure: compareTables(
              {
                title: "Homozygous",
                columns: ["Genotype", "Phenotype"],
                rows: [
                  ["TT or tt", "One trait only"],
                ],
              },
              {
                title: "Heterozygous",
                columns: ["Genotype", "Phenotype"],
                rows: [
                  ["Tt", "Dominant trait shown; t is hidden"],
                ],
              },
              { caption: "Genotypes at a single locus" },
            ),
            body: "A **gene** occupies a locus on a chromosome; alternative forms are **alleles**. **Homozygous** = two identical alleles (TT or tt); **heterozygous** = two different alleles (Tt). A **dominant** allele masks a **recessive** allele in the phenotype; recessive traits appear only in homozygotes. **Genotype** is the allele combination; **phenotype** is the observed characteristic.",
          },
          {
            heading: "Punnett squares",
            figure: acctTable(
              ["♀ \\ ♂", "T", "t"],
              [
                ["T", "TT", "Tt"],
                ["t", "Tt", "tt"],
              ],
              {
                title: "Punnett square for Tt × Tt",
                strongRows: [],
                caption: "Offspring genotypes: 1 TT : 2 Tt : 1 tt",
              },
            ),
            body: "To predict offspring, write the gametes of each parent along the edges of a grid. For a monohybrid cross Tt × Tt, the offspring genotypes are 1 TT : 2 Tt : 1 tt, giving a **3:1 phenotypic ratio** (if T is dominant). A cross of two recessive homozygotes (tt × tt) gives all recessive offspring — a useful **test cross**.",
          },
          {
            heading: "Carriers and probability",
            figure: acctTable(
              ["Offspring genotype", "AA", "Aa", "aa"],
              [
                ["Probability", "$1/4$", "$1/2$", "$1/4$"],
                ["Phenotype", "Unaffected", "Unaffected (carrier)", "Affected"],
              ],
              { caption: "Expected outcomes of an Aa × Aa cross" },
            ),
            body: "A **carrier** is a heterozygote for a recessive allele (e.g. Tt for cystic fibrosis) — unaffected but can pass the allele on. Two carrier parents have a $\\frac{1}{4}$ chance of an affected (tt) child per pregnancy. Punnett squares assume independent assortment and no linkage for the single gene studied.",
          },
        ],
        keyFormulas: [
          {
            name: "Heterozygote cross",
            statement: "Tt × Tt → 1 TT : 2 Tt : 1 tt genotype; 3:1 phenotype",
          },
          {
            name: "Carrier parents",
            statement: "Aa × Aa → 1/4 AA, 1/2 Aa, 1/4 aa",
          },
          {
            name: "Test cross",
            statement:
              "Dominant phenotype × aa reveals genotype of dominant parent",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["", "A", "a"],
            [
              ["A", "AA", "Aa"],
              ["a", "Aa", "aa"],
            ],
            {
              title: "Punnett square for Aa × Aa",
              caption: "Only aa shows the recessive trait",
            },
          ),
          problem:
            "Two carriers (Aa) for albinism have a child. What is the probability the child is albino (aa)?",
          solution:
            "Punnett square Aa × Aa gives genotypes 1 AA : 2 Aa : 1 aa. Only aa shows albinism, so probability = $\\frac{1}{4}$.",
        },
      },
      questions: [
        {
          id: "mypb5-u1-inherit-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the cross Tt × Tt, what fraction of offspring are heterozygous?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{2}$" },
              { id: "b", text: "$\\frac{3}{4}$" },
              { id: "c", text: "$\\frac{1}{4}$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Monohybrid ratio",
                statement: "Tt × Tt → 1 TT : 2 Tt : 1 tt.",
              },
            ],
            steps: [
              {
                reasoning: "Two of the four Punnett outcomes are Tt.",
                working: "\\frac{2}{4} = \\frac{1}{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{1}{2}$",
            commonErrors: [
              "Confusing heterozygous (2/4) with dominant phenotype (3/4).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u1-inherit-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two heterozygous parents (Aa × Aa) where A is dominant have a child showing the recessive phenotype. What are the parents' genotypes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both must be AA" },
              { id: "b", text: "Both must be aa" },
              { id: "c", text: "Both must be Aa (carriers)" },
              { id: "d", text: "One AA and one aa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recessive expression",
                statement:
                  "Recessive phenotype requires aa genotype, which can only arise from Aa × Aa (or aa parents).",
              },
            ],
            steps: [
              {
                reasoning:
                  "A recessive child (aa) needs an a allele from each parent.",
                working: "aa\\text{ child}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both parents must carry a: Aa × Aa.",
                working: "Aa \\times Aa",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Both must be Aa (carriers)",
            commonErrors: [
              "Choosing AA parents — dominant homozygotes cannot produce an a gamete.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-inherit-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In guinea pigs, black fur (B) is dominant to brown fur (b). A black guinea pig of unknown genotype is crossed with a brown guinea pig (bb). All offspring are black. What is the genotype of the black parent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cannot be determined" },
              { id: "b", text: "Bb" },
              { id: "c", text: "BB" },
              { id: "d", text: "bb" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Test cross",
                statement:
                  "Crossing a dominant-phenotype individual with a recessive homozygote reveals the unknown genotype.",
              },
            ],
            steps: [
              {
                reasoning:
                  "bb parent can only give b gametes; brown offspring would appear if the black parent carried b.",
                working: "b\\text{ gametes only}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All offspring black means no b allele was contributed by the black parent.",
                working: "\\text{all black offspring}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore the black parent is homozygous dominant BB.",
                working: "BB",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "BB",
            commonErrors: [
              "Answering Bb — a heterozygote would give ~50% brown offspring.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-inherit-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Cystic fibrosis is caused by a recessive allele (f). Two healthy parents have a child with cystic fibrosis.",
          parts: [
            {
              label: "a",
              prompt: "Deduce the genotypes of both parents, giving a reason.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Construct a Punnett square for a cross between these two parents and give the expected genotypic ratio.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A genetic counsellor tests two parents who are both phenotypically normal. Describe how the counsellor would determine whether they are carriers without a DNA test.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the benefits and ethical concerns of offering population-wide genetic screening for cystic fibrosis carriers.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recessive inheritance",
                statement:
                  "Affected individuals are ff; unaffected carriers are Ff.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Child is ff, so must receive f from each parent; healthy parents must be heterozygous Ff.",
                working: "Ff \\times Ff",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both parents are carriers.",
                working: "\\text{carriers}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Punnett square Ff × Ff gives 1 FF : 2 Ff : 1 ff.",
                working: "1:2:1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Genotypic ratio stated correctly.",
                working: "\\text{1 FF : 2 Ff : 1 ff}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Examine family history/pedigree for affected relatives; without DNA test, carrier status can only be inferred or confirmed if they have an affected child.",
                working: "\\text{pedigree}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "State limitation: phenotype cannot reveal carrier status directly.",
                working: "\\text{phenotype hides carriers}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefit: informs family planning and early treatment; concern: privacy, discrimination by insurers/employers, psychological burden.",
                working: "\\text{benefit vs concern}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Balanced evaluation with at least one benefit and one ethical issue.",
                working: "\\text{evaluation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) both Ff carriers; (b) 1 FF : 2 Ff : 1 ff; (c) pedigree/family history, phenotype alone insufficient; (d) benefit = informed choices, concerns = privacy/discrimination",
            commonErrors: [
              "In (b), giving a 3:1 phenotypic ratio instead of the 1:2:1 genotypic ratio asked for.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-inherit-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many different alleles does a heterozygous individual have at one locus?",
          response: {
            type: "numeric",
            parts: [{ label: "Different alleles", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heterozygous",
                statement:
                  "A heterozygote has two different alleles, such as Aa.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heterozygous means two different alleles at the locus.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 alleles",
          },
        },
        {
          id: "mypb5-u1-inherit-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two heterozygous parents with genotype Aa are crossed. In 400 offspring, calculate the expected numbers with genotypes AA, Aa and aa.",
          figure: acctTable(
            ["", "A", "a"],
            [
              ["A", "AA", "Aa"],
              ["a", "Aa", "aa"],
            ],
            {
              title: "Punnett square for Aa × Aa",
              caption: "Expected ratio 1 AA : 2 Aa : 1 aa",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "AA", answer: 100 },
              { label: "Aa", answer: 200 },
              { label: "aa", answer: 100 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Monohybrid ratio",
                statement: "Aa × Aa gives genotype ratio 1 AA : 2 Aa : 1 aa.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The expected fractions are 1/4 AA, 1/2 Aa and 1/4 aa.",
                working: "1:2:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the fractions to 400 offspring.",
                working: "400/4=100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "AA = 100, Aa = 200 and aa = 100.",
                working: "100,200,100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "AA = 100, Aa = 200, aa = 100",
          },
        },
        {
          id: "mypb5-u1-inherit-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two parents are carriers for a recessive disorder.",
          parts: [
            {
              label: "a",
              prompt: "Draw or describe the Punnett square for Aa × Aa.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the probability that a child is affected and explain what a carrier is.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Carrier inheritance",
                statement:
                  "Aa × Aa gives 1/4 aa affected offspring; Aa individuals are unaffected carriers.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Each parent can produce A or a gametes, giving offspring genotypes AA, Aa, Aa and aa.",
                working: "AA,Aa,Aa,aa",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The genotype ratio is 1 AA : 2 Aa : 1 aa.",
                working: "1:2:1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Only aa expresses the recessive disorder, so probability = 1/4 = 0.25.",
                working: "P(aa)=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A carrier is heterozygous Aa: unaffected but able to pass on the recessive allele.",
                working: "Aa\\text{ carrier}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Punnett square gives 1:2:1; affected probability is 0.25; carriers are heterozygous Aa.",
          },
        },
        {
          id: "mypb5-u1-inherit-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For a cross Aa × Aa where a is recessive, calculate the probability that a child is affected and the probability that a child is unaffected.",
          response: {
            type: "numeric",
            parts: [
              { label: "Affected probability", answer: 0.25 },
              { label: "Unaffected probability", answer: 0.75 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement:
                  "Probability = favourable outcomes / total outcomes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only one of four Punnett outcomes, aa, is affected.",
                working: "1/4=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "AA and Aa are unaffected, giving $1-0.25=0.75$.",
                working: "3/4=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Affected = 0.25; unaffected = 0.75",
          },
        },
        {
          id: "mypb5-u1-inherit-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "For Tt × Tt, how many of the four Punnett outcomes show the dominant phenotype?",
          response: {
            type: "numeric",
            parts: [{ label: "Dominant outcomes", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Phenotypic ratio",
                statement:
                  "Tt × Tt gives three dominant phenotypes and one recessive phenotype.",
              },
            ],
            steps: [
              {
                reasoning:
                  "TT and the two Tt outcomes are dominant, giving three of four.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 dominant outcomes",
          },
        },
        {
          id: "mypb5-u1-inherit-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A dominant-phenotype parent of unknown genotype (Tt or TT) is crossed with a tt parent. Among 200 offspring, calculate how many are expected to show the recessive phenotype if the parent is Tt.",
          response: {
            type: "numeric",
            parts: [
              { label: "Expected Tt offspring", answer: 100 },
              { label: "Expected tt offspring", answer: 100 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Test cross",
                statement:
                  "Crossing a dominant phenotype with a recessive homozygote reveals the unknown genotype.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tt × tt gives gametes T,t and t,t, so half the offspring are Tt and half tt.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Half of 200 is 100 for each genotype.",
                working: "200/2=100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 Tt and 100 tt offspring",
          },
        },
        {
          id: "mypb5-u1-inherit-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student learns the terms genotype, phenotype and carrier.",
          parts: [
            { label: "a", prompt: "Define genotype and phenotype.", marks: 2 },
            {
              label: "b",
              prompt: "Explain why a carrier may appear unaffected.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Genotype and phenotype",
                statement:
                  "Genotype is the allele combination; phenotype is the observed characteristic.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Genotype describes the alleles present, e.g. Aa.",
                working: "allele\\text{ combination}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Phenotype describes the observable trait, e.g. dominant or recessive appearance.",
                working: "observed\\text{ trait}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A carrier has genotype Aa with one recessive allele.",
                working: "Aa",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The dominant allele masks the recessive allele, so the carrier looks unaffected.",
                working: "dominant\\text{ masks}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Genotype = alleles; phenotype = appearance; carriers are Aa and appear unaffected because A is dominant.",
          },
        },
        {
          id: "mypb5-u1-inherit-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is a test cross used to determine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The rate of mutation" },
              { id: "b", text: "The number of chromosomes in a cell" },
              { id: "c", text: "The phenotype of a gamete" },
              {
                id: "d",
                text: "The genotype of an individual showing a dominant trait",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Test cross",
                statement:
                  "A dominant phenotype is crossed with a recessive homozygote to reveal the dominant parent's genotype.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If all offspring are dominant the parent is homozygous; if half are recessive it is heterozygous.",
                working: "T_\\times tt",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The genotype of an individual showing a dominant trait",
          },
        },
        {
          id: "mypb5-u1-inherit-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "For an Aa × Aa cross, calculate the fraction of offspring that are heterozygous and the fraction that are homozygous for either allele.",
          response: {
            type: "numeric",
            parts: [
              { label: "Heterozygous fraction", answer: 0.5 },
              { label: "Homozygous fraction", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Genotype fractions",
                statement: "Aa × Aa gives 1/4 AA, 1/2 Aa and 1/4 aa.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two of four outcomes are Aa, so heterozygotes = 2/4 = 0.5.",
                working: "2/4=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "AA and aa together are also 2/4 = 0.5.",
                working: "1/4+1/4=0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Heterozygous = 0.5; homozygous = 0.5",
          },
        },
        {
          id: "mypb5-u1-inherit-q14",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For the cross Tt × Tt, calculate the number of different gametes a Tt parent can produce and the number of possible offspring genotypes.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gametes from Tt", answer: 2 },
              { label: "Offspring genotypes", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gametes and genotypes",
                statement:
                  "A heterozygote produces two gamete types; Tt × Tt gives TT, Tt and tt.",
              },
            ],
            steps: [
              {
                reasoning: "Tt can produce T or t gametes.",
                working: "T,t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Possible zygotes are TT, Tt and tt.",
                working: "TT,Tt,tt",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 gametes and 3 offspring genotypes",
          },
        },
        {
          id: "mypb5-u1-inherit-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about a dominant allele is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It never affects the phenotype" },
              { id: "b", text: "It can only be inherited from the mother" },
              { id: "c", text: "It is always more common in a population" },
              {
                id: "d",
                text: "It masks the effect of a recessive allele in a heterozygote",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dominant allele",
                statement:
                  "A dominant allele determines the phenotype when present with a recessive allele.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dominance is about expression, not frequency or parental origin.",
                working: "dominant\\text{ masks}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** It masks the effect of a recessive allele in a heterozygote",
          },
        },
        {
          id: "mypb5-u1-inherit-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Two carrier parents have four children. What is the probability that all four are unaffected?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9/16$" },
              { id: "b", text: "$81/256$" },
              { id: "c", text: "$1/4$" },
              { id: "d", text: "$3/4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent probability",
                statement:
                  "Each child has an independent 3/4 chance of being unaffected.",
              },
            ],
            steps: [
              {
                reasoning: "For four independent children, $(3/4)^4=81/256$.",
                working: "(3/4)^4=81/256",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $81/256$",
          },
        },
        {
          id: "mypb5-u1-inherit-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a Punnett square for a monohybrid cross between two heterozygotes. In 800 offspring, calculate the expected number showing the dominant phenotype and the expected number that are heterozygous.",
          figure: acctTable(
            ["", "D", "d"],
            [
              ["D", "DD", "Dd"],
              ["d", "Dd", "dd"],
            ],
            {
              title: "Punnett square for Dd × Dd",
              caption: "D is dominant to d",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Dominant phenotype", answer: 600 },
              { label: "Heterozygous", answer: 400 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monohybrid cross",
                statement:
                  "Dd × Dd gives genotypes 1 DD : 2 Dd : 1 dd; the dominant phenotype appears in 3/4 of offspring.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The Punnett square gives 1 DD : 2 Dd : 1 dd, so dominant phenotype = DD + Dd = 3/4.",
                working: "\\frac{3}{4}\\times800=600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Three-quarters of 800 offspring show the dominant phenotype.",
                working: "600",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Heterozygotes Dd make up 2/4 = 1/2 of offspring: $\\frac{1}{2}\\times800=400$.",
                working: "\\frac{2}{4}\\times800=400",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "600 dominant phenotype; 400 heterozygous",
          },
        },
      ],
    },
  ],
};
