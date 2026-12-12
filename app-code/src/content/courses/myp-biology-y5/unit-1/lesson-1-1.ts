import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lesson11: Lesson = {
  id: "mypb5-u1-lesson-1-1",
  code: "1-1",
  title: "DNA Structure, Replication and Protein Synthesis",
  goal: "I CAN describe the structure of DNA, explain semi-conservative replication, and outline transcription and translation in protein synthesis.",
  standards: [
    "Key concept: Form",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "DNA",
      definition:
        "Deoxyribonucleic acid; double-helix molecule carrying genetic instructions as a sequence of bases.",
    },
    {
      term: "Nucleotide",
      definition:
        "The monomer of DNA: a phosphate group, deoxyribose sugar and one of four bases (A, T, C, G).",
    },
    {
      term: "Base pairing",
      definition:
        "Complementary pairing in DNA: adenine with thymine (two hydrogen bonds) and guanine with cytosine (three hydrogen bonds).",
    },
    {
      term: "Semi-conservative replication",
      definition:
        "Each new DNA molecule contains one original strand and one newly synthesised strand.",
    },
    {
      term: "Transcription",
      definition:
        "Copying a section of DNA into messenger RNA (mRNA) in the nucleus.",
    },
    {
      term: "Translation",
      definition:
        "Decoding mRNA at a ribosome to assemble a polypeptide chain using amino acids carried by tRNA.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u1-dna-structure",
      title: "DNA structure and replication",
      skill:
        "Describe the double helix, base pairing rules, and explain semi-conservative replication with the role of enzymes.",
      lesson: {
        sections: [
          {
            heading: "The double helix",
            figure: labeledFigure(
              { width: 640, height: 340 },
              [
                {
                  t: "path",
                  d: "M 40 110 Q 160 30 320 110 T 600 110",
                  fill: "none",
                  stroke: "#7c3aed",
                  strokeWidth: 6,
                },
                {
                  t: "path",
                  d: "M 40 250 Q 160 330 320 250 T 600 250",
                  fill: "none",
                  stroke: "#0e7490",
                  strokeWidth: 6,
                },
                {
                  t: "line",
                  x1: 40,
                  y1: 110,
                  x2: 40,
                  y2: 250,
                  stroke: "#94a3b8",
                  strokeWidth: 2,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 70,
                  x2: 160,
                  y2: 230,
                  stroke: "#94a3b8",
                  strokeWidth: 2,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 320,
                  y1: 110,
                  x2: 320,
                  y2: 250,
                  stroke: "#94a3b8",
                  strokeWidth: 2,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 480,
                  y1: 150,
                  x2: 480,
                  y2: 310,
                  stroke: "#94a3b8",
                  strokeWidth: 2,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 600,
                  y1: 110,
                  x2: 600,
                  y2: 250,
                  stroke: "#94a3b8",
                  strokeWidth: 2,
                  dashed: true,
                },
              ],
              [
                {
                  text: "Sugar–phosphate backbone",
                  at: [30, 55],
                  target: [150, 60],
                },
                { text: "Base pair", at: [335, 175], target: [320, 180] },
                {
                  text: "Hydrogen bonds",
                  at: [520, 305],
                  target: [480, 240],
                  anchor: "end",
                },
              ],
              { caption: "DNA double helix — base pairs form the rungs" },
            ),
            body: "DNA is a **double helix**: two antiparallel strands of nucleotides joined by hydrogen bonds between complementary bases — **A pairs with T**, **C pairs with G**. The sugar-phosphate backbones form the outside of the helix; the base pairs form the 'rungs'. The sequence of bases along a strand carries the genetic code.",
          },
          {
            heading: "Replication",
            figure: processFigure(
              [
                {
                  title: "Unwind",
                  subtitle: "DNA helicase separates the two strands",
                  icon: "dna",
                },
                {
                  title: "Synthesise",
                  subtitle:
                    "DNA polymerase adds complementary nucleotides to each strand",
                  icon: "repeat",
                },
                {
                  title: "Two hybrids",
                  subtitle: "Each molecule keeps one old and one new strand",
                  icon: "git-branch",
                },
              ],
              { layout: "cycle", loop: true, caption: "Semi-conservative replication" },
            ),
            body: "Before cell division, **DNA helicase** unwinds and unzips the helix at the replication fork; **DNA polymerase** adds complementary nucleotides to each exposed strand, using free nucleotides in the nucleus. Because each new molecule keeps one original strand, replication is **semi-conservative**.",
          },
          {
            heading: "Evidence and errors",
            figure: compareTables(
              {
                title: "Conservative",
                columns: ["After 1 round", "After 2 rounds"],
                rows: [
                  [
                    "One all-heavy and one all-light molecule",
                    "Two pure populations remain",
                  ],
                ],
              },
              {
                title: "Semi-conservative",
                columns: ["After 1 round", "After 2 rounds"],
                rows: [
                  ["All hybrid heavy–light", "Half hybrid, half light–light"],
                ],
              },
              {
                caption:
                  "Predicted DNA compositions for each replication model",
              },
            ),
            body: "The Meselson and Stahl experiment (density-gradient centrifugation of ${}^{15}N$ and ${}^{14}N$ DNA) demonstrated semi-conservative replication. Errors in base pairing are corrected by proofreading, but uncorrected mutations can change the genetic code and cause disease such as cystic fibrosis.",
          },
        ],
        keyFormulas: [
          {
            name: "Base pairing",
            statement:
              "A–T and C–G; A and T share two hydrogen bonds, C and G share three",
          },
          {
            name: "Complementary strand",
            statement: "Each base's partner: A→T, T→A, C→G, G→C",
          },
          {
            name: "Replication mode",
            statement:
              "Semi-conservative: one old strand + one new strand per molecule",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["5′ base", "A", "T", "G", "C", "C", "G"],
            [["3′ partner", "T", "A", "C", "G", "G", "C"]],
            { caption: "Complementary strand built by base pairing" },
          ),
          problem:
            "A DNA strand has the base sequence 5′-ATGCCG-3′. Write the complementary strand.",
          solution:
            "Apply base pairing rules: A→T, T→A, G→C, C→G, C→G, G→C, giving 3′-TACGGC-5′ (antiparallel).",
        },
      },
      questions: [
        {
          id: "mypb5-u1-dna-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which base pairs with adenine in DNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Uracil" },
              { id: "b", text: "Cytosine" },
              { id: "c", text: "Thymine" },
              { id: "d", text: "Guanine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing",
                statement:
                  "Adenine pairs with thymine; guanine pairs with cytosine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A pairs with T in DNA (uracil appears only in RNA).",
                working: "A\\text{–}T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Thymine",
            commonErrors: [
              "Choosing uracil — that pairs with adenine in RNA, not DNA.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u1-dna-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the role of DNA polymerase during replication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It adds complementary nucleotides to form new strands",
              },
              { id: "b", text: "It cuts DNA at specific sequences" },
              { id: "c", text: "It unwinds and unzips the double helix" },
              {
                id: "d",
                text: "It joins the two DNA strands with hydrogen bonds",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA polymerase",
                statement:
                  "Enzyme that synthesises new DNA strands by adding complementary nucleotides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "DNA polymerase catalyses the addition of free nucleotides to the growing strand.",
                working: "\\text{polymerase adds nucleotides}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the function clearly.",
                working: "\\text{new strand synthesis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It adds complementary nucleotides to form new strands",
            commonErrors: [
              "Confusing DNA polymerase with DNA helicase, which unwinds the helix.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-dna-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A DNA molecule is labelled with heavy nitrogen (${}^{15}N$) for many generations, then transferred to light nitrogen (${}^{14}N$) for one round of replication. What is the composition of the DNA after one round?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Half heavy–heavy, half light–light" },
              { id: "b", text: "All heavy DNA" },
              { id: "c", text: "All hybrid (heavy–light) DNA" },
              { id: "d", text: "All light DNA" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Semi-conservative replication",
                statement:
                  "Each new molecule keeps one parental strand and gains one new strand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each original ${}^{15}N$ strand is conserved as a template.",
                working: "{}^{15}N\\text{ template}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "New strands are built from ${}^{14}N$ nucleotides.",
                working: "{}^{14}N\\text{ new strand}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Every molecule therefore contains one heavy and one light strand.",
                working: "\\text{hybrid DNA}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "All hybrid (heavy–light) DNA",
            commonErrors: [
              "Choosing half heavy–heavy — that would result from conservative replication.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-dna-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student investigates DNA replication using bacteria grown in a medium containing the nucleotide analogue bromodeoxyuridine (BrdU), which is incorporated into newly synthesised DNA.",
          parts: [
            {
              label: "a",
              prompt: "State the hypothesis being tested.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Identify the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how you would stain or detect which DNA strands contain BrdU.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how this experiment provides evidence for semi-conservative replication.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Replication",
                statement:
                  "Semi-conservative replication produces hybrid molecules after one round.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A testable prediction: newly synthesised DNA strands will incorporate BrdU while original strands will not.",
                working: "\\text{BrdU in new DNA}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning:
                  "Hypothesis stated as a prediction linking replication to BrdU uptake.",
                working: "\\text{new strands labelled}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Independent variable: presence/absence (or timing) of BrdU in the medium.",
                working: "\\text{IV: BrdU}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Dependent variable: location/amount of BrdU label in daughter DNA strands.",
                working: "\\text{DV: BrdU pattern}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use an antibody or fluorescent tag specific to BrdU, or autoradiography with a radioactive analogue.",
                working: "\\text{BrdU antibody stain}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Compare labelled vs unlabelled strands after one and two rounds of replication.",
                working: "\\text{strand pattern}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "After one round every molecule shows one labelled and one unlabelled strand — the hallmark of semi-conservative replication.",
                working: "\\text{one old, one new}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Conservative or dispersive models would give different label patterns.",
                working: "\\text{rules out other models}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Hypothesis predicts BrdU in new strands only; IV = BrdU exposure, DV = strand labelling; detect with anti-BrdU antibody; one labelled + one unlabelled strand per molecule proves semi-conservative replication",
            commonErrors: [
              "In (b), naming temperature or time as the independent variable rather than BrdU exposure.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), M1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-dna-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many hydrogen bonds join a guanine–cytosine base pair?",
          response: {
            type: "numeric",
            parts: [{ label: "Hydrogen bonds", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Base pairing",
                statement:
                  "Guanine pairs with cytosine by three hydrogen bonds; adenine pairs with thymine by two.",
              },
            ],
            steps: [
              {
                reasoning: "A G–C pair has three hydrogen bonds.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 hydrogen bonds",
          },
        },
        {
          id: "mypb5-u1-dna-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A DNA strand has the sequence 5′-ATGCCG-3′. Calculate the number of base pairs and hydrogen bonds in the double-stranded region.",
          figure: acctTable(
            ["Base pair", "A–T", "T–A", "G–C", "C–G", "C–G", "G–C"],
            [["H bonds", "2", "2", "3", "3", "3", "3"]],
            { caption: "The six base pairs in 5′-ATGCCG-3′" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Base pairs", answer: 6 },
              { label: "Hydrogen bonds", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Base-pair bonds",
                statement:
                  "A–T contributes 2 hydrogen bonds and C–G contributes 3.",
              },
            ],
            steps: [
              {
                reasoning: "Six nucleotides form six complementary base pairs.",
                working: "6\\text{ pairs}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pairs are A–T, T–A, G–C, C–G, C–G and G–C, giving $2+2+3+3+3+3=16$ hydrogen bonds.",
                working: "2+2+3+3+3+3=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 base pairs and 16 hydrogen bonds",
          },
        },
        {
          id: "mypb5-u1-dna-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A cell is about to divide and must copy its DNA.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the roles of DNA helicase and DNA polymerase during replication.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the process is called semi-conservative.",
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
                  "Each daughter molecule retains one parental strand and receives one newly synthesised strand.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "DNA helicase unwinds and separates the two strands at the replication fork.",
                working: "helicase\\text{ unwinds}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "DNA polymerase adds complementary nucleotides to each exposed template strand.",
                working: "polymerase\\text{ synthesises}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "One original strand is conserved in every new molecule.",
                working: "1\\text{ old strand}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The second strand is newly made, so the process is only half conservative.",
                working: "1\\text{ new strand}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Helicase unwinds DNA; polymerase synthesises complementary strands; each molecule keeps one old and one new strand.",
          },
        },
        {
          id: "mypb5-u1-dna-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In a DNA sample, adenine makes up 14% of all bases. Calculate the percentages of thymine and of guanine plus cytosine.",
          figure: acctTable(
            ["Base", "Adenine", "Thymine", "Guanine", "Cytosine"],
            [["% of bases", "14", "14", "36", "36"]],
            { caption: "Chargaff's rule: A = T and G = C" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Thymine (%)", answer: 14 },
              { label: "Guanine plus cytosine (%)", answer: 72 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chargaff pairing",
                statement: "A equals T and G equals C in double-stranded DNA.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adenine pairs only with thymine, so thymine is also 14%.",
                working: "T=A=14\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The remaining bases are $100-14-14=72\\%$, shared equally by G and C.",
                working: "G+C=72\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Thymine = 14%; guanine + cytosine = 72%",
          },
        },
        {
          id: "mypb5-u1-dna-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Heavy ${}^{15}N$ DNA is transferred to ${}^{14}N$ medium. What is the composition after two rounds of semi-conservative replication?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "One quarter heavy–light and three quarters light–light",
              },
              { id: "b", text: "All heavy–heavy DNA" },
              { id: "c", text: "Half heavy–light and half light–light" },
              { id: "d", text: "All light–light DNA" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Replication generations",
                statement:
                  "After one round all molecules are hybrid; after two rounds half are hybrid and half are light–light.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The first round makes hybrid molecules; the second produces light–light daughters from hybrid templates.",
                working: "2\\text{ rounds} \\to \\tfrac12\\text{ hybrid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Half heavy–light and half light–light",
          },
        },
        {
          id: "mypb5-u1-dna-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A DNA molecule contains only guanine–cytosine base pairs and has 500 base pairs. Calculate the total number of nucleotides and hydrogen bonds.",
          response: {
            type: "numeric",
            parts: [
              { label: "Nucleotides", answer: 1000 },
              { label: "Hydrogen bonds", answer: 1500 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "DNA composition",
                statement:
                  "Each base pair has two nucleotides; each G–C pair has three hydrogen bonds.",
              },
            ],
            steps: [
              {
                reasoning: "Two nucleotides are present per base pair.",
                working: "2\\times500=1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Every G–C pair contributes three hydrogen bonds.",
                working: "3\\times500=1500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1000 nucleotides and 1500 hydrogen bonds",
          },
        },
        {
          id: "mypb5-u1-dna-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Scientists compare models of DNA replication using labelled strands.",
          parts: [
            {
              label: "a",
              prompt: "State one prediction of conservative replication.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State one prediction of semi-conservative replication.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Replication models",
                statement:
                  "Conservative replication keeps both old strands together; semi-conservative makes one old–new molecule per template.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Conservative replication predicts one completely old double helix and one completely new double helix.",
                working: "old+old \\;\\&\\; new+new",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The two products would not each contain one parental strand.",
                working: "no hybrid strands",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Semi-conservative replication predicts every molecule has one old and one new strand.",
                working: "old+new",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "After one generation all products would be hybrid molecules.",
                working: "all\\text{ hybrid}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Conservative gives intact old and new molecules; semi-conservative gives hybrid old–new molecules.",
          },
        },
        {
          id: "mypb5-u1-dna-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which observation after two replication rounds best supports semi-conservative replication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All molecules are heavy–light" },
              { id: "b", text: "No label is found in any strand" },
              {
                id: "c",
                text: "Half the molecules are hybrid and half are light–light",
              },
              { id: "d", text: "All DNA is light–light" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Meselson–Stahl prediction",
                statement:
                  "Semi-conservative replication gives 1/2 hybrid and 1/2 light–light molecules after two rounds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The expected second-generation ratio distinguishes semi-conservative from conservative or dispersive models.",
                working: "\\tfrac12\\text{ hybrid}+\\tfrac12\\text{ light}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Half hybrid and half light–light",
          },
        },
        {
          id: "mypb5-u1-dna-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A single DNA strand has the sequence 5′-ACGT-3′. Calculate the number of nucleotides and phosphodiester bonds in that strand.",
          response: {
            type: "numeric",
            parts: [
              { label: "Nucleotides", answer: 4 },
              { label: "Phosphodiester bonds", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA backbone",
                statement:
                  "Adjacent nucleotides are joined by phosphodiester bonds linking sugar and phosphate groups.",
              },
            ],
            steps: [
              {
                reasoning: "The sequence ACGT contains four nucleotides.",
                working: "A+C+G+T=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Four nucleotides are joined by three phosphodiester bonds.",
                working: "4-1=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 nucleotides and 3 phosphodiester bonds",
          },
        },
        {
          id: "mypb5-u1-dna-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which enzyme unwinds the DNA double helix during replication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA polymerase" },
              { id: "b", text: "RNA polymerase" },
              { id: "c", text: "DNA helicase" },
              { id: "d", text: "DNA ligase" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "DNA helicase",
                statement:
                  "Enzyme that unwinds and separates the two DNA strands at the replication fork.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Helicase breaks the hydrogen bonds between base pairs.",
                working: "helicase\\text{ unwinds}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** DNA helicase",
          },
        },
        {
          id: "mypb5-u1-dna-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the most likely effect of an uncorrected point mutation in a gene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It prevents all transcription" },
              { id: "b", text: "It always destroys the chromosome" },
              { id: "c", text: "It always has no effect" },
              {
                id: "d",
                text: "It can change the amino-acid sequence and alter protein function",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gene mutation",
                statement:
                  "A base change may alter a codon and therefore the protein produced.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only some mutations are silent or neutral, but a missense mutation can change protein structure and function.",
                working: "codon\\to\\text{amino acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** It can change the amino-acid sequence and alter protein function",
          },
        },
        {
          id: "mypb5-u1-dna-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What did Meselson and Stahl use to distinguish heavy, light and hybrid DNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Light microscopy" },
              { id: "b", text: "Gel electrophoresis" },
              { id: "c", text: "Density-gradient centrifugation" },
              { id: "d", text: "Antibiotic selection" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Density gradient",
                statement:
                  "Centrifugation separates DNA bands according to density, revealing ${}^{15}N$ and ${}^{14}N$ content.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The different nitrogen isotopes give DNA different densities that separate into bands.",
                working: "density\\text{ bands}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Density-gradient centrifugation",
          },
        },
      ],
    },
    {
      id: "mypb5-u1-protein-synthesis",
      title: "Transcription and translation",
      skill:
        "Describe how mRNA is transcribed from DNA and how ribosomes translate codons into a polypeptide chain.",
      lesson: {
        sections: [
          {
            heading: "Transcription",
            figure: processFigure(
              [
                {
                  title: "Bind",
                  subtitle: "RNA polymerase binds the gene's promoter",
                  icon: "dna",
                },
                {
                  title: "Copy",
                  subtitle: "mRNA built by complementary base pairing",
                  icon: "repeat",
                },
                {
                  title: "Export",
                  subtitle: "mRNA leaves the nucleus for the ribosome",
                  icon: "arrow-right",
                },
              ],
              { caption: "Transcription in the nucleus" },
            ),
            body: "In the **nucleus**, **RNA polymerase** binds to a gene's promoter and builds a strand of **messenger RNA (mRNA)** by complementary base pairing (A–U, T–A, C–G, G–C). Only one DNA strand is used as the template. The mRNA is edited and exported to the cytoplasm.",
          },
          {
            heading: "Translation",
            figure: processFigure(
              [
                {
                  title: "Codon read",
                  subtitle: "Ribosome reads mRNA three bases at a time",
                  icon: "book-open",
                },
                {
                  title: "tRNA delivers",
                  subtitle:
                    "Anticodon pairs with the codon; amino acid is added",
                  icon: "dna",
                },
                {
                  title: "Chain released",
                  subtitle: "AUG starts; a stop codon ends translation",
                  icon: "check-circle",
                },
              ],
              { caption: "Translation at the ribosome" },
            ),
            body: "At a **ribosome**, mRNA codons (three-base groups) are read three at a time. **Transfer RNA (tRNA)** molecules carry specific amino acids and have an anticodon that base-pairs with each codon. The start codon **AUG** codes for methionine and begins the chain; **stop codons** (UAA, UAG, UGA) end it. The polypeptide then folds into a functional protein.",
          },
          {
            heading: "Gene expression and mutations",
            figure: acctTable(
              ["Codon type", "Examples", "Result"],
              [
                ["Start", "AUG", "Methionine; begins the chain"],
                ["Sense", "GAG, GUG", "Code for amino acids"],
                ["Stop", "UAA, UAG, UGA", "End translation"],
              ],
              { caption: "Codon types in the genetic code" },
            ),
            body: "The flow DNA → mRNA → protein is the **central dogma**. A point mutation (e.g. sickle-cell anaemia, caused by a single base change in the haemoglobin gene) can alter one amino acid and change the protein's shape and function. Genes are switched on/off by regulatory sequences, explaining why different cell types express different genes.",
          },
        ],
        keyFormulas: [
          {
            name: "Codon",
            statement: "Three mRNA bases code for one amino acid",
          },
          {
            name: "Start codon",
            statement: "AUG = methionine; stop codons UAA, UAG, UGA",
          },
          {
            name: "Central dogma",
            statement: "DNA →(transcription)→ mRNA →(translation)→ protein",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["Codon", "AUG", "CCG", "UAA"],
            [["Meaning", "Start (Met)", "Proline", "Stop"]],
            { caption: "Reading the mRNA strand 5′-AUGCCGUAA-3′" },
          ),
          problem:
            "An mRNA strand reads 5′-AUGCCGUAA-3′. How many amino acids are coded, and where does translation stop?",
          solution:
            "Codons are AUG-CCG-UAA: three codons. AUG starts the chain (methionine), CCG codes for proline, and UAA is a stop codon, so two amino acids are incorporated.",
        },
      },
      questions: [
        {
          id: "mypb5-u1-synth-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which RNA base pairs with adenine during transcription?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Thymine" },
              { id: "b", text: "Guanine" },
              { id: "c", text: "Uracil" },
              { id: "d", text: "Cytosine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "RNA base pairing",
                statement:
                  "In RNA, uracil replaces thymine and pairs with adenine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Transcription builds mRNA using A–U, T–A, C–G, G–C pairing.",
                working: "A\\text{–}U",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Uracil",
            commonErrors: [
              "Choosing thymine — thymine is a DNA base, not an RNA base.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u1-synth-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the function of transfer RNA (tRNA) during translation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It carries the genetic code out of the nucleus",
              },
              { id: "b", text: "It reads the DNA template strand" },
              {
                id: "c",
                text: "It carries a specific amino acid and recognises a codon via its anticodon",
              },
              { id: "d", text: "It joins the two DNA strands together" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "tRNA",
                statement:
                  "Adaptor molecule carrying one amino acid; anticodon base-pairs with the mRNA codon.",
              },
            ],
            steps: [
              {
                reasoning: "tRNA delivers amino acids to the ribosome.",
                working: "\\text{amino acid carrier}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Its anticodon matches the mRNA codon.",
                working: "\\text{anticodon–codon}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It carries a specific amino acid and recognises a codon via its anticodon",
            commonErrors: [
              "Confusing tRNA with mRNA, which carries the code rather than amino acids.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u1-synth-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A mutation changes a codon in the haemoglobin gene from GAG to GUG. What is the most likely consequence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No change — all mutations are silent" },
              { id: "b", text: "The entire chromosome is lost" },
              { id: "c", text: "Transcription stops completely" },
              {
                id: "d",
                text: "A different amino acid is incorporated, altering the protein (sickle-cell anaemia)",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Point mutation",
                statement:
                  "A single base change can alter an amino acid and therefore protein structure and function.",
              },
            ],
            steps: [
              {
                reasoning:
                  "GAG and GUG code for different amino acids (glutamic acid vs valine).",
                working: "GAG\\to GUG",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A different amino acid changes the polypeptide and can deform haemoglobin.",
                working: "\\text{protein shape change}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This is the basis of sickle-cell anaemia.",
                working: "\\text{sickle-cell}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A different amino acid is incorporated, altering the protein",
            commonErrors: [
              "Assuming every base change stops protein synthesis — only nonsense mutations do that.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u1-synth-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Bacteria are engineered to produce human insulin. Scientists insert the human insulin gene into a plasmid using a restriction enzyme and ligase.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why the insulin gene must first be copied as mRNA and then converted back into DNA (cDNA) before insertion.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the role of restriction enzymes and DNA ligase in constructing the recombinant plasmid.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Design a control experiment to test whether the transformed bacteria actually produce insulin.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate one benefit and one risk of using genetically modified bacteria to produce insulin for patients.",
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
                  "Recombinant DNA combines genes from different species; bacteria then express the foreign protein.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Human genes contain introns which bacteria cannot splice out of mRNA.",
                working: "\\text{introns}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Reverse transcriptase converts spliced mRNA into intron-free cDNA that bacteria can express.",
                working: "\\text{cDNA}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Restriction enzymes cut the plasmid and insulin gene at matching sticky ends.",
                working: "\\text{restriction cut}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "DNA ligase seals the gene into the plasmid to form recombinant DNA.",
                working: "\\text{ligase joins}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Grow untransformed bacteria alongside transformed bacteria under identical conditions.",
                working: "\\text{control culture}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Test both with an insulin antibody (ELISA) and compare production; keep variables controlled.",
                working: "\\text{antibody test}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefit: cheap, fast, pure insulin supply for diabetics; risk: plasmid genes could transfer to other bacteria or escaped GMOs could affect ecosystems.",
                working: "\\text{benefit vs risk}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "A balanced evaluation weighing medical benefit against environmental/ethical concerns.",
                working: "\\text{evaluation}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "cDNA avoids introns; restriction enzyme cuts, ligase joins; control = untransformed bacteria tested with insulin antibody; benefit = cheap pure insulin, risk = gene transfer/ecosystem concerns",
            commonErrors: [
              "In (c), comparing different temperatures or media instead of transformed vs untransformed bacteria.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u1-synth-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many different bases are used to build mRNA?",
          response: {
            type: "numeric",
            parts: [{ label: "mRNA bases", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "RNA bases",
                statement: "mRNA uses adenine, uracil, cytosine and guanine.",
              },
            ],
            steps: [
              {
                reasoning: "The four RNA bases are A, U, C and G.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4 bases",
          },
        },
        {
          id: "mypb5-u1-synth-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An mRNA strand reads 5′-AUGUUUUGA-3′. Calculate the number of codons and the number of amino acids incorporated before the stop codon.",
          figure: acctTable(
            ["Codon", "AUG", "UUU", "UGA"],
            [["Type", "Start", "Sense", "Stop"]],
            { caption: "Codons read from 5′-AUGUUUUGA-3′" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Codons", answer: 3 },
              { label: "Amino acids", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Codon",
                statement:
                  "Each codon is three mRNA bases and codes for one amino acid; stop codons add no amino acid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nine bases divide into three codons: AUG, UUU and UGA.",
                working: "9/3=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "AUG and UUU are sense codons, while UGA is a stop codon.",
                working: "2\\text{ amino acids}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 codons and 2 amino acids",
          },
        },
        {
          id: "mypb5-u1-synth-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A eukaryotic gene is transcribed in the nucleus and the mRNA is translated at a ribosome.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe transcription, including the enzyme and location.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how tRNA and codons produce a polypeptide during translation.",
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
                  "DNA is transcribed to mRNA, which is translated into a polypeptide.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "RNA polymerase binds the promoter in the nucleus and synthesises mRNA using complementary base pairing.",
                working: "DNA\\to mRNA",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Only one DNA strand acts as the template and the mRNA is exported to the cytoplasm.",
                working: "template\\text{ strand}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each mRNA codon pairs with the anticodon of a tRNA carrying a specific amino acid.",
                working: "codon\\text{–}anticodon",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "AUG starts the chain and stop codons end it, producing a polypeptide.",
                working: "AUG\\text{ start}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "RNA polymerase transcribes DNA to mRNA in the nucleus; ribosomes read codons and tRNA delivers amino acids to build the polypeptide.",
          },
        },
        {
          id: "mypb5-u1-synth-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A polypeptide contains 15 amino acids and translation ends at a stop codon. Calculate the number of codons read and the number of mRNA bases involved.",
          response: {
            type: "numeric",
            parts: [
              { label: "Codons read", answer: 16 },
              { label: "mRNA bases", answer: 48 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Codon length",
                statement:
                  "Each codon contains three bases; a stop codon is read but does not code for an amino acid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fifteen amino-acid codons plus one stop codon gives sixteen codons.",
                working: "15+1=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sixteen codons contain $16\\times3=48$ bases.",
                working: "16\\times3=48",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 codons and 48 mRNA bases",
          },
        },
        {
          id: "mypb5-u1-synth-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which mRNA codon normally starts translation and codes for methionine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "AUG" },
              { id: "b", text: "UAA" },
              { id: "c", text: "UAG" },
              { id: "d", text: "UGA" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Start codon",
                statement:
                  "AUG codes for methionine and initiates translation.",
              },
            ],
            steps: [
              {
                reasoning: "UAA, UAG and UGA are stop codons.",
                working: "AUG\\text{ starts}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** AUG",
          },
        },
        {
          id: "mypb5-u1-synth-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An mRNA molecule contains 25 codons. The first codon is AUG and the final codon is UAA. Calculate the number of mRNA bases and the number of amino acids incorporated into the polypeptide.",
          figure: acctTable(
            ["Position", "Codon 1", "Codons 2–24", "Codon 25"],
            [["Identity", "AUG (start)", "Sense codons", "UAA (stop)"]],
            { caption: "A 25-codon mRNA molecule" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "mRNA bases", answer: 75 },
              { label: "Amino acids", answer: 24 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Translation length",
                statement:
                  "Codons between the start and stop codons, including AUG, code for amino acids.",
              },
            ],
            steps: [
              {
                reasoning: "Twenty-five codons contain $25\\times3=75$ bases.",
                working: "25\\times3=75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "AUG is incorporated as methionine, while UAA terminates translation without adding an amino acid.",
                working: "AUG\\text{ counts; UAA does not}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Codons 1 to 24 code for amino acids, giving 24 amino acids.",
                working: "25-1=24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "75 bases and 24 amino acids",
          },
        },
        {
          id: "mypb5-u1-synth-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student is asked to order the main stages of protein synthesis.",
          parts: [
            {
              label: "a",
              prompt:
                "Give the correct order of transcription, translation and protein folding.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Name the molecule that carries amino acids to the ribosome.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protein synthesis sequence",
                statement:
                  "DNA is transcribed to mRNA, translated at a ribosome, and the polypeptide then folds.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Transcription produces mRNA before translation can occur.",
                working: "transcription\\to translation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The finished polypeptide folds into a functional protein after translation.",
                working: "translation\\to folding",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Transfer RNA carries each amino acid to the ribosome.",
                working: "tRNA\\text{ carries amino acid}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Its anticodon recognises the complementary mRNA codon.",
                working: "anticodon\\text{–}codon",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Transcription → translation → folding; tRNA carries amino acids.",
          },
        },
        {
          id: "mypb5-u1-synth-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A point mutation changes a sense codon into UAA. What is the most likely result?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A longer functional protein" },
              { id: "b", text: "No change in the protein" },
              { id: "c", text: "A new start codon" },
              { id: "d", text: "Premature termination of translation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nonsense mutation",
                statement:
                  "A mutation creating a stop codon ends translation early.",
              },
            ],
            steps: [
              {
                reasoning:
                  "UAA is a stop codon, so the ribosome terminates at that position.",
                working: "sense\\to stop",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Premature termination of translation",
          },
        },
        {
          id: "mypb5-u1-synth-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A polypeptide has 9 amino acids. Calculate the number of mRNA codons required, including the stop codon, and the number of mRNA bases.",
          response: {
            type: "numeric",
            parts: [
              { label: "Codons", answer: 10 },
              { label: "mRNA bases", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polypeptide coding",
                statement:
                  "One codon codes for one amino acid; one additional stop codon terminates the chain.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nine amino-acid codons plus one stop codon gives ten codons.",
                working: "9+1=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ten codons contain $10\\times3=30$ mRNA bases.",
                working: "10\\times3=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 codons and 30 mRNA bases",
          },
        },
        {
          id: "mypb5-u1-synth-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A cell produces a specific protein only when a regulatory sequence is active.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why different cell types can contain the same genes but make different proteins.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State one factor that can change whether a gene is expressed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gene regulation",
                statement:
                  "Regulatory sequences control which genes are transcribed in each cell type.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "All cells in an organism generally have the same DNA genome.",
                working: "same\\text{ genes}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Different regulatory signals switch genes on or off, so different proteins are made.",
                working: "regulation\\to expression",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A valid factor is a hormone, environmental signal, cell type or developmental stage.",
                working: "signal\\text{ changes expression}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The factor must alter transcription or translation of the gene.",
                working: "controls\\text{ protein production}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gene regulation explains cell-specific proteins; hormones or environmental signals can change expression.",
          },
        },
        {
          id: "mypb5-u1-synth-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the role of the anticodon on tRNA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It carries the amino acid to the nucleus" },
              { id: "b", text: "It joins amino acids into a polypeptide" },
              { id: "c", text: "It base-pairs with the mRNA codon" },
              { id: "d", text: "It reads the DNA template strand" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anticodon",
                statement:
                  "The three-base sequence on tRNA complementary to an mRNA codon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The anticodon recognises the codon while tRNA carries the amino acid.",
                working: "anticodon\\text{–}codon",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It base-pairs with the mRNA codon",
          },
        },
        {
          id: "mypb5-u1-synth-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why are stop codons essential during translation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They code for extra amino acids" },
              {
                id: "b",
                text: "They provide the start signal for every protein",
              },
              {
                id: "c",
                text: "They terminate polypeptide synthesis at the correct position",
              },
              { id: "d", text: "They copy DNA into mRNA" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stop codons",
                statement:
                  "Stop codons signal release of the polypeptide and end translation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without a stop codon the ribosome would continue translating beyond the gene.",
                working: "stop\\to release",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** They terminate polypeptide synthesis at the correct position",
          },
        },
        {
          id: "mypb5-u1-synth-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the codons read from an mRNA strand during translation. Calculate the number of amino acids incorporated into the polypeptide and the total number of mRNA bases shown.",
          figure: acctTable(
            ["Codon", "AUG", "GCU", "UUU", "UGA"],
            [["Role", "Start", "Sense", "Sense", "Stop"]],
            { caption: "Codons read from an mRNA strand" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Amino acids", answer: 3 },
              { label: "mRNA bases", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Codon",
                statement:
                  "Each codon is three mRNA bases; AUG and sense codons code for amino acids while stop codons do not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "AUG, GCU and UUU each code for one amino acid; UGA is a stop codon.",
                working: "3\\text{ sense codons}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Three amino-acid codons are incorporated into the polypeptide.",
                working: "\\text{AUG}+\\text{GCU}+\\text{UUU}=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Four codons contain $4\\times3=12$ mRNA bases.",
                working: "4\\times3=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 amino acids and 12 mRNA bases",
          },
        },
      ],
    },
  ],
};
