import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  dnaFigure,
  ibBioSlDnaReplicationFigure,
  processFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "biosl-u2-lesson-2-1",
  code: "2-1",
  title: "Nucleic Acids and DNA Replication",
  goal: "I CAN describe the structure of DNA and RNA, explain base pairing, and outline the semi-conservative mechanism of DNA replication.",
  standards: ["Paper 1", "Paper 2", "Topic B.1", "Topic B.2"],
  vocabulary: [
    {
      term: "Nucleotide",
      definition:
        "The monomer of nucleic acids, consisting of a pentose sugar, a phosphate group and a nitrogenous base.",
    },
    {
      term: "Deoxyribonucleic acid (DNA)",
      definition:
        "The double-stranded nucleic acid that stores genetic information, with bases adenine, thymine, guanine and cytosine.",
    },
    {
      term: "Ribonucleic acid (RNA)",
      definition:
        "A single-stranded nucleic acid with ribose sugar and bases adenine, uracil, guanine and cytosine; involved in protein synthesis.",
    },
    {
      term: "Base pairing",
      definition:
        "The specific hydrogen bonding between bases: adenine pairs with thymine (DNA) or uracil (RNA), guanine pairs with cytosine.",
    },
    {
      term: "Semi-conservative replication",
      definition:
        "The mode of DNA replication in which each new DNA molecule contains one original strand and one newly synthesised strand.",
    },
    {
      term: "DNA polymerase",
      definition:
        "The enzyme that adds complementary nucleotides to the growing DNA strand during replication.",
    },
  ],
  concepts: [
    {
      id: "biosl-u2-nucleic-acid",
      title: "DNA and RNA structure",
      skill:
        "Describe the structure of DNA and RNA and explain complementary base pairing.",
      lesson: {
        sections: [
          {
            heading: "DNA structure",
            figure: dnaFigure(
              "DNA double helix — complementary base pairs A–T and G–C",
            ),
            body: "DNA is a **double helix**: two polynucleotide strands held together by hydrogen bonds between complementary bases. Each nucleotide has a **deoxyribose** sugar, a phosphate group and a base. The bases pair specifically: **adenine (A) with thymine (T)** and **guanine (G) with cytosine (C)**. Because A always pairs with T and G with C, the amount of A equals T and G equals C in any DNA molecule.",
          },
          {
            heading: "RNA and its roles",
            figure: compareTables(
              {
                title: "DNA",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Strands", "Double-stranded helix"],
                  ["Sugar", "Deoxyribose"],
                  ["Bases", "A, T, G, C"],
                  ["Location", "Nucleus (and mitochondria/chloroplasts)"],
                  ["Role", "Stores genetic information"],
                ],
              },
              {
                title: "RNA",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Strands", "Usually single-stranded"],
                  ["Sugar", "Ribose"],
                  ["Bases", "A, U, G, C"],
                  ["Location", "Nucleus and cytoplasm"],
                  ["Role", "mRNA code, tRNA transport, rRNA ribosome"],
                ],
              },
              { caption: "DNA versus RNA" },
            ),
            body: "RNA differs from DNA: it is usually **single-stranded**, contains **ribose** sugar instead of deoxyribose, and uses **uracil (U)** instead of thymine. Three main types exist: **mRNA** carries the genetic code from the nucleus to ribosomes; **tRNA** carries amino acids to the ribosome; **rRNA** is a structural component of ribosomes.",
          },
          {
            heading: "Why base pairing matters",
            figure: acctTable(
              ["DNA pair", "RNA pair (transcription)"],
              [
                ["A — T", "A — U"],
                ["G — C", "G — C"],
                ["T — A", "U — A"],
                ["C — G", "C — G"],
              ],
              { caption: "Complementary base pairing in DNA and RNA" },
            ),
            body: "Complementary base pairing ensures accurate copying during replication and transcription. It also means the sequence of one strand determines the other — the basis of semi-conservative replication and of protein synthesis. Mutations in the base sequence can alter the protein produced.",
          },
        ],
        keyFormulas: [
          {
            name: "Base pairing (DNA)",
            statement: "A pairs with T; G pairs with C",
          },
          {
            name: "Base pairing (RNA)",
            statement: "A pairs with U; G pairs with C",
          },
          { name: "Base rule", statement: "%A = %T and %G = %C in DNA" },
        ],
        workedExample: {
          problem:
            "A DNA sample contains 20% adenine. What percentage of the bases is guanine?",
          figure: acctTable(
            ["Base", "Percentage"],
            [
              ["Adenine (A)", "$20\\%$"],
              ["Thymine (T) $=A$", "$20\\%$"],
              ["Guanine $=$ Cytosine", "$\\frac{100-40}{2}=30\\%$ each"],
            ],
            { caption: "Base composition of the DNA sample" },
          ),
          solution:
            "If A = 20%, then T = 20%, so A + T = 40%. The remaining 60% is G + C, and since G = C, guanine = 30%.",
        },
      },
      questions: [
        {
          id: "biosl-u2-nucleic-acid-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a DNA molecule, which base is complementary to adenine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cytosine" },
              { id: "b", text: "Thymine" },
              { id: "c", text: "Guanine" },
              { id: "d", text: "Uracil" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing",
                statement:
                  "In DNA, adenine pairs with thymine and guanine pairs with cytosine; uracil replaces thymine in RNA.",
              },
            ],
            steps: [
              {
                reasoning: "Adenine pairs with thymine in DNA.",
                working: "\\text{A-T}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Uracil is only found in RNA, not DNA.",
                working: "\\text{no U in DNA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Thymine",
            commonErrors: ["Choosing uracil — uracil is in RNA, not DNA."],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which sugar is found in RNA but not in DNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Deoxyribose" },
              { id: "b", text: "Glucose" },
              { id: "c", text: "Ribose" },
              { id: "d", text: "Fructose" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nucleotide sugar",
                statement:
                  "DNA contains deoxyribose; RNA contains ribose (one extra oxygen atom).",
              },
            ],
            steps: [
              {
                reasoning: "RNA uses ribose sugar.",
                working: "\\text{ribose}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "DNA uses deoxyribose, which lacks one oxygen.",
                working: "\\text{deoxyribose in DNA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ribose",
            commonErrors: [
              "Reversing the sugars — deoxyribose is in DNA, ribose in RNA.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A DNA molecule contains 30% guanine. What percentage of the bases is adenine, and what principle allows you to calculate it?",
          figure: acctTable(
            ["Base", "Percentage"],
            [
              ["Guanine (G)", "$30\\%$"],
              ["Cytosine (C) $=G$", "$30\\%$"],
              ["Adenine $=$ Thymine", "$\\frac{100-60}{2}=20\\%$ each"],
            ],
            { caption: "Base composition of the DNA molecule" },
          ),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "20% — because the four bases are always equal",
              },
              {
                id: "b",
                text: "20% — because %G = %C so %C = 30%, leaving %A + %T = 40%, and %A = %T",
              },
              { id: "c", text: "40% — because adenine always equals cytosine" },
              { id: "d", text: "30% — because %G equals %A" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in any DNA molecule because of complementary base pairing.",
              },
            ],
            steps: [
              {
                reasoning: "If G = 30%, then C = 30%, so A + T = 40%.",
                working: "\\%C=30\\%, \\%A+\\%T=40\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Since A = T, adenine = 20%.",
                working: "\\%A=20\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The reasoning depends on complementary base pairing.",
                working: "\\text{complementary pairing}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "**(b)** 20% — %C = 30%, leaving %A + %T = 40%, so %A = %T = 20%",
            commonErrors: [
              "Assuming all four bases are equal — base pairing gives pairs, not equal amounts.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student isolates a nucleic acid from a cell and analyses its composition.",
          parts: [
            {
              label: "a",
              prompt: "State two structural differences between DNA and RNA.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A DNA sample contains 22% adenine. Calculate the percentage of cytosine.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how complementary base pairing allows DNA to be copied accurately.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Describe the role of the three main types of RNA in protein synthesis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nucleic acids",
                statement:
                  "DNA is double-stranded with deoxyribose and thymine; RNA is single-stranded with ribose and uracil.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "DNA is double-stranded; RNA is single-stranded.",
                working: "\\text{double vs single}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "DNA has deoxyribose and thymine; RNA has ribose and uracil.",
                working: "\\text{sugar and base}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "If A = 22%, then T = 22%, so A + T = 44%.",
                working: "\\%A+\\%T=44\\%",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Remaining 56% is G + C, so C = 28%.",
                working: "\\%C=28\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each base has only one complementary partner, so the new strand is determined by the template.",
                working: "\\text{specific pairing}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This ensures the new strand has the correct sequence.",
                working: "\\text{accurate copy}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "mRNA carries the code; tRNA carries amino acids; rRNA is part of ribosomes.",
                working: "\\text{mRNA, tRNA, rRNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Describe the role of each correctly.",
                working: "\\text{code, amino acids, ribosome}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) double vs single strand; deoxyribose/thymine vs ribose/uracil (b) 28% (c) specific base pairing gives accurate copies (d) mRNA code, tRNA amino acids, rRNA ribosome structure",
            commonErrors: [
              "In (b), giving %C = 28% incorrectly as 56% or 44%.",
              "In (d), saying tRNA carries the genetic code — that is mRNA.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A DNA strand has the base sequence 5'-TACGGA-3'. What is the base sequence of the complementary strand, written in the 3' to 5' direction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5'-ATGCCT-3'" },
              { id: "b", text: "3'-ATGCCT-5'" },
              { id: "c", text: "3'-TACGGA-5'" },
              { id: "d", text: "3'-AUGCCU-5'" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complementary base pairing",
                statement:
                  "A pairs with T and G pairs with C; the complementary strand runs antiparallel to the template.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each base is replaced by its complement: T→A, A→T, C→G, G→C, giving ATGCCT.",
                working: "\\text{ATGCCT}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The complementary strand is antiparallel, so it is written 3' to 5' as 3'-ATGCCT-5'.",
                working: "3'\\to 5'",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 3'-ATGCCT-5'",
            commonErrors: [
              "Writing the complement 5' to 3' or copying the template sequence unchanged.",
              "Using uracil — DNA contains thymine, not uracil.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A DNA molecule contains 18% adenine. What percentage of its bases is cytosine?",
          figure: acctTable(
            ["Base", "Percentage"],
            [
              ["Adenine (A)", "$18\\%$"],
              ["Thymine (T) $=A$", "$18\\%$"],
              ["Guanine $=$ Cytosine", "$\\frac{100-36}{2}=32\\%$ each"],
            ],
            { caption: "Base composition of the DNA molecule" },
          ),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "64%" },
              { id: "b", text: "18%" },
              { id: "c", text: "32%" },
              { id: "d", text: "36%" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in any DNA molecule because of complementary base pairing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If A = 18%, then T = 18%, so A + T = 36% and G + C = 64%.",
                working: "\\%G+\\%C=64\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Since G = C, cytosine = 32%.",
                working: "\\%C=32\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 32%",
            commonErrors: [
              "Giving 36% or 64% — those are the combined pair totals, not cytosine alone.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q7",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Which statement about complementary base pairing in DNA is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Adenine pairs with guanine through two hydrogen bonds",
              },
              {
                id: "b",
                text: "Any purine can pair with any pyrimidine regardless of the base",
              },
              {
                id: "c",
                text: "An A-T pair is joined by three hydrogen bonds and a G-C pair by two",
              },
              {
                id: "d",
                text: "A G-C pair is joined by three hydrogen bonds and an A-T pair by two",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing",
                statement:
                  "A pairs only with T and G pairs only with C; G-C pairs share three hydrogen bonds, A-T pairs share two.",
              },
            ],
            steps: [
              {
                reasoning: "Base pairing is specific: A-T and G-C only.",
                working: "\\text{A-T, G-C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "G-C pairs have three hydrogen bonds; A-T pairs have two.",
                working: "\\text{3 vs 2 H-bonds}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only option (c) states both correctly.",
                working: "\\text{option c}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** G-C has three hydrogen bonds, A-T has two",
            commonErrors: [
              "Reversing the hydrogen bond counts — G-C is stronger because it has three.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which base pairs with uracil when RNA is transcribed from a DNA template?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cytosine" },
              { id: "b", text: "Thymine" },
              { id: "c", text: "Adenine" },
              { id: "d", text: "Guanine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing in RNA",
                statement:
                  "In RNA, adenine pairs with uracil and guanine pairs with cytosine; uracil replaces thymine.",
              },
            ],
            steps: [
              {
                reasoning: "Uracil is complementary to adenine.",
                working: "\\text{A-U}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Thymine is not present in RNA, so it cannot pair with uracil there.",
                working: "\\text{no T in RNA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Adenine",
            commonErrors: [
              "Answering thymine — thymine pairs with adenine in DNA, but is absent from RNA.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement is true of both DNA and RNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both contain ribose sugar" },
              { id: "b", text: "Both contain the base thymine" },
              {
                id: "c",
                text: "Both are polynucleotides built from nucleotide monomers",
              },
              { id: "d", text: "Both are usually double-stranded" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nucleic acids",
                statement:
                  "DNA and RNA are both polynucleotides made of nucleotides; they differ in strand number, sugar and one base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Thymine, double-strandedness and ribose distinguish the two molecules.",
                working: "\\text{differences}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Both are polymers of nucleotides (sugar + phosphate + base).",
                working: "\\text{polynucleotide}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Both are polynucleotides built from nucleotide monomers",
            commonErrors: [
              "Choosing ribose — only RNA has ribose; DNA has deoxyribose.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A DNA molecule is analysed and found to contain 40% cytosine. What percentage of its bases is adenine?",
          figure: acctTable(
            ["Base", "Percentage"],
            [
              ["Cytosine (C)", "$40\\%$"],
              ["Guanine (G) $=C$", "$40\\%$"],
              ["Adenine $=$ Thymine", "$\\frac{100-80}{2}=10\\%$ each"],
            ],
            { caption: "Base composition of the DNA molecule" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Adenine (%)", answer: 10, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in any DNA molecule because of complementary base pairing.",
              },
            ],
            steps: [
              {
                reasoning: "If C = 40%, then G = 40%, so A + T = 20%.",
                working: "\\%A+\\%T=20\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Since A = T, adenine = 10%.",
                working: "\\%A=10\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10%",
            commonErrors: [
              "Answering 20% — that is the combined A + T, not adenine alone.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "In a DNA molecule, thymine makes up 30% of the bases. Calculate the percentage of guanine and the percentage of adenine.",
          figure: acctTable(
            ["Base", "Percentage"],
            [
              ["Thymine (T)", "$30\\%$"],
              ["Adenine (A) $=T$", "$30\\%$"],
              ["Guanine $=$ Cytosine", "$\\frac{100-60}{2}=20\\%$ each"],
            ],
            { caption: "Base composition of the DNA molecule" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Guanine (%)", answer: 20, unit: "%" },
              { label: "Adenine (%)", answer: 30, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in any DNA molecule because of complementary base pairing.",
              },
            ],
            steps: [
              {
                reasoning: "Thymine = 30% means adenine = 30%, so G + C = 40%.",
                working: "\\%G+\\%C=40\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "G = C, so guanine = 20%.",
                working: "\\%G=20\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Adenine equals thymine at 30%.",
                working: "\\%A=30\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Guanine = 20%, adenine = 30%",
            commonErrors: [
              "Forgetting that %A equals %T — adenine is 30%, not 20%.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A DNA molecule contains 4.8 million base pairs. Calculate the total number of nucleotide molecules in the molecule and the number of guanine nucleotides if guanine makes up 28% of the bases.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Base pairs", "$4.8$ million"],
              ["Nucleotide molecules", "$2\\times4.8=9.6$ million"],
              ["Guanine $=28\\%$ of bases", "to calculate"],
            ],
            { caption: "DNA molecule size and base composition" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total nucleotides", answer: 9600000 },
              { label: "Guanine nucleotides", answer: 2688000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA structure",
                statement:
                  "Each base pair contains two nucleotides (one per strand); guanine pairs with cytosine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each base pair contributes two nucleotides, one on each strand.",
                working: "2 \\times 4.8 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total nucleotides = 9.6 million.",
                working: "9.6 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Guanine nucleotides = 28% of 9.6 million.",
                working: "0.28 \\times 9.6 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Guanine nucleotides = 2.688 million.",
                working: "2.688 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9 600 000 nucleotides; 2 688 000 guanine nucleotides",
            commonErrors: [
              "Counting one nucleotide per base pair instead of two.",
              "Applying 28% to base pairs rather than to total nucleotides — both give the same count only if applied correctly.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A single-stranded polynucleotide contains 400 nucleotides joined by phosphodiester bonds. How many phosphodiester bonds are present in the strand?",
          response: {
            type: "numeric",
            parts: [{ label: "Phosphodiester bonds", answer: 399 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Polynucleotide backbone",
                statement:
                  "In a chain of n nucleotides there are n - 1 phosphodiester bonds linking adjacent nucleotides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each bond joins two adjacent nucleotides, so the number of bonds is one less than the number of nucleotides.",
                working: "n-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "400 - 1 = 399 bonds.",
                working: "399",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "399",
            commonErrors: [
              "Answering 400 — the ends of the chain are not joined.",
            ],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An RNA molecule contains 600 nucleotides. It is found to contain 22% adenine, 28% uracil and 30% guanine. How many cytosine nucleotides and how many purine nucleotides does it contain?",
          figure: acctTable(
            ["Base", "Percentage", "Number of nucleotides"],
            [
              ["Adenine", "$22\\%$", "$132$"],
              ["Uracil", "$28\\%$", "$168$"],
              ["Guanine", "$30\\%$", "$180$"],
              ["Cytosine", "$20\\%$", "$120$"],
            ],
            { caption: "Base composition of the RNA molecule" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Cytosine nucleotides", answer: 120 },
              { label: "Purine nucleotides (A + G)", answer: 312 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "RNA bases",
                statement:
                  "RNA contains adenine, uracil, guanine and cytosine; purines are adenine and guanine.",
              },
            ],
            steps: [
              {
                reasoning: "Cytosine percentage = 100 - (22 + 28 + 30) = 20%.",
                working: "100-80=20\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cytosine nucleotides = 20% of 600 = 120.",
                working: "0.20 \\times 600",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Purines are A + G = 22% + 30% = 52%.",
                working: "22+30=52\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Purine nucleotides = 52% of 600 = 312.",
                working: "0.52 \\times 600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 cytosine nucleotides; 312 purine nucleotides",
            commonErrors: ["Counting uracil as a purine — it is a pyrimidine."],
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student isolates DNA and RNA from the same cell and compares their properties and roles.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why the percentages of adenine and uracil do not have to be equal in an RNA molecule.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why the percentages of adenine and thymine must be equal in a DNA molecule.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A DNA sample contains 28% thymine. Calculate the percentage of each of the other three bases.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the role of each of the three main types of RNA in protein synthesis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in double-stranded DNA because of complementary base pairing; single-stranded RNA has no such constraint.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "RNA is usually single-stranded, so there is no complementary strand forcing base ratios.",
                working: "\\text{single-stranded}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Base pairing rules therefore do not require %A to equal %U.",
                working: "\\%A \\neq \\%U \\text{ allowed}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "DNA is double-stranded and every adenine pairs with a thymine.",
                working: "\\text{A-T pairs}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each pair contributes one A and one T, so the totals must be equal.",
                working: "\\%A=\\%T",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Adenine equals thymine, so %A = 28%; then %G + %C = 44%.",
                working: "\\%A=28\\%, \\%G+\\%C=44\\%",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "G = C, so guanine = cytosine = 22%.",
                working: "\\%G=\\%C=22\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "mRNA carries the genetic code, tRNA carries amino acids, rRNA forms part of ribosomes.",
                working: "\\text{mRNA, tRNA, rRNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Each role described correctly earns the second mark.",
                working: "\\text{code, amino acids, ribosome}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) RNA is single-stranded so base ratios are unconstrained (b) double-stranded DNA forces %A = %T (c) A = 28%, G = C = 22% (d) mRNA code, tRNA amino acids, rRNA ribosome structure",
            commonErrors: [
              "In (c), forgetting that %A also equals 28%.",
              "In (d), saying tRNA carries the genetic code — that is mRNA.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-nucleic-acid-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A gene contains a short DNA sequence. During cell division the DNA must be copied, and occasionally errors (mutations) occur.",
          parts: [
            {
              label: "a",
              prompt: "State two structural differences between DNA and RNA.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how complementary base pairing allows DNA to be copied accurately.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Suggest one possible effect of a mutation on the protein produced by the gene.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nucleic acids",
                statement:
                  "DNA is double-stranded with deoxyribose and thymine; RNA is single-stranded with ribose and uracil.",
              },
              {
                kind: "principle",
                name: "Base pairing",
                statement:
                  "Each base has one specific partner, so a template strand determines the sequence of the new strand.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "DNA is double-stranded; RNA is single-stranded.",
                working: "\\text{double vs single}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "DNA has deoxyribose and thymine; RNA has ribose and uracil.",
                working: "\\text{sugar and base}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each base pairs with only one complementary base, so the template determines the new sequence.",
                working: "\\text{specific pairing}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This gives an accurate copy unless an error occurs.",
                working: "\\text{accurate copy}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A mutation may change a codon, altering or removing an amino acid in the protein.",
                working: "\\text{changed protein}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The effect may be beneficial, neutral (silent) or harmful depending on the change.",
                working: "\\text{beneficial/neutral/harmful}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) double vs single strand; deoxyribose/thymine vs ribose/uracil (b) specific base pairing gives accurate copies (c) e.g. altered amino acid sequence — effect may be beneficial, neutral or harmful",
            commonErrors: [
              "In (c), saying the mutation always destroys the protein — silent mutations have no effect.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c).",
          },
        },
      ],
    },
    {
      id: "biosl-u2-replication",
      title: "DNA replication",
      skill:
        "Describe the semi-conservative mechanism of DNA replication, including the role of key enzymes.",
      lesson: {
        sections: [
          {
            heading: "Semi-conservative replication",
            figure: acctTable(
              ["Generation", "DNA molecules", "Composition"],
              [
                ["Generation 0 ($^{15}$N medium)", "$1$", "Heavy–heavy"],
                ["Generation 1 (after transfer to $^{14}$N)", "$2$", "All hybrid heavy–light"],
                ["Generation 2", "$4$", "$1$ heavy–heavy, $2$ hybrid, $1$ light–light"],
              ],
              { caption: "Meselson–Stahl experiment — generations after transfer to $^{14}$N" },
            ),
            body: "Before a cell divides, its DNA must be copied. Replication is **semi-conservative**: each parental DNA molecule unwinds and each strand acts as a template for a new complementary strand. The result is two DNA molecules, each containing one original ('old') strand and one newly synthesised ('new') strand. This was demonstrated by Meselson and Stahl's experiment using heavy nitrogen ($^{15}$N) and light nitrogen ($^{14}$N).",
          },
          {
            heading: "The replication machinery",
            figure: ibBioSlDnaReplicationFigure(
              "Replication fork — helicase unwinds, polymerase builds leading and lagging strands",
            ),
            body: "**Helicase** unwinds the double helix and breaks the hydrogen bonds between bases, exposing the two template strands. **DNA polymerase** then adds complementary nucleotides to each strand in the 5' to 3' direction. Because the two strands run in opposite directions, one strand (the leading strand) is synthesised continuously while the other (the lagging strand) is made in short fragments called **Okazaki fragments**, later joined by **DNA ligase**.",
          },
          {
            heading: "Accuracy and errors",
            figure: processFigure(
              [
                { title: "Nucleotide added", subtitle: "DNA polymerase extends the strand", icon: "dna" },
                { title: "Proofreading", subtitle: "Mismatch detected and removed", icon: "check-circle" },
                { title: "Correct base kept", subtitle: "Complementary pairing verified", icon: "check-circle" },
                { title: "Ligase seals", subtitle: "Okazaki fragments joined", icon: "repeat" },
              ],
              { caption: "Proofreading and ligation during replication" },
            ),
            body: "DNA polymerase has a proofreading function: it checks each added nucleotide and removes mismatched bases. Despite this, occasional errors (mutations) occur and may be passed to daughter cells. Mutations can be beneficial, neutral or harmful.",
          },
        ],
        keyFormulas: [
          {
            name: "Semi-conservative",
            statement: "Each new DNA molecule = 1 old strand + 1 new strand",
          },
          {
            name: "Enzymes",
            statement:
              "Helicase unwinds; DNA polymerase adds nucleotides; DNA ligase joins fragments",
          },
          {
            name: "Strands",
            statement:
              "Leading strand continuous; lagging strand in Okazaki fragments",
          },
        ],
        workedExample: {
          problem:
            "Explain why DNA replication is described as semi-conservative.",
          figure: processFigure(
            [
              { title: "1 parental duplex", subtitle: "Two original strands", icon: "dna" },
              { title: "Unwind and separate", subtitle: "Each strand becomes a template", icon: "repeat" },
              { title: "2 hybrid duplexes", subtitle: "Each has 1 old + 1 new strand", icon: "dna" },
            ],
            { caption: "Semi-conservative replication — half old, half new" },
          ),
          solution:
            "Each parental DNA molecule unwinds and each of its two strands serves as a template for a new complementary strand. Each resulting DNA molecule therefore contains one original strand and one newly synthesised strand — half old, half new.",
        },
      },
      questions: [
        {
          id: "biosl-u2-replication-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does 'semi-conservative' mean in DNA replication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Replication uses only half the available nucleotides",
              },
              { id: "b", text: "Only half of the DNA is copied each time" },
              {
                id: "c",
                text: "Each new DNA molecule contains one original strand and one newly synthesised strand",
              },
              {
                id: "d",
                text: "The two strands of DNA separate and are never rejoined",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Semi-conservative replication",
                statement:
                  "Each new double helix contains one parental strand and one newly synthesised complementary strand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each strand acts as a template for a new complementary strand.",
                working: "\\text{template strands}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Result: one old + one new strand per molecule.",
                working: "\\text{1 old + 1 new}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** One original strand and one newly synthesised strand",
            commonErrors: [
              "Thinking 'semi' means only part of the DNA is copied.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "What is the role of DNA polymerase during replication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It adds complementary nucleotides to the growing strand",
              },
              { id: "b", text: "It cuts the DNA at specific sequences" },
              { id: "c", text: "It unwinds the double helix" },
              { id: "d", text: "It joins Okazaki fragments together" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA polymerase",
                statement:
                  "DNA polymerase catalyses the addition of complementary nucleotides to the growing DNA strand and has a proofreading function.",
              },
            ],
            steps: [
              {
                reasoning: "DNA polymerase builds the new strand.",
                working: "\\text{adds nucleotides}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Helicase unwinds; ligase joins fragments; restriction enzymes cut.",
                working: "\\text{other enzymes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It adds complementary nucleotides",
            commonErrors: [
              "Confusing DNA polymerase with helicase or DNA ligase.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why is the lagging strand of DNA synthesised in short fragments (Okazaki fragments) rather than continuously?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because the lagging strand contains more guanine than cytosine",
              },
              {
                id: "b",
                text: "Because DNA ligase is too slow to work continuously",
              },
              {
                id: "c",
                text: "Because DNA polymerase can only work in the 5' to 3' direction, and the lagging template runs the other way",
              },
              {
                id: "d",
                text: "Because helicase cannot unwind the lagging strand fully",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Replication direction",
                statement:
                  "DNA polymerase adds nucleotides only in the 5' to 3' direction; the two template strands are antiparallel.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The two DNA strands are antiparallel (run in opposite directions).",
                working: "\\text{antiparallel}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Polymerase can only synthesise 5' to 3', so the lagging strand is made in fragments.",
                working: "\\text{5' to 3'}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "DNA ligase later joins the Okazaki fragments.",
                working: "\\text{ligase joins}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Polymerase works only 5' to 3' and the strands are antiparallel",
            commonErrors: [
              "Saying DNA polymerase can work in both directions — it cannot.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Meselson and Stahl grew bacteria in a medium containing heavy nitrogen ($^{15}$N), then transferred them to light nitrogen ($^{14}$N) and sampled the DNA after successive generations.",
          parts: [
            {
              label: "a",
              prompt:
                "State what 'heavy' and 'light' nitrogen refer to in this experiment.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the expected result after one generation if replication were semi-conservative.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how this experiment distinguishes semi-conservative replication from conservative replication.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate one limitation of using bacteria to study DNA replication in all organisms.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Semi-conservative replication",
                statement:
                  "Each new DNA molecule contains one parental and one new strand; demonstrated by density-labeling with $^{15}$N and $^{14}$N.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$^{15}$N is a heavy isotope incorporated into DNA bases.",
                working: "\\text{heavy isotope }^{15}\\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "$^{14}$N is the normal light isotope.",
                working: "\\text{light isotope }^{14}\\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "After one generation all DNA is hybrid — one heavy and one light strand.",
                working: "\\text{hybrid DNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This gives a single intermediate band on the density gradient.",
                working: "\\text{intermediate band}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Conservative replication would give only heavy parental DNA and light new DNA.",
                working: "\\text{conservative = 2 bands}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The observed single hybrid band rules this out and supports semi-conservative.",
                working: "\\text{supports semi-conservative}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Bacteria are prokaryotes; their replication machinery may differ from eukaryotes.",
                working: "\\text{prokaryotic model}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Also, the experiment uses density gradients — extrapolation to eukaryotic cells requires caution.",
                working: "\\text{extrapolation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $^{15}$N heavy, $^{14}$N light isotopes (b) all hybrid after one generation (c) conservative would give two bands, not one hybrid (d) bacteria are prokaryotes — may not represent eukaryotic replication",
            commonErrors: [
              "In (c), not explaining what conservative replication would predict.",
              "In (b), predicting two bands after one generation.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-replication-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which enzyme unwinds the DNA double helix during replication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA polymerase" },
              { id: "b", text: "DNA ligase" },
              { id: "c", text: "Helicase" },
              { id: "d", text: "RNA polymerase" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Helicase",
                statement:
                  "Helicase unwinds the double helix and breaks the hydrogen bonds between complementary bases.",
              },
            ],
            steps: [
              {
                reasoning: "Helicase separates the two template strands.",
                working: "\\text{helicase unwinds}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "DNA polymerase adds nucleotides, ligase joins fragments and RNA polymerase transcribes.",
                working: "\\text{other enzymes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Helicase",
            commonErrors: ["Confusing helicase with DNA polymerase."],
          },
        },
        {
          id: "biosl-u2-replication-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement about the leading and lagging strands is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The leading strand is synthesised continuously and the lagging strand in Okazaki fragments",
              },
              {
                id: "b",
                text: "The lagging strand is synthesised continuously and the leading strand in fragments",
              },
              {
                id: "c",
                text: "Okazaki fragments are formed on the leading strand",
              },
              {
                id: "d",
                text: "Both strands are always synthesised continuously",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Replication strands",
                statement:
                  "DNA polymerase synthesises DNA only in the 5' to 3' direction; the lagging strand is made discontinuously as Okazaki fragments.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The leading strand is made continuously towards the replication fork.",
                working: "\\text{leading continuous}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The lagging strand is made in Okazaki fragments because its template runs in the opposite direction.",
                working: "\\text{lagging fragments}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Leading continuous; lagging in Okazaki fragments",
            commonErrors: ["Reversing which strand is continuous."],
          },
        },
        {
          id: "biosl-u2-replication-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In which direction does DNA polymerase add nucleotides to a growing DNA strand?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In either direction" },
              { id: "b", text: "3' to 5'" },
              { id: "c", text: "Only on the lagging strand" },
              { id: "d", text: "5' to 3'" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "DNA polymerase direction",
                statement:
                  "DNA polymerase adds nucleotides only in the 5' to 3' direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The new strand grows by adding nucleotides to its 3' end.",
                working: "5' \\to 3'",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "This constraint is the same on leading and lagging strands.",
                working: "\\text{both strands}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 5' to 3'",
            commonErrors: [
              "Writing 3' to 5' — that is the direction in which the template is read, not the new strand.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "What is the role of DNA ligase during replication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It joins Okazaki fragments into a continuous strand",
              },
              { id: "b", text: "It removes mismatched bases" },
              {
                id: "c",
                text: "It adds complementary nucleotides to the new strand",
              },
              { id: "d", text: "It unwinds the DNA double helix" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA ligase",
                statement:
                  "DNA ligase seals nicks in the DNA backbone by joining adjacent nucleotides, including the fragments on the lagging strand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ligase forms phosphodiester bonds between Okazaki fragments.",
                working: "\\text{joins fragments}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Helicase unwinds and polymerase adds nucleotides; proofreading removes mismatches.",
                working: "\\text{enzyme roles}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** It joins Okazaki fragments",
            commonErrors: ["Confusing ligase with polymerase or helicase."],
          },
        },
        {
          id: "biosl-u2-replication-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "A chromosome contains 3.2 million base pairs. Calculate the total number of nucleotide molecules in the chromosome and the number of new nucleotides incorporated during one round of replication.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Base pairs", "$3.2$ million"],
              ["Nucleotides per strand", "$3.2$ million"],
              ["Total nucleotides", "$6.4$ million"],
              ["New nucleotides per round", "$6.4$ million"],
            ],
            { caption: "Chromosome size and nucleotides incorporated per round" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total nucleotides", answer: 6400000 },
              { label: "New nucleotides", answer: 6400000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA structure",
                statement:
                  "Each base pair contains two nucleotides, one on each strand; replication adds one new nucleotide opposite each template nucleotide.",
              },
            ],
            steps: [
              {
                reasoning: "Total nucleotides = base pairs × 2.",
                working: "2 \\times 3.2 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The chromosome contains 6 400 000 nucleotides.",
                working: "6.4 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Each template nucleotide directs incorporation of one new nucleotide.",
                working: "\\text{one new per template}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore 6 400 000 new nucleotides are incorporated.",
                working: "6.4 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 400 000 nucleotides; 6 400 000 new nucleotides",
            commonErrors: ["Counting only one nucleotide per base pair."],
          },
        },
        {
          id: "biosl-u2-replication-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A DNA molecule contains 1.5 million base pairs. If adenine makes up 24% of all bases, calculate the number of guanine nucleotides and the number of cytosine nucleotides.",
          figure: acctTable(
            ["Base", "Percentage of bases", "Number of nucleotides"],
            [
              ["Adenine", "$24\\%$", "$\\frac{24}{100}\\times3.0$ m $=0.72$ m"],
              ["Thymine", "$24\\%$", "$0.72$ m"],
              ["Guanine $=$ Cytosine", "$26\\%$ each", "$0.78$ m each"],
            ],
            { caption: "Base composition and counts in the DNA molecule" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Guanine nucleotides", answer: 780000 },
              { label: "Cytosine nucleotides", answer: 780000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff's rule",
                statement:
                  "%A = %T and %G = %C in double-stranded DNA because of complementary base pairing.",
              },
            ],
            steps: [
              {
                reasoning: "Total nucleotides = 1.5 million × 2 = 3 million.",
                working: "3.0 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A + T = 48%, so G + C = 52%.",
                working: "100-48=52\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "G = C, so each is 26% of all nucleotides.",
                working: "52/2=26\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "26% of 3 million = 780 000 for both guanine and cytosine.",
                working: "0.26 \\times 3.0 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "780 000 guanine nucleotides; 780 000 cytosine nucleotides",
            commonErrors: [
              "Applying 26% to base pairs instead of total nucleotides.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "A cell contains 6 DNA molecules before replication. Calculate the number of DNA molecules after one round of replication and the number of newly synthesised polynucleotide strands.",
          figure: acctTable(
            ["Stage", "DNA molecules", "Newly synthesised strands"],
            [
              ["Before replication", "$6$", "$0$"],
              ["After one round", "$12$", "$12$ (one per template strand)"],
            ],
            { caption: "DNA molecules before and after replication" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "DNA molecules after replication", answer: 12 },
              { label: "Newly synthesised strands", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Semi-conservative replication",
                statement:
                  "Each parental DNA molecule produces two daughter molecules; each strand of every parental molecule acts as a template.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each of the 6 molecules produces 2 daughter molecules.",
                working: "6 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 12 DNA molecules after replication.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The 6 parental molecules contain 12 template strands in total.",
                working: "6 \\times 2=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each template strand directs one new strand, giving 12 new strands.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 DNA molecules; 12 newly synthesised strands",
            commonErrors: [
              "Counting only 6 new strands — each double-stranded molecule has two template strands.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Ten DNA molecules containing only heavy nitrogen ($^{15}$N) are transferred to a medium containing only light nitrogen ($^{14}$N) and allowed to replicate twice.",
          figure: acctTable(
            ["Generation", "DNA molecules", "Heavy–heavy", "Hybrid", "Light–light"],
            [
              ["Start ($^{15}$N)", "$10$", "$10$", "$0$", "$0$"],
              ["After 1 replication", "$20$", "$0$", "$20$", "$0$"],
              ["After 2 replications", "$40$", "$0$", "$20$", "$20$"],
            ],
            { caption: "Meselson–Stahl style transfer to $^{14}$N medium" },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Total DNA molecules after two generations",
                answer: 40,
              },
              { label: "Hybrid molecules", answer: 20 },
              { label: "Light-only molecules", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Semi-conservative replication",
                statement:
                  "Each new DNA molecule retains one parental strand; heavy template strands continue to produce hybrid molecules while light template strands produce light-only molecules.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After one generation there are 20 hybrid molecules.",
                working: "10 \\times 2=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each molecule replicates again, giving 40 molecules.",
                working: "20 \\times 2=40",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The 20 original heavy strands each remain in a hybrid molecule.",
                working: "20 \\times 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore 20 molecules are hybrid.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The remaining 20 molecules contain only light strands.",
                working: "40-20=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 total; 20 hybrid; 20 light-only",
            commonErrors: [
              "Predicting all 40 molecules are hybrid — only molecules containing an original heavy strand remain hybrid.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The lagging-strand template contains 1800 nucleotides. If Okazaki fragments average 150 nucleotides each, how many fragments are required to replicate this strand?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Template nucleotides", "$1800$"],
              ["Average Okazaki fragment", "$150$ nucleotides"],
              ["Fragments required", "$\\frac{1800}{150}=12$"],
            ],
            { caption: "Okazaki fragment calculation for the lagging strand" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Okazaki fragments", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Okazaki fragments",
                statement:
                  "The lagging strand is synthesised as short discontinuous fragments because DNA polymerase works only 5' to 3'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Number of fragments = template length ÷ average fragment length.",
                working: "1800/150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1800 ÷ 150 = 12 fragments.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
            commonErrors: ["Multiplying instead of dividing the lengths."],
          },
        },
        {
          id: "biosl-u2-replication-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A DNA molecule contains 2 500 000 base pairs. During replication, DNA polymerase makes one error per 100 000 nucleotides incorporated. Calculate the number of new nucleotides incorporated and the expected number of errors.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Base pairs", "$2{,}500{,}000$"],
              ["New nucleotides incorporated", "$5{,}000{,}000$"],
              ["Error rate", "$1$ per $100{,}000$ nucleotides"],
              ["Expected errors", "$\\frac{5{,}000{,}000}{100{,}000}=50$"],
            ],
            { caption: "Replication fidelity calculation" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "New nucleotides", answer: 5000000 },
              { label: "Expected errors", answer: 50 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Replication accuracy",
                statement:
                  "DNA polymerase proofreads but errors can still occur; the number of errors depends on the number of nucleotides incorporated.",
              },
            ],
            steps: [
              {
                reasoning: "New nucleotides = base pairs × 2 = 5 000 000.",
                working: "2 \\times 2.5 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "5 000 000 nucleotides are incorporated.",
                working: "5.0 \\times 10^{6}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Expected errors = 5 000 000 ÷ 100 000.",
                working: "5.0 \\times 10^{6}/1.0 \\times 10^{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Expected errors = 50.",
                working: "50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 000 000 new nucleotides; 50 expected errors",
            commonErrors: [
              "Using base pairs rather than total nucleotides for the error calculation.",
            ],
          },
        },
        {
          id: "biosl-u2-replication-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A cell is about to replicate its DNA before division.",
          parts: [
            { label: "a", prompt: "State the role of helicase.", marks: 2 },
            {
              label: "b",
              prompt:
                "Describe how DNA polymerase and DNA ligase contribute to synthesis of the new strands.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the lagging strand is synthesised in fragments.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Replication enzymes",
                statement:
                  "Helicase unwinds DNA, DNA polymerase adds complementary nucleotides in the 5' to 3' direction and DNA ligase joins Okazaki fragments.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Helicase unwinds the double helix.",
                working: "\\text{unwinds helix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It breaks the hydrogen bonds between complementary bases, exposing template strands.",
                working: "\\text{breaks H-bonds}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "DNA polymerase adds complementary nucleotides to each exposed strand.",
                working: "\\text{adds nucleotides}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "DNA ligase seals the Okazaki fragments into a continuous lagging strand.",
                working: "\\text{joins fragments}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The lagging template runs in the direction opposite to polymerase synthesis.",
                working: "\\text{antiparallel template}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Therefore the lagging strand is made discontinuously as Okazaki fragments.",
                working: "\\text{Okazaki fragments}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) helicase unwinds and exposes templates (b) polymerase adds nucleotides; ligase joins fragments (c) antiparallel template requires discontinuous synthesis",
            commonErrors: [
              "Saying ligase adds nucleotides — it joins existing fragments.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-replication-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Compare DNA replication with transcription in a eukaryotic cell.",
          parts: [
            {
              label: "a",
              prompt: "State the template and product of each process.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State where each process occurs and name the main enzyme involved.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe one difference in the strands produced by the two processes.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why complementary base pairing is essential to both processes.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Central dogma",
                statement:
                  "DNA is replicated to produce DNA and transcribed to produce mRNA; both use a DNA template and complementary base pairing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Replication uses DNA as template and produces new DNA.",
                working: "\\text{DNA} \\to \\text{DNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Transcription uses DNA as template and produces mRNA.",
                working: "\\text{DNA} \\to \\text{mRNA}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Both occur in the nucleus.",
                working: "\\text{nucleus}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "DNA polymerase replicates DNA; RNA polymerase transcribes mRNA.",
                working: "\\text{polymerases}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Replication produces two complementary DNA strands forming a double helix.",
                working: "\\text{double-stranded DNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Transcription produces a single-stranded mRNA molecule.",
                working: "\\text{single-stranded mRNA}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Each base has only one specific partner, so the template determines the new sequence.",
                working: "\\text{specific pairing}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This allows accurate copying of genetic information in both processes.",
                working: "\\text{accurate copying}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) DNA→DNA and DNA→mRNA (b) nucleus; DNA/RNA polymerase (c) replication gives double-stranded DNA, transcription single-stranded mRNA (d) specific base pairing ensures accurate copying",
            commonErrors: [
              "Saying transcription occurs at ribosomes — that is translation.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-replication-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows a replication fork in a eukaryotic cell. One new strand is synthesised continuously while the other is made in short fragments.",
          figure: ibBioSlDnaReplicationFigure(
            "Replication fork — leading strand continuous, lagging strand in fragments",
          ),
          parts: [
            {
              label: "a",
              prompt:
                "Identify the enzyme labelled at the fork that separates the two parental strands, and state its action.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why the lagging strand must be synthesised in short fragments (Okazaki fragments) rather than continuously.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Replication enzymes",
                statement:
                  "Helicase unwinds the double helix and breaks hydrogen bonds; DNA polymerase adds nucleotides only in the 5'→3' direction; DNA ligase joins Okazaki fragments.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The enzyme is helicase — it breaks the hydrogen bonds between complementary bases and unwinds the double helix.",
                working: "\\text{helicase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Its action exposes the two template strands for DNA polymerase.",
                working: "\\text{exposes template strands}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "DNA polymerase can only add nucleotides in the 5'→3' direction, but the lagging template runs the opposite way.",
                working: "5'\\to3' \\text{ only}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "So synthesis must restart repeatedly away from the fork, producing short Okazaki fragments later joined by ligase.",
                working: "\\text{Okazaki fragments + ligase}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) helicase — unwinds the helix and breaks hydrogen bonds, exposing template strands (b) polymerase works only 5'→3', so the lagging strand is made discontinuously in Okazaki fragments",
            commonErrors: [
              "Naming DNA polymerase as the unwinding enzyme — polymerase synthesises, helicase unwinds.",
              "Saying the lagging strand is slower — it is made in fragments because of directionality, not speed.",
            ],
            examinerNote: "A1 M1 for (a); M1 A1 for (b).",
          },
        },
      ],
    },
  ],
};
