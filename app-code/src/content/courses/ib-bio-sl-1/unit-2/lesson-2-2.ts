import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  ibBioSlAntibodyFigure,
  processFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "biosl-u2-lesson-2-2",
  code: "2-2",
  title: "Protein Synthesis and Immunity",
  goal: "I CAN describe transcription and translation using the genetic code, and explain how the immune system responds to infection and how vaccination works.",
  standards: ["Paper 1", "Paper 2", "Topic B.3"],
  vocabulary: [
    {
      term: "Genetic code",
      definition:
        "The sequence of three bases (a codon) on mRNA that specifies a particular amino acid.",
    },
    {
      term: "Codon",
      definition:
        "A sequence of three consecutive bases on mRNA that codes for one amino acid or a start/stop signal.",
    },
    {
      term: "Transcription",
      definition:
        "The process of copying a gene's DNA sequence into a complementary mRNA strand, catalysed by RNA polymerase.",
    },
    {
      term: "Translation",
      definition:
        "The process of decoding mRNA at a ribosome to assemble a polypeptide chain of amino acids.",
    },
    {
      term: "Antibody",
      definition:
        "A Y-shaped protein produced by lymphocytes that binds specifically to an antigen on a pathogen.",
    },
    {
      term: "Antigen",
      definition:
        "A molecule, usually a protein or carbohydrate on a pathogen's surface, that triggers an immune response.",
    },
  ],
  concepts: [
    {
      id: "biosl-u2-translation",
      title: "Transcription and translation",
      skill:
        "Describe transcription and translation and use the genetic code to determine amino acid sequences.",
      lesson: {
        sections: [
          {
            heading: "Transcription",
            figure: processFigure(
              [
                { title: "DNA unwinds", subtitle: "RNA polymerase binds the promoter", icon: "dna" },
                { title: "mRNA synthesised", subtitle: "Complementary bases copied 5' to 3'", icon: "book-open" },
                { title: "mRNA leaves nucleus", subtitle: "Through nuclear pores to a ribosome", icon: "arrow-right" },
                { title: "Gene product ready", subtitle: "mRNA carries the code for translation", icon: "check-circle" },
              ],
              { caption: "Transcription — DNA is copied into mRNA in the nucleus" },
            ),
            body: "**Transcription** occurs in the nucleus. The enzyme **RNA polymerase** binds to the gene's promoter region and unwinds the DNA double helix. It synthesises a complementary **mRNA** strand using the DNA as a template — adenine in DNA pairs with uracil in RNA. The mRNA then leaves the nucleus through nuclear pores and travels to a ribosome.",
          },
          {
            heading: "Translation",
            figure: processFigure(
              [
                { title: "mRNA binds ribosome", subtitle: "Start codon AUG positions the ribosome", icon: "dna" },
                { title: "tRNA anticodon pairs", subtitle: "Each tRNA delivers one amino acid", icon: "atom" },
                { title: "Peptide bonds form", subtitle: "Amino acids joined into a polypeptide", icon: "repeat" },
                { title: "Stop codon ends", subtitle: "UAA, UAG or UGA releases the chain", icon: "check-circle" },
              ],
              { caption: "Translation — codons on mRNA are decoded into a polypeptide" },
            ),
            body: "At the ribosome, **translation** decodes the mRNA. Each **codon** (three bases) is read and matched by a **tRNA** molecule carrying the complementary **anticodon** and the corresponding amino acid. The amino acids are joined by peptide bonds to form a polypeptide chain. Translation starts at a **start codon** (AUG, coding for methionine) and ends at a **stop codon** (UAA, UAG or UGA).",
          },
          {
            heading: "The genetic code",
            figure: acctTable(
              ["Codon", "Meaning"],
              [
                ["AUG", "Methionine — start codon"],
                ["GCC", "Alanine"],
                ["UAA / UAG / UGA", "Stop codons — end translation"],
                ["Any single-base change", "Silent, missense or nonsense mutation"],
              ],
              { caption: "Key features of the genetic code" },
            ),
            body: "The code is **degenerate** — most amino acids are coded by more than one codon — and **universal** — the same codons code for the same amino acids in almost all organisms. A **point mutation** changes one base; it may be silent (same amino acid), a missense (different amino acid) or a nonsense (creates a stop codon).",
          },
        ],
        keyFormulas: [
          {
            name: "Codon",
            statement: "Three mRNA bases specify one amino acid",
          },
          {
            name: "Start/stop",
            statement: "Start codon AUG; stop codons UAA, UAG, UGA",
          },
          { name: "Flow of information", statement: "DNA → mRNA → protein" },
        ],
        workedExample: {
          problem:
            "A strand of mRNA reads AUG GCC UAA. State the amino acids coded, assuming the standard code (AUG = methionine, GCC = alanine, UAA = stop).",
          figure: acctTable(
            ["Codon", "Amino acid / signal"],
            [
              ["AUG", "Methionine (start)"],
              ["GCC", "Alanine"],
              ["UAA", "Stop — chain released"],
            ],
            { caption: "Reading the mRNA strand AUG GCC UAA" },
          ),
          solution:
            "AUG codes for methionine (start), GCC codes for alanine, and UAA is a stop codon. The polypeptide is methionine-alanine.",
        },
      },
      questions: [
        {
          id: "biosl-u2-translation-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does a codon on mRNA pair with during translation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An anticodon on a tRNA molecule" },
              { id: "b", text: "A codon on another mRNA strand" },
              { id: "c", text: "A base on a DNA strand" },
              { id: "d", text: "An amino acid directly" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Codon and anticodon",
                statement:
                  "A codon is a three-base sequence on mRNA; the complementary anticodon on tRNA carries the matching amino acid.",
              },
            ],
            steps: [
              {
                reasoning: "tRNA anticodons are complementary to mRNA codons.",
                working: "\\text{anticodon}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "DNA is not involved at the ribosome during translation.",
                working: "\\text{not DNA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** An anticodon on a tRNA molecule",
            commonErrors: [
              "Thinking codons pair with other codons or directly with amino acids.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Where in the cell does translation occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the Golgi apparatus" },
              {
                id: "b",
                text: "At ribosomes in the cytoplasm or on the rough ER",
              },
              { id: "c", text: "In the nucleus" },
              { id: "d", text: "In the mitochondria only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Translation site",
                statement:
                  "Translation occurs at ribosomes — free in the cytoplasm or bound to the rough endoplasmic reticulum.",
              },
            ],
            steps: [
              {
                reasoning: "Ribosomes decode mRNA into protein.",
                working: "\\text{ribosomes}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Transcription occurs in the nucleus; the Golgi packages proteins.",
                working: "\\text{not nucleus/Golgi}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** At ribosomes in the cytoplasm or on the rough ER",
            commonErrors: [
              "Confusing transcription (nucleus) with translation (ribosomes).",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A point mutation changes the third base of the codon GCC to GCT. Both codons code for alanine. What type of mutation is this, and what is its effect?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nonsense mutation — it creates a stop codon" },
              {
                id: "b",
                text: "Silent mutation — the same amino acid is produced",
              },
              {
                id: "c",
                text: "Frameshift mutation — the whole reading frame shifts",
              },
              {
                id: "d",
                text: "Missense mutation — a different amino acid is produced",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Types of mutation",
                statement:
                  "Silent mutations change the codon but not the amino acid; missense changes the amino acid; nonsense creates a stop codon; frameshift shifts the reading frame.",
              },
            ],
            steps: [
              {
                reasoning:
                  "GCC and GCT both code for alanine because of the degenerate code.",
                working: "\\text{same amino acid}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No change in the protein sequence results.",
                working: "\\text{no effect}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "This is a silent mutation.",
                working: "\\text{silent}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Silent mutation — same amino acid produced",
            commonErrors: [
              "Calling it a missense mutation — missense changes the amino acid.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A gene on a DNA strand has the base sequence 3'-TAC GGC ATT-5' (read as the template strand). The complementary mRNA is transcribed and translated.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the mRNA codons transcribed from this template.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State which enzyme carries out transcription and where it occurs.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how tRNA molecules are involved in assembling the polypeptide at the ribosome.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why a mutation in the DNA sequence might not change the final protein.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Central dogma",
                statement:
                  "DNA is transcribed to mRNA in the nucleus, then translated to protein at ribosomes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "mRNA is complementary to the template: A pairs with U, T with A, G with C, C with G.",
                working: "\\text{complementary base pairing}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "mRNA: AUG CCG UAA (read 5' to 3').",
                working: "\\text{AUG CCG UAA}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "RNA polymerase carries out transcription.",
                working: "\\text{RNA polymerase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "It occurs in the nucleus.",
                working: "\\text{nucleus}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each tRNA has an anticodon complementary to the mRNA codon and carries a specific amino acid.",
                working: "\\text{anticodon + amino acid}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Matching codons bring the correct amino acids; peptide bonds join them into a polypeptide.",
                working: "\\text{peptide bonds}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The genetic code is degenerate — more than one codon can code for the same amino acid.",
                working: "\\text{degenerate code}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "A mutation may change a codon to a synonym, producing a silent mutation with no protein change.",
                working: "\\text{silent mutation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) AUG CCG UAA (b) RNA polymerase in the nucleus (c) tRNA anticodons match codons and deliver amino acids joined by peptide bonds (d) degenerate code means some mutations are silent",
            commonErrors: [
              "In (a), copying the DNA sequence directly instead of transcribing the complement.",
              "In (b), naming DNA polymerase instead of RNA polymerase.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-translation-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which enzyme catalyses transcription by synthesising mRNA from a DNA template?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA ligase" },
              { id: "b", text: "DNA helicase" },
              { id: "c", text: "RNA polymerase" },
              { id: "d", text: "DNA polymerase" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transcription",
                statement:
                  "RNA polymerase binds the promoter and synthesises a complementary mRNA strand from the DNA template.",
              },
            ],
            steps: [
              {
                reasoning: "RNA polymerase is the enzyme for transcription.",
                working: "\\text{RNA polymerase}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "DNA polymerase replicates DNA; ligase joins fragments; helicase unwinds DNA.",
                working: "\\text{other enzymes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** RNA polymerase",
            commonErrors: [
              "Naming DNA polymerase — that enzyme is used in replication.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the usual role of the codon AUG on mRNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is the start codon coding for methionine" },
              { id: "b", text: "It is always a stop codon" },
              { id: "c", text: "It codes for alanine" },
              { id: "d", text: "It codes for a termination signal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Start codon",
                statement:
                  "AUG is the start codon and codes for methionine; translation begins there.",
              },
            ],
            steps: [
              {
                reasoning: "AUG signals the start of translation.",
                working: "\\text{start codon}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It codes for methionine, not a stop signal.",
                working: "\\text{methionine}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Start codon coding for methionine",
            commonErrors: ["Confusing AUG with stop codons UAA, UAG or UGA."],
          },
        },
        {
          id: "biosl-u2-translation-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which molecule carries an amino acid to the ribosome and has an anticodon complementary to an mRNA codon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA" },
              { id: "b", text: "tRNA" },
              { id: "c", text: "mRNA" },
              { id: "d", text: "rRNA" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "tRNA",
                statement:
                  "tRNA carries a specific amino acid and has an anticodon that pairs with the complementary mRNA codon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "tRNA is the adaptor between codons and amino acids.",
                working: "\\text{tRNA adaptor}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "mRNA carries the code, rRNA is part of ribosomes and DNA is the template for transcription.",
                working: "\\text{other RNAs}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** tRNA",
            commonErrors: [
              "Choosing mRNA — mRNA carries codons but not amino acids.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A point mutation changes a codon that normally specifies an amino acid into UAA. What is the effect on translation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A nonsense mutation causing premature termination",
              },
              {
                id: "b",
                text: "A frameshift mutation changing all downstream codons",
              },
              {
                id: "c",
                text: "A missense mutation producing a different amino acid",
              },
              { id: "d", text: "A silent mutation with no change in protein" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mutation types",
                statement:
                  "A nonsense mutation creates a stop codon; missense changes an amino acid; silent leaves the amino acid unchanged; frameshift shifts the reading frame.",
              },
            ],
            steps: [
              {
                reasoning: "UAA is a stop codon.",
                working: "\\text{UAA stop}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Translation terminates early, producing a truncated polypeptide.",
                working: "\\text{premature stop}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Nonsense mutation causing premature termination",
            commonErrors: [
              "Calling it missense — no alternative amino acid is inserted; translation stops.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "An mRNA coding region consists of a start codon, three further codons each specifying an amino acid, and a stop codon. Calculate the number of codons, the number of nucleotides and the number of amino acids in the polypeptide.",
          figure: acctTable(
            ["Region", "Codons", "Nucleotides"],
            [
              ["Start codon", "1", "3"],
              ["Sense codons", "3", "9"],
              ["Stop codon", "1", "3"],
              ["Total coding region", "5", "15"],
            ],
            { caption: "Composition of the mRNA coding region" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Codons", answer: 5 },
              { label: "Nucleotides", answer: 15 },
              { label: "Amino acids", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Codon",
                statement:
                  "A codon is three mRNA bases; the start codon and sense codons specify amino acids while the stop codon does not.",
              },
            ],
            steps: [
              {
                reasoning: "Codons = start + 3 sense codons + stop = 5.",
                working: "1+3+1=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Nucleotides = 5 codons × 3 bases = 15.",
                working: "5 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Amino acids = start codon + 3 sense codons = 4; the stop codon codes for none.",
                working: "1+3=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 codons; 15 nucleotides; 4 amino acids",
            commonErrors: ["Counting the stop codon as an amino acid."],
          },
        },
        {
          id: "biosl-u2-translation-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A polypeptide contains 8 amino acids. Assuming each amino acid is specified by one codon and translation ends at a stop codon, calculate the number of tRNA molecules carrying amino acids and the total number of codons in the coding region.",
          response: {
            type: "numeric",
            parts: [
              { label: "tRNA molecules carrying amino acids", answer: 8 },
              { label: "Codons in coding region", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Translation",
                statement:
                  "Each amino acid in the polypeptide is delivered by one aminoacyl-tRNA; a stop codon terminates translation without delivering an amino acid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each of the 8 amino acids requires one tRNA molecule.",
                working: "8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The coding region has 8 sense codons plus 1 stop codon.",
                working: "8+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total codons = 9.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8 tRNA molecules; 9 codons",
            commonErrors: [
              "Adding a tRNA for the stop codon — stop codons do not recruit an amino acid.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A DNA template strand contains 600 nucleotides: 30% adenine, 20% thymine, 25% guanine and 25% cytosine. mRNA is transcribed from this template. Calculate the number of uracil nucleotides and the number of guanine nucleotides in the mRNA.",
          figure: acctTable(
            ["DNA base", "% of DNA", "Pairs with in mRNA", "mRNA count"],
            [
              ["Adenine", "$30\\%$", "Uracil", "$180$"],
              ["Thymine", "$20\\%$", "Adenine", "$120$"],
              ["Guanine", "$25\\%$", "Cytosine", "$150$"],
              ["Cytosine", "$25\\%$", "Guanine", "$150$"],
            ],
            { caption: "Template base composition and predicted mRNA counts" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Uracil nucleotides", answer: 180 },
              { label: "Guanine nucleotides", answer: 150 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transcription base pairing",
                statement:
                  "mRNA is complementary to the DNA template: DNA A pairs with RNA U, T with A, G with C and C with G.",
              },
            ],
            steps: [
              {
                reasoning: "RNA uracil is complementary to DNA adenine.",
                working: "\\text{A}_{DNA} \\to \\text{U}_{mRNA}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Uracil = 30% of 600 = 180.",
                working: "0.30 \\times 600",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "RNA guanine is complementary to DNA cytosine.",
                working: "\\text{C}_{DNA} \\to \\text{G}_{mRNA}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Guanine = 25% of 600 = 150.",
                working: "0.25 \\times 600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "180 uracil nucleotides; 150 guanine nucleotides",
            commonErrors: [
              "Pairing RNA guanine with DNA guanine instead of DNA cytosine.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "The mRNA sequence AUG GCC UAA is translated. AUG codes for methionine, GCC for alanine and UAA is a stop codon. Calculate the number of codons, the number of amino acids produced and the number of mRNA nucleotides.",
          response: {
            type: "numeric",
            parts: [
              { label: "Codons", answer: 3 },
              { label: "Amino acids", answer: 2 },
              { label: "Nucleotides", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Genetic code",
                statement:
                  "Each codon is three mRNA bases; AUG and GCC specify amino acids while UAA terminates translation.",
              },
            ],
            steps: [
              {
                reasoning: "The sequence has three three-base codons.",
                working: "\\text{AUG, GCC, UAA}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "AUG and GCC code for amino acids; UAA is a stop codon.",
                working: "\\text{2 amino acids}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Nucleotides = 3 codons × 3 bases.",
                working: "3 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 9 mRNA nucleotides.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 codons; 2 amino acids; 9 nucleotides",
            commonErrors: ["Counting UAA as coding for an amino acid."],
          },
        },
        {
          id: "biosl-u2-translation-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A gene's mRNA normally contains 240 codons, all specifying amino acids. A nonsense mutation creates a stop codon at codon 80. Calculate the number of amino acids produced by the mutated mRNA and the number lost compared with normal.",
          response: {
            type: "numeric",
            parts: [
              { label: "Amino acids produced", answer: 79 },
              { label: "Amino acids lost", answer: 161 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nonsense mutation",
                statement:
                  "A stop codon terminates translation, so codons after the mutation are not translated into amino acids.",
              },
            ],
            steps: [
              {
                reasoning: "Normally all 240 codons specify amino acids.",
                working: "240",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If codon 80 is a stop codon, codons 1–79 produce amino acids.",
                working: "79",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The mutated mRNA produces 79 amino acids.",
                working: "79",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Amino acids lost = 240 - 79 = 161.",
                working: "240-79",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "79 amino acids produced; 161 lost",
            commonErrors: [
              "Counting codon 80 as producing an amino acid — it is now a stop codon.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A coding region contains 450 nucleotides including one stop codon. Calculate the number of codons and the number of amino acids specified.",
          response: {
            type: "numeric",
            parts: [
              { label: "Codons", answer: 150 },
              { label: "Amino acids", answer: 149 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Codon",
                statement:
                  "Each codon contains three nucleotides; a stop codon terminates translation without specifying an amino acid.",
              },
            ],
            steps: [
              {
                reasoning: "Codons = 450 ÷ 3.",
                working: "450/3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 150 codons.",
                working: "150",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "One codon is a stop codon, so amino acids = 149.",
                working: "150-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 codons; 149 amino acids",
            commonErrors: [
              "Forgetting to subtract the stop codon when counting amino acids.",
            ],
          },
        },
        {
          id: "biosl-u2-translation-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A gene is transcribed and translated in a eukaryotic cell.",
          parts: [
            {
              label: "a",
              prompt: "State the enzyme and location for transcription.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the roles of mRNA, tRNA and rRNA in translation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the roles of the start codon and stop codon.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one effect a point mutation could have on the protein.",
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
                  "DNA is transcribed to mRNA in the nucleus and translated to protein at ribosomes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Transcription is catalysed by RNA polymerase.",
                working: "\\text{RNA polymerase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "It occurs in the nucleus.",
                working: "\\text{nucleus}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "mRNA carries the genetic code; tRNA carries amino acids.",
                working: "\\text{mRNA + tRNA}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "rRNA is a structural component of ribosomes.",
                working: "\\text{rRNA ribosome}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The start codon AUG initiates translation and codes for methionine.",
                working: "\\text{AUG start}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "A stop codon terminates translation without coding for an amino acid.",
                working: "\\text{stop codon}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A point mutation may change an amino acid or create a stop codon.",
                working: "\\text{missense/nonsense}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The effect may be harmful, neutral or beneficial depending on the change.",
                working: "\\text{variable effect}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) RNA polymerase in nucleus (b) mRNA code, tRNA amino acids, rRNA ribosomes (c) AUG starts, stop codon terminates (d) e.g. missense, nonsense or silent mutation",
            commonErrors: ["Saying translation occurs in the nucleus."],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-translation-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student claims that changing one base in a gene will always change the final protein. Evaluate this claim.",
          parts: [
            { label: "a", prompt: "Define a point mutation.", marks: 2 },
            {
              label: "b",
              prompt:
                "Explain how a point mutation can leave the protein unchanged.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Distinguish between a missense and a nonsense mutation.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Conclude whether the student's claim is always correct.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mutation types",
                statement:
                  "Point mutations may be silent, missense or nonsense because the genetic code is degenerate and some codons are synonyms.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A point mutation changes a single base in the DNA sequence.",
                working: "\\text{one base}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It may alter the mRNA codon and potentially the protein.",
                working: "\\text{codon change}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The code is degenerate, so different codons can specify the same amino acid.",
                working: "\\text{degenerate code}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A synonymous codon change produces a silent mutation and no protein change.",
                working: "\\text{silent mutation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Missense changes one amino acid; nonsense creates a stop codon.",
                working: "\\text{missense vs nonsense}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Nonsense usually has a more severe effect because translation stops early.",
                working: "\\text{truncated protein}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "The claim is not always correct.",
                working: "\\text{claim false}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Silent mutations and mutations outside coding regions may not change the protein.",
                working: "\\text{not always}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) single-base change (b) degenerate code can give silent mutation (c) missense changes amino acid; nonsense stops translation (d) claim is not always correct",
            commonErrors: [
              "Assuming every base change alters the amino acid sequence.",
            ],
            examinerNote: "M1 A1 for (a), (b), (c); A1 A1 for (d).",
          },
        },
      ],
    },
    {
      id: "biosl-u2-immunity",
      title: "The immune response",
      skill:
        "Explain how antibodies defend the body and distinguish between active and passive immunity and vaccination.",
      lesson: {
        sections: [
          {
            heading: "Antigens and antibodies",
            figure: ibBioSlAntibodyFigure(
              "Antibody — Y-shaped protein binding a specific antigen",
            ),
            body: "Pathogens carry surface molecules called **antigens**. When a pathogen enters the body, lymphocytes (a type of white blood cell) produce **antibodies** — Y-shaped proteins that bind specifically to the antigen. Each antibody has a variable region that fits one particular antigen like a lock and key. Antibody binding marks the pathogen for destruction by phagocytes or triggers other defence mechanisms.",
          },
          {
            heading: "Active and passive immunity",
            figure: compareTables(
              {
                title: "Active immunity",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Antibodies made by", "The person's own lymphocytes"],
                  ["Trigger", "Infection or vaccination"],
                  ["Onset", "Slow (days)"],
                  ["Duration", "Long-lasting — memory cells"],
                ],
              },
              {
                title: "Passive immunity",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Antibodies made by", "Another organism (placenta, milk, antiserum)"],
                  ["Trigger", "Transfer of ready-made antibodies"],
                  ["Onset", "Immediate"],
                  ["Duration", "Short-lived — no memory cells"],
                ],
              },
              { caption: "Active versus passive immunity" },
            ),
            body: "**Active immunity** develops when the body produces its own antibodies after exposure to an antigen — either through infection or **vaccination**. It is long-lasting because **memory cells** remain and respond faster to future exposure. **Passive immunity** occurs when ready-made antibodies are transferred from another source (e.g. antibodies across the placenta or in breast milk, or an antiserum injection). It is immediate but short-lived because no memory cells are produced.",
          },
          {
            heading: "Vaccination",
            figure: processFigure(
              [
                { title: "Vaccine given", subtitle: "Weakened/killed pathogen or antigen", icon: "flask" },
                { title: "Immune response", subtitle: "Antibodies and memory cells produced", icon: "atom" },
                { title: "Memory retained", subtitle: "No disease caused by the vaccine", icon: "database" },
                { title: "Real pathogen", subtitle: "Rapid secondary response on exposure", icon: "check-circle" },
              ],
              { caption: "How vaccination gives long-term protection" },
            ),
            body: "Vaccines contain a weakened or killed pathogen, a toxoid, or part of a pathogen that stimulates antibody production without causing disease. The immune system produces antibodies and memory cells, so if the real pathogen later infects the body the response is rapid and effective. Vaccination has eradicated or controlled diseases such as smallpox and polio.",
          },
        ],
        keyFormulas: [
          {
            name: "Antibody",
            statement: "Y-shaped protein specific for one antigen",
          },
          {
            name: "Active immunity",
            statement:
              "Body produces own antibodies; long-lasting; memory cells",
          },
          {
            name: "Passive immunity",
            statement:
              "Ready-made antibodies transferred; immediate but short-lived",
          },
        ],
        workedExample: {
          problem:
            "Explain why a person given an injection of antibodies against tetanus is protected immediately but is not immune in the long term.",
          figure: compareTables(
            {
              title: "Injected-antibody protection",
              columns: ["Aspect", "Detail"],
              rows: [
                ["Antibodies", "Ready-made, from the injection"],
                ["Protection", "Immediate binding to toxin"],
                ["Memory cells", "None produced"],
                ["Duration", "Short — antibodies are degraded"],
              ],
            },
            {
              title: "Natural active immunity",
              columns: ["Aspect", "Detail"],
              rows: [
                ["Antibodies", "Made by the person's lymphocytes"],
                ["Protection", "Develops over days"],
                ["Memory cells", "Produced and retained"],
                ["Duration", "Long-lasting"],
              ],
            },
            { caption: "Passive protection versus active immunity" },
          ),
          solution:
            "The injected antibodies bind to the tetanus toxin immediately, giving short-term passive immunity. However, the person's own lymphocytes do not produce antibodies or memory cells, so protection fades as the injected antibodies are broken down.",
        },
      },
      questions: [
        {
          id: "biosl-u2-immunity-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is an antibody?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A type of white blood cell that engulfs pathogens",
              },
              {
                id: "b",
                text: "A Y-shaped protein that binds specifically to an antigen",
              },
              { id: "c", text: "A chemical that kills bacteria directly" },
              { id: "d", text: "A vaccine containing a weakened pathogen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Antibody",
                statement:
                  "An antibody is a Y-shaped protein produced by lymphocytes that binds specifically to an antigen on a pathogen.",
              },
            ],
            steps: [
              {
                reasoning: "Antibodies are proteins, not cells.",
                working: "\\text{protein}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They bind specifically to antigens.",
                working: "\\text{specific binding}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A Y-shaped protein that binds specifically to an antigen",
            commonErrors: ["Confusing antibodies with phagocytes or vaccines."],
          },
        },
        {
          id: "biosl-u2-immunity-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the key difference between active and passive immunity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Active immunity is acquired at birth; passive is acquired later in life",
              },
              {
                id: "b",
                text: "Active immunity works against viruses only; passive against bacteria only",
              },
              {
                id: "c",
                text: "Active immunity is permanent; passive immunity is temporary",
              },
              {
                id: "d",
                text: "Active immunity involves the body producing its own antibodies; passive involves receiving ready-made antibodies",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active vs passive immunity",
                statement:
                  "Active immunity: the body produces antibodies and memory cells. Passive immunity: ready-made antibodies are transferred; no memory cells are made.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The essential difference is who produces the antibodies.",
                working: "\\text{own vs transferred}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Active is long-lasting due to memory cells; passive is short-lived.",
                working: "\\text{memory cells}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Active: body produces antibodies; passive: receives ready-made antibodies",
            commonErrors: [
              "Saying active immunity is 'permanent' — it is long-lasting but can wane.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why does vaccination provide long-term protection against a disease?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The vaccine kills all pathogens before they can enter the body",
              },
              {
                id: "b",
                text: "The vaccine contains antibodies that circulate in the blood for years",
              },
              {
                id: "c",
                text: "The vaccine changes the body's DNA to resist the disease",
              },
              {
                id: "d",
                text: "The vaccine stimulates the production of memory cells that enable a rapid secondary response",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaccination",
                statement:
                  "Vaccines contain antigens that stimulate antibody and memory cell production without causing disease; memory cells give a faster, stronger response on re-exposure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vaccines contain antigens (weakened/killed pathogen or part of it).",
                working: "\\text{antigens}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These stimulate lymphocytes to produce antibodies and memory cells.",
                working: "\\text{memory cells}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "On re-exposure the secondary response is faster and more effective.",
                working: "\\text{secondary response}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Stimulates memory cells for a rapid secondary response",
            commonErrors: [
              "Thinking the vaccine contains antibodies — it contains antigens that stimulate their production.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A patient is bitten by a snake and is injected with antivenom containing antibodies against the snake's venom.",
          parts: [
            {
              label: "a",
              prompt:
                "State the type of immunity provided by the antivenom injection.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why this immunity is effective immediately.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the patient does not develop long-term immunity from this treatment.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Describe how a vaccine against the venom could provide longer-lasting protection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Passive vs active immunity",
                statement:
                  "Passive: ready-made antibodies transferred; immediate but short-lived. Active: body produces own antibodies and memory cells; long-lasting.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The injection provides passive immunity.",
                working: "\\text{passive immunity}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Ready-made antibodies are given rather than produced by the patient's own lymphocytes.",
                working: "\\text{ready-made antibodies}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The antibodies are already present and bind to the venom immediately.",
                working: "\\text{immediate binding}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "No time is needed for the immune system to respond.",
                working: "\\text{no lag time}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The patient's own lymphocytes do not produce antibodies or memory cells.",
                working: "\\text{no memory cells}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The injected antibodies are eventually broken down, so protection fades.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A vaccine containing venom antigens would stimulate the patient's own antibody and memory cell production.",
                working: "\\text{active immunity}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Memory cells would enable a rapid, strong response to future venom exposure.",
                working: "\\text{memory cells}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) passive immunity (b) antibodies already present bind immediately (c) no memory cells produced; antibodies break down (d) vaccine → active immunity → memory cells → rapid secondary response",
            commonErrors: [
              "In (a), calling it active immunity — receiving antibodies is passive.",
              "In (d), not mentioning memory cells as the basis of long-term protection.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-immunity-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is an antigen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A vaccine containing a weakened pathogen" },
              { id: "b", text: "A Y-shaped protein that binds to pathogens" },
              { id: "c", text: "A type of white blood cell" },
              {
                id: "d",
                text: "A molecule on a pathogen that triggers an immune response",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Antigen",
                statement:
                  "An antigen is a molecule, usually on a pathogen's surface, that is recognised by the immune system and triggers antibody production.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Antigens are the molecules recognised by lymphocytes.",
                working: "\\text{recognised molecule}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Antibodies are proteins; lymphocytes are cells; vaccines contain antigens but are not antigens themselves.",
                working: "\\text{definitions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** A molecule on a pathogen that triggers an immune response",
            commonErrors: ["Confusing antigens with antibodies."],
          },
        },
        {
          id: "biosl-u2-immunity-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which cells produce antibodies during an immune response?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Red blood cells" },
              { id: "b", text: "Neutrophils" },
              { id: "c", text: "Platelets" },
              { id: "d", text: "Lymphocytes" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lymphocytes",
                statement:
                  "Lymphocytes are white blood cells that recognise antigens and produce antibodies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lymphocytes are the antibody-producing white blood cells.",
                working: "\\text{lymphocytes}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Red blood cells transport oxygen and platelets are involved in clotting.",
                working: "\\text{other cells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Lymphocytes",
            commonErrors: [
              "Choosing phagocytes — they engulf pathogens but do not produce antibodies.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the main role of memory cells after an infection or vaccination?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They enable a faster and stronger response on re-exposure",
              },
              { id: "b", text: "They engulf pathogens directly" },
              { id: "c", text: "They transport antibodies around the body" },
              { id: "d", text: "They destroy red blood cells" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Immunological memory",
                statement:
                  "Memory cells persist after exposure and allow a rapid secondary immune response when the same antigen is encountered again.",
              },
            ],
            steps: [
              {
                reasoning: "Memory cells 'remember' the antigen.",
                working: "\\text{immunological memory}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This produces a faster, stronger antibody response on re-exposure.",
                working: "\\text{secondary response}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Faster and stronger response on re-exposure",
            commonErrors: [
              "Thinking memory cells directly destroy pathogens — they enable lymphocytes to respond faster.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Which statement about vaccines is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Vaccines change the DNA sequence of lymphocytes permanently",
              },
              {
                id: "b",
                text: "Vaccines always contain living pathogens that cause the full disease",
              },
              {
                id: "c",
                text: "Vaccines contain ready-made antibodies that provide passive immunity",
              },
              {
                id: "d",
                text: "Vaccines contain antigens that stimulate the body to produce its own antibodies and memory cells",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaccination",
                statement:
                  "Vaccines contain weakened, killed or partial antigens that stimulate active immunity without causing disease.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vaccines contain antigens, not ready-made antibodies.",
                working: "\\text{antigens}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They stimulate antibody and memory cell production, giving active immunity.",
                working: "\\text{active immunity}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Vaccines contain antigens that stimulate antibody and memory cell production",
            commonErrors: [
              "Confusing vaccines with antibody injections — injections of antibodies are passive immunity.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "A blood sample contains 8 000 white blood cells per mm³. If 25% are lymphocytes and 15% are monocytes, calculate the number of lymphocytes and the number of monocytes in the sample.",
          figure: acctTable(
            ["White blood cell type", "Percentage", "Number per mm³"],
            [
              ["Lymphocytes", "$25\\%$", "$0.25 \\times 8000 = 2000$"],
              ["Monocytes", "$15\\%$", "$0.15 \\times 8000 = 1200$"],
              ["Total", "$40\\%$ accounted", "$8000$ total"],
            ],
            { caption: "White blood cell counts in the sample" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Lymphocytes", answer: 2000 },
              { label: "Monocytes", answer: 1200 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "White blood cells",
                statement:
                  "Lymphocytes produce antibodies; monocytes are phagocytic white blood cells. Their numbers can be calculated from percentages of the total.",
              },
            ],
            steps: [
              {
                reasoning: "Lymphocytes = 25% of 8 000.",
                working: "0.25 \\times 8000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 2 000 lymphocytes.",
                working: "2000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Monocytes = 15% of 8 000.",
                working: "0.15 \\times 8000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 1 200 monocytes.",
                working: "1200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 000 lymphocytes; 1 200 monocytes",
            commonErrors: [
              "Adding the percentages before multiplying — each cell type is calculated separately.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "In an antibody titre test, a serum sample is positive at a 1/64 dilution but negative at a 1/128 dilution. State the antibody titre and the fold difference between the highest positive dilution and the lowest negative dilution.",
          response: {
            type: "numeric",
            parts: [
              { label: "Antibody titre", answer: 64 },
              { label: "Fold difference", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Antibody titre",
                statement:
                  "The titre is the highest dilution of serum that still gives a positive antibody test.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The highest positive dilution is 1/64, so the titre is 64.",
                working: "64",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The next dilution tested is 1/128.",
                working: "128",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "128 ÷ 64 = 2, a twofold difference.",
                working: "128/64",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Titre = 64; fold difference = 2",
            commonErrors: [
              "Reporting 128 as the titre — that dilution was negative.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "In a town of 1 000 people, 30% are vaccinated against a disease. The infection rate is 5% among vaccinated people and 20% among unvaccinated people. Calculate the number of infected vaccinated people, the number of infected unvaccinated people and the total number infected.",
          response: {
            type: "numeric",
            parts: [
              { label: "Infected vaccinated people", answer: 15 },
              { label: "Infected unvaccinated people", answer: 140 },
              { label: "Total infected", answer: 155 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaccine efficacy data",
                statement:
                  "Expected cases in each group = number in group × infection rate; total cases are the sum of group cases.",
              },
            ],
            steps: [
              {
                reasoning: "Vaccinated people = 30% of 1 000 = 300.",
                working: "0.30 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Infected vaccinated = 5% of 300 = 15.",
                working: "0.05 \\times 300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Unvaccinated people = 700.",
                working: "1000-300",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Infected unvaccinated = 20% of 700 = 140.",
                working: "0.20 \\times 700",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total infected = 15 + 140 = 155.",
                working: "15+140",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "15 infected vaccinated; 140 infected unvaccinated; 155 total",
            commonErrors: [
              "Applying 20% to the whole population instead of only the unvaccinated group.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A patient receives an injection of antibodies with an initial concentration of 1000 units/mL. The antibodies have a half-life of 21 days. Calculate the number of half-lives elapsed after 63 days and the antibody concentration at that time.",
          figure: graphFigure({
            x: [0, 63],
            y: [0, 1100],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1000],
                  [21, 500],
                  [42, 250],
                  [63, 125],
                ],
                label: "Antibody concentration (units/mL)",
              },
            ],
            caption: "Antibody concentration halves every 21 days",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Half-lives elapsed", answer: 3 },
              { label: "Antibody concentration (units/mL)", answer: 125 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Passive immunity",
                statement:
                  "Injected antibodies are not replaced by the body's own production and are gradually broken down, so passive immunity is short-lived.",
              },
            ],
            steps: [
              {
                reasoning: "Half-lives = 63 ÷ 21 = 3.",
                working: "63/21",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After 3 half-lives the concentration is 1000 ÷ 2³.",
                working: "1000/2^{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The concentration is 125 units/mL.",
                working: "125",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 half-lives; 125 units/mL",
            commonErrors: [
              "Dividing by 2 only once instead of for each half-life.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Each antibody molecule has two antigen-binding sites. A sample contains $5.0 \\times 10^{6}$ antibody molecules. Calculate the total number of antigen-binding sites.",
          response: {
            type: "numeric",
            parts: [{ label: "Antigen-binding sites", answer: 10000000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Antibody structure",
                statement:
                  "An antibody is Y-shaped and has two variable antigen-binding sites.",
              },
            ],
            steps: [
              {
                reasoning: "Total binding sites = antibody molecules × 2.",
                working: "2 \\times 5.0 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The total is 1.0 × 10⁷ binding sites.",
                working: "1.0 \\times 10^{7}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 000 000",
            commonErrors: [
              "Using one binding site per antibody instead of two.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "In a vaccine trial, the disease attack rate is 15% in unvaccinated people and 3% in vaccinated people. Calculate the vaccine efficacy and the number of cases prevented per 1 000 vaccinated people compared with an unvaccinated group of the same size.",
          figure: acctTable(
            ["Group", "Attack rate", "Cases per 1000"],
            [
              ["Unvaccinated", "$15\\%$", "$150$"],
              ["Vaccinated", "$3\\%$", "$30$"],
              ["Cases prevented", "$12\\%$ difference", "$120$"],
            ],
            { caption: "Attack rates and cases per 1000 in the vaccine trial" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Vaccine efficacy (%)", answer: 80, unit: "%" },
              { label: "Cases prevented per 1000 vaccinated", answer: 120 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaccine efficacy",
                statement:
                  "Efficacy compares attack rates: (unvaccinated rate - vaccinated rate) ÷ unvaccinated rate × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "Efficacy = (15 - 3) ÷ 15 × 100%.",
                working: "(15-3)/15 \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vaccine efficacy = 80%.",
                working: "80\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Difference in attack rate = 15% - 3% = 12% = 120 cases per 1 000.",
                working: "(0.15-0.03) \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "120 cases are prevented per 1 000 vaccinated people.",
                working: "120",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "80% efficacy; 120 cases prevented per 1 000 vaccinated",
            commonErrors: [
              "Calculating efficacy as 3 ÷ 15 instead of comparing the reduction from 15%.",
            ],
          },
        },
        {
          id: "biosl-u2-immunity-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A newborn baby receives antibodies from the mother during pregnancy and is later given a vaccine against the same disease.",
          parts: [
            {
              label: "a",
              prompt:
                "Classify the immunity provided by the maternal antibodies.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why this protection is effective immediately after birth.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why maternal antibodies do not provide long-term immunity.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how vaccination provides longer-lasting protection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active and passive immunity",
                statement:
                  "Passive immunity uses ready-made antibodies and is immediate but short-lived; active immunity stimulates the body's own antibodies and memory cells.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The maternal antibodies give passive immunity.",
                working: "\\text{passive immunity}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "The antibodies were produced by another individual and transferred to the baby.",
                working: "\\text{transferred antibodies}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The antibodies are already present in the baby's blood.",
                working: "\\text{already present}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They can bind antigen immediately without waiting for an immune response.",
                working: "\\text{immediate binding}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The baby's lymphocytes do not produce these antibodies or memory cells.",
                working: "\\text{no memory cells}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The transferred antibodies are eventually broken down, so protection fades.",
                working: "\\text{antibodies degrade}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The vaccine contains antigens that stimulate the baby's own lymphocytes.",
                working: "\\text{active immunity}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Memory cells produced give a faster, stronger response on future exposure.",
                working: "\\text{memory cells}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) passive immunity (b) antibodies already present bind immediately (c) no memory cells and antibodies degrade (d) vaccine stimulates active immunity and memory cells",
            commonErrors: [
              "Calling maternal antibodies active immunity — the baby did not produce them.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u2-immunity-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A pathogen enters the body of a person who has never been exposed to it before.",
          parts: [
            {
              label: "a",
              prompt: "Explain how the immune system recognises the pathogen.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the role of antibodies in destroying the pathogen.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how memory cells provide protection against a second infection.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Describe how vaccination uses the same principle to prevent disease.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Immune response",
                statement:
                  "Antigens on pathogens are recognised by lymphocytes, which produce specific antibodies and memory cells; vaccination stimulates the same response without disease.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pathogens carry surface antigens.",
                working: "\\text{surface antigens}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Lymphocytes recognise the specific antigen and are activated.",
                working: "\\text{lymphocyte activation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Antibodies bind specifically to the antigen on the pathogen.",
                working: "\\text{specific binding}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This marks the pathogen for destruction by phagocytes or other defence mechanisms.",
                working: "\\text{marked for destruction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Memory cells remain after the first response.",
                working: "\\text{memory cells}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "On re-exposure they trigger a faster, stronger secondary response.",
                working: "\\text{secondary response}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Vaccines contain antigens that stimulate antibody and memory cell production without causing disease.",
                working: "\\text{vaccine antigens}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "If the real pathogen later enters, the secondary response is rapid and effective.",
                working: "\\text{rapid response}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) antigens recognised by lymphocytes (b) antibodies bind antigen and mark pathogen for destruction (c) memory cells give faster secondary response (d) vaccine antigens create memory without disease",
            commonErrors: [
              "Saying antibodies kill pathogens directly — they mark them for destruction by other cells.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u2-immunity-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows an antibody molecule binding to an antigen on a pathogen's surface. The antibody has two identical antigen-binding sites at the tips of its Y shape.",
          figure: ibBioSlAntibodyFigure(
            "Antibody — variable antigen-binding sites at the tips of the Y",
          ),
          parts: [
            {
              label: "a",
              prompt:
                "Explain why an antibody is specific for one antigen and how its two binding sites affect its function.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how antibody binding leads to destruction of the pathogen and how memory cells prevent a second infection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Antibody specificity",
                statement:
                  "The variable regions at the tips of the Y-shaped antibody have a shape complementary to one particular antigen; the two identical binding sites allow one antibody to bind two antigen molecules or cross-link pathogens.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The variable region's shape is complementary to a specific antigen, giving lock-and-key specificity.",
                working: "\\text{complementary variable region}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Two binding sites let one antibody bind two antigens, cross-linking pathogens and improving agglutination.",
                working: "2 \\times \\text{binding sites}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Bound antibodies mark the pathogen for destruction by phagocytes or trigger complement-mediated lysis.",
                working: "\\text{opsinisation / complement}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Memory B and T cells persist and mount a faster, stronger secondary response on re-exposure.",
                working: "\\text{memory cells} \\to \\text{secondary response}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) variable region complementary to one antigen; two sites allow cross-linking (b) antibodies mark pathogen for phagocytosis/complement; memory cells give a rapid secondary response",
            commonErrors: [
              "Saying antibodies kill pathogens directly — they mark them for destruction by other defence cells.",
              "Claiming each binding site recognises a different antigen — both sites are identical.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
      ],
    },
  ],
};
