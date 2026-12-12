import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  dnaFigure,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "bio11-u2-lesson-2-1",
  code: "2-1",
  title: "DNA and Genes",
  goal: "I CAN explain DNA structure, genes and protein synthesis.",
  standards: ["HS-LS1-1", "HS-LS3-1"],
  vocabulary: [
    { term: "DNA", definition: "Genetic material: double helix." },
    { term: "Gene", definition: "DNA segment coding for trait." },
    { term: "Allele", definition: "Gene variant." },
    { term: "Chromosome", definition: "DNA + protein package." },
    { term: "Mutation", definition: "DNA sequence change." },
  ],
  concepts: [
    {
      id: "bio11-u2-dna-genes",
      title: "DNA and genes",
      skill: "Explain DNA structure and gene function.",
      lesson: {
        sections: [
          {
            heading: "DNA structure",
            figure: dnaFigure({
              caption:
                "DNA double helix: two strands held together by A–T and G–C base pairs; a gene is a segment of this sequence.",
            }),
            body: "DNA is a double helix of nucleotides (A-T, G-C base pairs). Genes are DNA segments coding for proteins. Chromosomes package DNA; humans have 23 pairs. Mutations are changes in DNA sequence — some harmful, some neutral, rarely beneficial.",
          },
          {
            heading: "Protein synthesis",
            figure: processFigure(
              [
                {
                  title: "DNA",
                  subtitle: "Gene in the nucleus",
                  icon: "dna",
                },
                {
                  title: "Transcription",
                  subtitle: "DNA → mRNA in nucleus",
                  icon: "book-open",
                },
                {
                  title: "mRNA",
                  subtitle: "Codons carry the code",
                  icon: "network",
                },
                {
                  title: "Translation",
                  subtitle: "Ribosome builds protein",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "The nucleotide sequence of a gene determines the amino-acid sequence of the protein it codes for.",
              },
            ),
            body: "DNA → RNA (transcription in nucleus) → protein (translation at ribosome). The sequence of nucleotide bases determines the amino acid sequence of the protein.",
          },
        ],
        keyFormulas: [
          { name: "Base pairs", statement: "A-T, G-C." },
          { name: "Gene", statement: "Protein-coding DNA." },
          { name: "Mutation", statement: "Sequence change." },
        ],
        workedExample: {
          problem: "What does a gene actually code for?",
          figure: acctTable(
            ["mRNA codon", "Amino acid"],
            [
              ["UUU", "Phenylalanine"],
              ["AUG", "Methionine (start)"],
              ["UAA", "Stop"],
              ["GCU", "Alanine"],
            ],
            {
              caption:
                "Each three-base codon on mRNA specifies one amino acid during translation.",
            },
          ),
          solution:
            "A protein — the gene's nucleotide sequence determines the protein's amino acid sequence.",
        },
      },
      questions: [
        {
          id: "bio11-u2-dna-genes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "DNA's shape is a ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "single strand",
              },
              {
                id: "b",
                text: "double helix",
              },
              {
                id: "c",
                text: "triangle",
              },
              {
                id: "d",
                text: "flat sheet",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA",
                statement: "Double helix structure.",
              },
            ],
            steps: [
              {
                reasoning: "DNA forms a double helix with base-paired strands.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** double helix",
            commonErrors: ["Thinking it's single-stranded."],
          },
        },
        {
          id: "bio11-u2-dna-genes-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gene codes for ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a chromosome",
              },
              {
                id: "b",
                text: "a protein",
              },
              {
                id: "c",
                text: "a cell",
              },
              {
                id: "d",
                text: "an organ",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gene",
                statement: "Codes for protein via RNA.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Genes code for proteins — the DNA sequence determines amino acids.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** a protein",
            commonErrors: ["Thinking genes code for traits directly."],
          },
        },
        {
          id: "bio11-u2-dna-genes-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Humans have 23 pairs of chromosomes. How many total chromosomes?",
          figure: acctTable(
            ["Cell type", "Chromosome number", "Example"],
            [
              ["Gamete (sperm/egg)", "$n = 23$", "haploid"],
              ["Somatic cell", "$2n = 46$", "body cells"],
              ["After fertilisation", "$2n = 46$", "zygote → embryo"],
            ],
            {
              caption:
                "Humans are diploid: 23 pairs of homologous chromosomes in every body cell.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Chromosomes",
                answer: 46,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chromosomes",
                statement: "$23 \\times 2 = 46$.",
              },
            ],
            steps: [
              {
                reasoning: "$23 \\times 2 = 46$ chromosomes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$46$",
            commonErrors: ["Answering 23 instead of 46."],
          },
        },
        {
          id: "bio11-u2-dna-genes-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain the flow of genetic information from DNA to protein.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Protein synthesis",
                statement: "DNA → RNA → protein.",
              },
              {
                kind: "technique",
                name: "Sequence",
                statement: "Transcription then translation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In the nucleus, DNA is transcribed into mRNA (transcription). The mRNA travels to a ribosome where codons are translated into amino acids, building a protein.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both steps named and located correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**DNA →(transcription)→ RNA →(translation)→ protein.**",
            commonErrors: ["Reversing transcription and translation."],
          },
        },
        {
          id: "bio11-u2-dna-genes-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows one strand of a short DNA segment. The letters on the upper circles give the sequence $5'$ to $3'$ from left to right: A, G, T, C, A. The lower circles mark the positions of the complementary bases.\n\n(a) State the base-pairing rule.\n(b) Write the sequence of the complementary strand from $3'$ to $5'$.\n(c) State how many hydrogen bonds hold this five-base-pair segment together.",
          figure: labeledFigure(
            { width: 640, height: 260 },
            [
              {
                t: "line",
                x1: 50,
                y1: 80,
                x2: 590,
                y2: 80,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 50,
                y1: 180,
                x2: 590,
                y2: 180,
                stroke: "#334155",
                strokeWidth: 4,
              },
              ...[120, 210, 300, 390, 480].flatMap((x) => [
                {
                  t: "line" as const,
                  x1: x,
                  y1: 100,
                  x2: x,
                  y2: 160,
                  stroke: "#94a3b8",
                  strokeWidth: 3,
                },
                {
                  t: "circle" as const,
                  cx: x,
                  cy: 80,
                  r: 18,
                  fill: "url(#g-blue)",
                  stroke: "#1d4ed8",
                  strokeWidth: 2,
                },
                {
                  t: "circle" as const,
                  cx: x,
                  cy: 180,
                  r: 18,
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ]),
            ],
            [
              { text: "A", at: [120, 80], anchor: "middle" },
              { text: "G", at: [210, 80], anchor: "middle" },
              { text: "T", at: [300, 80], anchor: "middle" },
              { text: "C", at: [390, 80], anchor: "middle" },
              { text: "A", at: [480, 80], anchor: "middle" },
              { text: "5′", at: [55, 80], anchor: "middle" },
              { text: "3′", at: [585, 80], anchor: "middle" },
              { text: "3′", at: [55, 180], anchor: "middle" },
              { text: "5′", at: [585, 180], anchor: "middle" },
              {
                text: "Upper strand 5′→3′: A–G–T–C–A",
                at: [320, 235],
                anchor: "middle",
              },
            ],
            {
              caption:
                "DNA base pairing: A pairs with T, G pairs with C; strands run antiparallel.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing",
                statement: "Adenine pairs with thymine; guanine pairs with cytosine.",
              },
              {
                kind: "principle",
                name: "Antiparallel strands",
                statement:
                  "The two DNA strands run in opposite directions, $5'$ to $3'$ and $3'$ to $5'$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A pairs with T and G pairs with C (two hydrogen bonds for A–T, three for G–C).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Reading the complement of A–G–T–C–A gives T–C–A–G–T, written $3'$ to $5'$ on the lower strand.",
                working: "A\\to T,\\ G\\to C,\\ T\\to A,\\ C\\to G,\\ A\\to T",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "A–T contributes 2 bonds and G–C contributes 3: $2 + 3 + 2 + 3 + 2 = 12$ hydrogen bonds.",
                working: "2+3+2+3+2=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) A–T and G–C (b) $3'$-TCAGT-$5'$ (c) $12$ hydrogen bonds",
            commonErrors: [
              "Writing the complementary strand $5'$ to $3'$ instead of $3'$ to $5'$.",
              "Pairing A with G or C with T.",
              "Counting one hydrogen bond per base pair instead of two for A–T and three for G–C.",
            ],
            examinerNote:
              "B1 for pairing rule. B1 for correct complementary sequence. A1 for 12 hydrogen bonds.",
          },
        },
      ],
    },
  ],
};
