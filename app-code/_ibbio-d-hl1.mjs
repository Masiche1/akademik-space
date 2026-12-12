import { T, TC, P, G, fn, pts, gp, F, L, R, CIRC, ELL, PATH, LN, LB } from "./_ibbio-helpers.mjs";

// ===========================================================================
// IB BIO HL 1 — figures + one new figure-question per lesson (last concept).
// sections: { heading: fig }; we: fig; numFig: fig attached to every numeric
// question in the concept; qfig: { "qN": fig } overrides; newq: appended last.
// ===========================================================================

export default {
  // ------------------------------------------------------------------ 1-1
  "unit-1/lesson-1-1": {
    "biohl-u1-replication-fork": {
      sections: {
        "Unwinding the helix": P(
          [
            ["Origin of replication", "specific DNA sequence where the machinery assembles", "dna"],
            ["Helicase", "breaks hydrogen bonds and opens the fork", "repeat"],
            ["SSB + topoisomerase", "protect strands, relieve supercoiling", "circle-dot"],
            ["Two forks", "move away from each origin, bidirectionally", "arrow-right"],
          ],
          "row",
          "Bidirectional replication from each origin of replication.",
        ),
        "Primers, polymerases and Okazaki fragments": TC(
          ["Leading strand", ["Feature", "Detail"], [
            ["Synthesis", "continuous, towards the fork"],
            ["Template direction", "runs $3' \\to 5'$ relative to fork movement"],
            ["Primers needed", "one at the start"],
          ]],
          ["Lagging strand", ["Feature", "Detail"], [
            ["Synthesis", "discontinuous — Okazaki fragments"],
            ["Template direction", "runs $5' \\to 3'$ relative to fork movement"],
            ["Primers needed", "one per fragment"],
          ]],
          "Leading vs lagging strand synthesis at the fork.",
        ),
        "Semiconservative and bidirectional": G(
          [0, 4], [0, 1.2],
          [pts([[0, 1], [1, 1], [2, 0.5], [3, 0.25], [4, 0.125]], "fraction of hybrid ($^{15}$N-$^{14}$N) DNA")],
          [gp([1, 1], "gen. 1: all hybrid"), gp([3, 0.25], "gen. 3")],
          "Meselson–Stahl: hybrid DNA fraction halves each generation — semiconservative replication.",
        ),
      },
      we: T(
        ["Quantity", "Value"],
        [
          ["Lagging-strand length copied $L$", "90 000 bp"],
          ["Mean Okazaki fragment $\\ell$", "150 nt"],
          ["Fragments $n = L/\\ell$", "600"],
        ],
        "Worked example data: 90 000 bp lagging strand, 150 nt fragments.",
      ),
      numFig: T(
        ["Replication-fork calculation", "Rule / formula"],
        [
          ["Okazaki fragments needed", "$n = L / \\ell$ — lagging length $\\div$ mean fragment length"],
          ["RNA primers needed", "one per Okazaki fragment"],
          ["Primer nucleotides total", "fragment count $\\times$ primer length"],
          ["Distance each fork travels", "half the chromosome for a single origin, bidirectional"],
        ],
        "Standard replication-fork bookkeeping used in the questions.",
      ),
    },
    "biohl-u1-fidelity-telomeres": {
      sections: {
        "Keeping errors rare": P(
          [
            ["Nucleotide added", "DNA polymerase active site", "dna"],
            ["Proofreading", "$3' \\to 5'$ exonuclease removes mismatch", "check-circle"],
            ["Mismatch repair", "old strand is the methylated template", "repeat"],
            ["Low mutation rate", "errors about $1$ in $10^{9}$ bases", "calculator"],
          ],
          "row",
          "Proofreading plus mismatch repair keep replication errors extremely rare.",
        ),
        "The end-replication problem": G(
          [0, 80], [0, 10000],
          [pts([[0, 9000], [20, 7500], [40, 6000], [60, 4500], [80, 3000]], "telomere length (bp) vs divisions")],
          [gp([0, 9000], "$L_0$"), gp([80, 3000], "after 80 divisions")],
          "Telomere length falls by $\\delta$ base pairs each division without telomerase.",
        ),
        "The Hayflick limit": TC(
          ["Normal somatic cell", ["Feature", "Detail"], [
            ["Telomerase", "largely absent"],
            ["Telomeres", "shorten each division"],
            ["Division limit", "Hayflick limit, then senescence"],
          ]],
          ["Cancer cell", ["Feature", "Detail"], [
            ["Telomerase", "often reactivated"],
            ["Telomeres", "length maintained"],
            ["Division limit", "removed — uncontrolled proliferation"],
          ]],
          "Telomerase activity distinguishes normal and cancer cell division limits.",
        ),
      },
      we: T(
        ["Quantity", "Value"],
        [
          ["Chromosome length $L$", "$2.4 \\times 10^{6}$ bp"],
          ["Error rate $r$", "$1 \\times 10^{-7}$ per nt"],
          ["Expected errors $E = Lr$", "$0.24$ per replication"],
        ],
        "Worked example data: expected errors $E = L \\times r$.",
      ),
      numFig: T(
        ["Fidelity / telomere calculation", "Formula"],
        [
          ["Expected errors", "$E = L \\times r$"],
          ["Telomere length after $n$ divisions", "$L_0 - n\\delta$"],
          ["Divisions to lose a given amount", "loss $\\div\\ \\delta$"],
          ["Complete telomeric repeats", "telomere length $\\div$ repeat length (6 bp for TTAGGG)"],
        ],
        "Error-rate and telomere-attrition formulas used throughout.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 4,
        stem: "A eukaryotic chromosome has telomeres 9 600 base pairs long. Each round of replication without telomerase removes 80 base pairs, and the telomeric repeat unit TTAGGG is 6 base pairs long. Using the data in the figure, calculate (a) the telomere length remaining after 60 divisions, (b) the number of complete telomeric repeats remaining, and (c) the number of divisions needed to reduce the telomeres to half their original length.",
        figure: T(
          ["Telomere data", "Value"],
          [
            ["Initial telomere length $L_0$", "9 600 bp"],
            ["Loss per division $\\delta$", "80 bp"],
            ["Repeat unit", "TTAGGG — 6 bp"],
            ["Length after $n$ divisions", "$L_0 - n\\delta$"],
          ],
          "Telomere attrition data for the question.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Telomere length after 60 divisions (bp)", answer: 4800 },
            { label: "(b) Complete telomeric repeats remaining", answer: 800 },
            { label: "(c) Divisions to halve the telomeres", answer: 60 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "formula", name: "Telomere attrition", statement: "Telomere length after $n$ divisions is $L_0 - n\\delta$; half-length reached when $n\\delta = L_0/2$." },
            { kind: "formula", name: "Repeat count", statement: "Number of complete repeats $=$ telomere length $\\div$ repeat-unit length." },
          ],
          steps: [
            { reasoning: "Apply $L = L_0 - n\\delta = 9600 - 60 \\times 80$.", working: "9600 - 4800", marks: 1, markCode: "M" },
            { reasoning: "Evaluate the remaining telomere length.", working: "4800", marks: 1, markCode: "A" },
            { reasoning: "Divide the remaining length by the 6 bp repeat unit.", working: "4800 \\div 6 = 800", marks: 1, markCode: "A" },
            { reasoning: "Halving requires losing 4 800 bp; divide by the 80 bp loss per division.", working: "4800 \\div 80 = 60", marks: 1, markCode: "A" },
          ],
          finalAnswer: "(a) 4800 bp; (b) 800 repeats; (c) 60 divisions",
          commonErrors: ["Dividing the initial 9 600 bp by 6 for part (b) instead of the post-division length.", "Using 9 600 bp rather than half of it in part (c)."],
        },
      },
    },
  },

  // ------------------------------------------------------------------ 1-2
  "unit-1/lesson-1-2": {
    "biohl-u1-transcription": {
      sections: {
        "Initiation and elongation": P(
          [
            ["Promoter", "TATA box recruits RNA polymerase II", "book-open"],
            ["Initiation", "transcription factors assemble at promoter", "circle-dot"],
            ["Elongation", "polymerase copies template $3' \\to 5'$", "repeat"],
            ["Termination", "poly-A signal ends transcription", "check-circle"],
          ],
          "row",
          "Eukaryotic transcription: initiation at the promoter, elongation, termination.",
        ),
        "Processing: cap, tail and splicing": P(
          [
            ["Primary transcript", "pre-mRNA with exons and introns", "dna"],
            ["5' cap + poly-A tail", "protects mRNA, aids export", "check-circle"],
            ["Splicing", "spliceosome removes introns, joins exons", "repeat"],
            ["Mature mRNA", "exons only, ready for export", "arrow-right"],
          ],
          "row",
          "Processing of a eukaryotic primary transcript into mature mRNA.",
        ),
        "From nucleus to cytoplasm": TC(
          ["In the nucleus", ["Step", "Detail"], [
            ["Processing", "cap, tail, splicing of pre-mRNA"],
            ["Export", "mature mRNA passes through nuclear pores"],
          ]],
          ["In the cytoplasm", ["Step", "Detail"], [
            ["Translation", "ribosomes read mRNA codons"],
            ["Product", "polypeptide, then folded protein"],
          ]],
          "Nuclear processing versus cytoplasmic translation.",
        ),
      },
      we: T(
        ["Coding-region calculation", "Rule"],
        [
          ["Codons", "amino acids encoded $+$ 1 stop codon"],
          ["Nucleotides", "3 per codon"],
          ["Mature mRNA length", "coding region $+$ UTRs $+$ cap/tail if counted"],
        ],
        "Worked example data: codon and nucleotide counting rules.",
      ),
      numFig: T(
        ["Transcript calculation", "Formula / rule"],
        [
          ["Codons in coding region", "polypeptide length $+$ 1 (stop codon)"],
          ["Coding nucleotides", "$3 \\times$ codons"],
          ["Introns removed", "primary transcript $-$ mature mRNA (exons retained)"],
          ["Codons per amino acid (degeneracy)", "sum of codon counts for the amino acids"],
        ],
        "mRNA processing and coding-region bookkeeping.",
      ),
    },
    "biohl-u1-translation": {
      sections: {
        "The ribosome and tRNA": P(
          [
            ["Initiation", "small subunit scans to AUG start codon", "book-open"],
            ["Elongation", "aminoacyl-tRNA enters A site; peptide bond forms", "repeat"],
            ["Translocation", "ribosome moves one codon; tRNA to E site", "arrow-right"],
            ["Termination", "stop codon releases the polypeptide", "check-circle"],
          ],
          "row",
          "Translation cycle: initiation, elongation, translocation, termination.",
        ),
        "Post-translational modification": T(
          ["Modification", "Purpose"],
          [
            ["Folding / chaperones", "achieve correct 3-D shape"],
            ["Cleavage of signal peptide", "target protein to its destination"],
            ["Phosphorylation", "regulate enzyme activity"],
            ["Glycosylation", "add carbohydrate tags for recognition"],
          ],
          "Common post-translational modifications of new polypeptides.",
        ),
        "The degeneracy of the code": T(
          ["Codon class", "Count", "Example"],
          [
            ["Sense codons", "61", "specify the 20 amino acids"],
            ["Stop codons", "3", "UAA, UAG, UGA — release the chain"],
            ["Start codon", "1", "AUG — methionine"],
            ["Mean codons per amino acid", "61 $\\div$ 20 $\\approx$ 3", "degeneracy of the code"],
          ],
          "The genetic code: 64 codons, 61 sense, 3 stop.",
        ),
      },
      we: T(
        ["Translation calculation", "Rule"],
        [
          ["Codons", "amino acids $+$ 1 stop codon"],
          ["Nucleotides", "$3 \\times$ codons"],
          ["GTP used", "about 2 per amino acid added"],
        ],
        "Worked example data: codon/nucleotide/GTP bookkeeping for translation.",
      ),
      numFig: T(
        ["Translation calculation", "Formula / rule"],
        [
          ["Codons in coding region", "polypeptide length $+$ 1 stop codon"],
          ["Nucleotides", "$3 \\times$ codons"],
          ["GTP estimate", "$2 \\times$ amino acids"],
          ["Mean codons per amino acid", "61 $\\div$ 20 $\\approx 3.05$"],
        ],
        "Codon, nucleotide and energy bookkeeping for translation questions.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 3,
        stem: "An mRNA coding region is written as codons: $5'-\\mathrm{AUG}\\ \\mathrm{CUU}\\ \\mathrm{ACU}\\ \\mathrm{GGU}\\ \\mathrm{UAA}-3'$. Using the codon table in the figure, calculate (a) the number of amino acids in the polypeptide, (b) the number of nucleotides in the coding region including the stop codon, and (c) the approximate number of GTP molecules used if translation consumes about 2 GTP per amino acid added.",
        figure: T(
          ["Codon", "Amino acid"],
          [
            ["AUG", "methionine (start)"],
            ["CUU", "leucine"],
            ["ACU", "threonine"],
            ["GGU", "glycine"],
            ["UAA", "stop"],
          ],
          "Codon table for the mRNA sequence in the question.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Amino acids in polypeptide", answer: 4 },
            { label: "(b) Nucleotides in coding region", answer: 15 },
            { label: "(c) GTP molecules used", answer: 8 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "definition", name: "Stop codon", statement: "UAA, UAG and UGA terminate translation and are not translated into amino acids." },
            { kind: "formula", name: "GTP cost", statement: "About 2 GTP molecules are used per amino acid added during elongation." },
          ],
          steps: [
            { reasoning: "AUG, CUU, ACU and GGU are sense codons; UAA is a stop codon, so 4 amino acids are encoded.", marks: 1, markCode: "M" },
            { reasoning: "There are 5 codons including the stop codon; each codon is 3 nucleotides.", working: "5 \\times 3 = 15", marks: 1, markCode: "A" },
            { reasoning: "About 2 GTP per amino acid added: $4 \\times 2 = 8$.", working: "4 \\times 2 = 8", marks: 1, markCode: "A" },
          ],
          finalAnswer: "(a) 4 amino acids; (b) 15 nucleotides; (c) $4 \\times 2 = 8$ GTP",
          commonErrors: ["Counting the stop codon UAA as an amino acid.", "Using 4 codons instead of 5 when counting nucleotides."],
        },
      },
    },
  },
};
