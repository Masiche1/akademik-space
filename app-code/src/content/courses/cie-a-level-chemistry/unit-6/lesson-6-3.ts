import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  chromatographyFigure,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson613: Lesson = {
  id: "cial-c-u6-lesson-6-3",
  code: "6-3",
  title: "Nitrogen compounds, polymers and analysis",
  goal: "I CAN describe amines, amides, condensation polymers and basic analytical techniques.",
  standards: ["9701 6.3: nitrogen compounds and polymers"],
  vocabulary: [
    {
      term: "Amine",
      definition: "NH₂/NHR/NR₂ group; basic, forms salts with acids.",
    },
    {
      term: "Amide",
      definition: "R–CONH₂; formed from carboxylic acid + ammonia/amine.",
    },
    { term: "Peptide bond", definition: "Amide link between amino acids." },
    {
      term: "Condensation polymer",
      definition:
        "Polymer formed by joining monomers with loss of small molecule (e.g. water).",
    },
    {
      term: "Addition polymer",
      definition:
        "Polymer from unsaturated monomers, no by-product (e.g. poly(ethene)).",
    },
    {
      term: "Chromatography",
      definition:
        "Separation technique using differential movement through a medium.",
    },
  ],
  concepts: [
    {
      id: "cial-c-u6-nitrogen",
      title: "Amines, amides and amino acids",
      skill:
        "Describe basicity of amines and formation of amides and peptides.",
      lesson: {
        sections: [
          {
            heading: "Amines",
            figure: acctTable(
              ["Reaction", "Product"],
              [
                ["Amine + acid", "ammonium salt (N lone pair accepts H⁺)"],
                ["Amine + haloalkane", "higher (secondary/tertiary) amine"],
                ["Amine + acyl chloride", "amide"],
              ],
              {
                title: "Reactions of amines",
                caption: "Basicity: the lone pair on N accepts a proton.",
              },
            ),
            body: "R–NH₂ contains –NH₂ group: basic (lone pair on N accepts H⁺). React with acids → ammonium salts; with haloalkanes → higher amines; with acyl chlorides → amides. Methylamine CH₃NH₂ smells of fish.",
          },
          {
            heading: "Amides",
            figure: acctTable(
              ["Amide", "Formed from", "Use / note"],
              [
                ["ethanamide CH₃CONH₂", "ethanoic acid + NH₃", "simple amide"],
                ["urea CO(NH₂)₂", "2NH₃ + CO₂", "fertilizer"],
                [
                  "hydrolysis",
                  "amide + H₂O (acid or alkali)",
                  "→ carboxylic acid + amine",
                ],
              ],
              {
                title: "Amides",
                caption: "R–CONH₂; hydrolyse back to acid + amine.",
              },
            ),
            body: "R–CONH₂ formed from carboxylic acid derivative + NH₃ or amine. Urea CO(NH₂)₂ is the simplest amide — used in fertilizers. Amides hydrolyse back to acid + amine (acid or alkaline conditions).",
          },
          {
            heading: "Amino acids and proteins",
            figure: processFigure(
              [
                { title: "Amino acid", subtitle: "H₂N–CHR–COOH", icon: "atom" },
                {
                  title: "Peptide bond",
                  subtitle: "–CONH– + H₂O",
                  icon: "arrow-right",
                },
                {
                  title: "Polypeptide",
                  subtitle: "chain of residues",
                  icon: "repeat",
                },
                {
                  title: "Protein",
                  subtitle: "folded chain",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption: "Zwitterion at neutral pH: NH₃⁺–CHR–COO⁻.",
              },
            ),
            body: "General formula H₂N–CHR–COOH. The R group varies — determines properties. Join via peptide (amide) bonds to form polypeptides → proteins. Zwitterion form: NH₃⁺–CHR–COO⁻ at neutral pH.",
          },
        ],
        keyFormulas: [
          {
            name: "Amine basicity",
            statement: "N lone pair accepts H⁺ → ammonium salt.",
          },
          {
            name: "Peptide bond",
            statement: "–CONH– formed between amino and carboxyl groups.",
          },
        ],
        workedExample: {
          problem:
            "What is the product when ethanoic acid reacts with ammonia?",
          figure: processFigure(
            [
              {
                title: "CH₃COOH + NH₃",
                subtitle: "carboxylic acid + ammonia",
                icon: "flask-conical",
              },
              {
                title: "CH₃CONH₂ + H₂O",
                subtitle: "ethanamide (amide)",
                icon: "droplets",
              },
            ],
            {
              layout: "row",
              caption: "Acid + ammonia → amide + water (condensation).",
            },
          ),
          solution:
            "Amide formation: $CH_3COOH+NH_3\\to CH_3CONH_2+H_2O$ — ethanamide.",
        },
      },
      questions: [
        {
          id: "cial-c-u6-na-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why are amines basic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They contain OH groups" },
              { id: "b", text: "They are metals" },
              { id: "c", text: "They lose electrons easily" },
              { id: "d", text: "Lone pair on N accepts H⁺" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amine basicity",
                statement: "N lone pair accepts proton.",
              },
            ],
            steps: [
              {
                reasoning: "N lone pair accepts H⁺ → basic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "N lone pair",
          },
        },
        {
          id: "cial-c-u6-na-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the equation for ethanoic acid reacting with ammonia to form an amide.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Amide formation",
                statement: "Acid + NH₃ → amide + water.",
              },
            ],
            steps: [
              {
                reasoning: "$CH_3COOH+NH_3\\to CH_3CONH_2+H_2O$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethanamide (acetamide) formed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equation balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$CH_3CONH_2+H_2O$",
          },
        },
        {
          id: "cial-c-u6-na-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how amino acids join to form proteins.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Peptide bond",
                statement: "–COOH + H₂N– → –CONH– + H₂O.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Carboxyl group of one amino acid reacts with amino group of next.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Condensation: peptide (amide) bond forms, water eliminated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Repeated → polypeptide chain → folded protein.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sequence of R groups determines protein structure/function.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Peptide bonds via condensation",
          },
        },
        {
          id: "cial-c-u6-na-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Nitrogen compounds.",
          parts: [
            { label: "a", prompt: "Why are amines basic?", marks: 1 },
            {
              label: "b",
              prompt: "Write the equation for methylamine reacting with HCl.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What is a peptide bond and how is it formed?",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Give the general formula of an amino acid.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "What is urea and why is it important?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen compounds",
                statement:
                  "Amines basic; amides from acid+amine; peptide bonds link amino acids.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "N lone pair accepts H⁺.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$CH_3NH_2+HCl\\to CH_3NH_3^+Cl^-$ (methylammonium chloride).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Salt formed; balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Amide bond –CONH– linking amino acids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Formed by condensation: –COOH + H₂N– → –CONH– + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Water eliminated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "H₂N–CHR–COOH.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Urea CO(NH₂)₂ — simplest amide.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Important fertilizer — provides nitrogen for plants.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) N lone pair (b) methylammonium chloride (c) amide bond+condensation (d) H2N-CHR-COOH (e) CO(NH2)2 fertilizer",
          },
        },
        {
          id: "cial-c-u6-na-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which compound is an amine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH$_3$CONH$_2$" },
              { id: "b", text: "CH$_3$COOH" },
              { id: "c", text: "CH$_3$NH$_2$" },
              { id: "d", text: "CH$_3$OH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amine",
                statement:
                  "Contains an –NH$_2$, –NHR or –NR$_2$ group bonded to carbon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CH$_3$NH$_2$ contains a nitrogen group attached to carbon; the others are amide, acid and alcohol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH$_3$NH$_2$",
          },
        },
        {
          id: "cial-c-u6-na-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is formed when methylamine reacts with hydrochloric acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Methyl chloride" },
              { id: "b", text: "Methylammonium chloride" },
              { id: "c", text: "Methanamide" },
              { id: "d", text: "No reaction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Amine basicity",
                statement: "Amine + acid → ammonium salt.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The lone pair on N accepts H$^+$ to give CH$_3$NH$_3^+$Cl$^-$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Methylammonium chloride",
          },
        },
        {
          id: "cial-c-u6-na-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the moles of methylammonium chloride formed when $0.30$ mol methylamine reacts completely with HCl.",
          response: {
            type: "numeric",
            parts: [{ label: "n(salt)", answer: 0.3, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Acid-base stoichiometry",
                statement: "RNH$_2$+HCl → RNH$_3^+$Cl$^-$; 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Methylamine accepts one proton to form one mole of salt per mole of amine.",
                working: "CH_3NH_2+HCl\\to CH_3NH_3Cl",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles of salt = $0.30$ mol.",
                working: "1 \\times 0.30",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Amount is $0.30$ mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.30$ mol",
          },
        },
        {
          id: "cial-c-u6-na-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for propanoic acid reacting with ammonia to form an amide, and name the product.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Amide formation",
                statement:
                  "Carboxylic acid + NH$_3$ → amide + water by condensation.",
              },
            ],
            steps: [
              {
                reasoning: "Propanoic acid is CH$_3$CH$_2$COOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CH$_3$CH$_2$COOH+NH$_3$ → CH$_3$CH$_2$CONH$_2$+H$_2$O.",
                working: "CH_3CH_2COOH+NH_3\\to CH_3CH_2CONH_2+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Water is eliminated and the amide contains –CONH$_2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Name: propanamide.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$CH_3CH_2CONH_2+H_2O$; propanamide",
          },
        },
        {
          id: "cial-c-u6-na-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the functional group of an amide?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–NH$_2$" },
              { id: "b", text: "–CONH$_2$" },
              { id: "c", text: "–COOH" },
              { id: "d", text: "–CHO" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amide",
                statement: "Contains the –CONH$_2$ group.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Amides have carbonyl C bonded to NH$_2$; –NH$_2$ alone is an amine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "–CONH$_2$",
          },
        },
        {
          id: "cial-c-u6-na-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Urea is formed by $2NH_3+CO_2\\to CO(NH_2)_2+H_2O$. Calculate the mass of urea formed from $0.50$ mol NH$_3$. $M_r$ urea = 60.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Reaction", "$2NH_3+CO_2 \\to CO(NH_2)_2+H_2O$"],
              ["NH₃ amount", "0.50 mol"],
              ["Mᵣ urea", "60"],
              ["Stoichiometry", "2 mol NH₃ → 1 mol urea"],
            ],
            {
              title: "Urea production data",
              caption: "n(urea) = n(NH₃) ÷ 2.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "m(urea)", answer: 15, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Urea formation",
                statement: "Two moles of NH$_3$ give one mole of urea.",
              },
            ],
            steps: [
              {
                reasoning: "Equation shows a 2:1 mole ratio NH$_3$:urea.",
                working: "2NH_3+CO_2\\to CO(NH_2)_2+H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles urea = $0.50/2=0.25$ mol.",
                working: "0.50 \\div 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass urea = $0.25\\times60=15$ g.",
                working: "0.25 \\times 60",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Final mass is $15$ g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$15$ g",
          },
        },
        {
          id: "cial-c-u6-na-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how two amino acids join to form a dipeptide.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Peptide bond",
                statement:
                  "–COOH of one amino acid condenses with –NH$_2$ of another, eliminating water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The carboxyl group of the first amino acid reacts with the amino group of the second.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A condensation reaction forms an amide (peptide) bond –CONH–.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One molecule of water is eliminated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The product is a dipeptide; repetition gives polypeptides and proteins.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Condensation forms –CONH– + H$_2$O",
          },
        },
        {
          id: "cial-c-u6-na-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A polypeptide is made from $5$ amino acid residues. How many peptide bonds are present?",
          response: { type: "numeric", parts: [{ label: "bonds", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Peptide bonds",
                statement: "A chain of $n$ residues has $n-1$ peptide bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each bond joins two adjacent residues, so bonds = residues $-1$.",
                working: "5-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Number of peptide bonds is $4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
          },
        },
        {
          id: "cial-c-u6-na-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the zwitterion form of an amino acid at neutral pH?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "H$_2$N–CHR–COO$^-$" },
              { id: "b", text: "H$_2$N–CHR–COOH" },
              { id: "c", text: "H$_3$N$^+$–CHR–COO$^-$" },
              { id: "d", text: "H$_3$N$^+$–CHR–COOH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Zwitterion",
                statement:
                  "At neutral pH the amino group is protonated and carboxyl group deprotonated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NH$_3^+$ and COO$^-$ coexist, giving an overall neutral zwitterion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "H$_3$N$^+$–CHR–COO$^-$",
          },
        },
        {
          id: "cial-c-u6-na-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What are the products of hydrolysis of ethanamide?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanoic acid and ammonia" },
              { id: "b", text: "Ethene and nitrous acid" },
              { id: "c", text: "Ethanol and cyanide" },
              { id: "d", text: "Ethanamine and water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Amide hydrolysis",
                statement: "Amide + water → carboxylic acid + ammonia/amine.",
              },
            ],
            steps: [
              {
                reasoning: "CH$_3$CONH$_2$+H$_2$O → CH$_3$COOH+NH$_3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ethanoic acid and ammonia",
          },
        },
        {
          id: "cial-c-u6-na-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the percentage by mass of nitrogen in urea, $CO(NH_2)_2$, $M_r=60$.",
          response: {
            type: "numeric",
            parts: [{ label: "%N", answer: 46.7, unit: "%", tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "% N = mass of nitrogen / $M_r$ $\\times100$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Urea has two nitrogen atoms contributing $2\\times14=28$.",
                working: "2 \\times 14 = 28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage nitrogen is $\\frac{28}{60}\\times100=46.7\\%$.",
                working: "\\frac{28}{60}\\times100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$46.7\\%$",
          },
        },
        {
          id: "cial-c-u6-na-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Nitrogen compounds.",
          parts: [
            { label: "a", prompt: "Why are amines basic?", marks: 1 },
            {
              label: "b",
              prompt: "Write the equation for methylamine reacting with HCl.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe the formation of a peptide bond between two amino acids.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "State what urea is and why it is important.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen compounds",
                statement:
                  "Amines are basic; peptide bonds link amino acids; urea is an important amide fertilizer.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The lone pair on nitrogen accepts H$^+$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "CH$_3$NH$_2$+HCl → CH$_3$NH$_3^+$Cl$^-$.",
                working: "CH_3NH_2+HCl\\to CH_3NH_3Cl",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Methylammonium chloride salt is formed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Carboxyl group of one amino acid reacts with amino group of another.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Condensation forms –CONH– peptide bond and eliminates water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Repeated linkages build a polypeptide chain.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Urea is CO(NH$_2$)$_2$, the simplest amide.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "It is widely used as a nitrogen-rich fertilizer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "It supplies nitrogen needed for plant growth.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) N lone pair (b) methylammonium chloride (c) condensation peptide bond (d) urea fertilizer",
          },
        },
      ],
    },
    {
      id: "cial-c-u6-polymers-analysis",
      title: "Polymers and analytical techniques",
      skill:
        "Distinguish addition vs condensation polymers and describe chromatography and spectroscopy basics.",
      lesson: {
        sections: [
          {
            heading: "Addition polymers",
            figure: acctTable(
              ["Monomer", "Polymer", "Repeat unit"],
              [
                ["ethene CH₂=CH₂", "poly(ethene)", "–CH₂–CH₂–"],
                [
                  "chloroethene CH₂=CHCl",
                  "poly(chloroethene) (PVC)",
                  "–CH₂–CHCl–",
                ],
                ["propene CH₂=CHCH₃", "poly(propene)", "–CH₂–CH(CH₃)–"],
              ],
              {
                title: "Addition polymerisation",
                caption:
                  "n(alkene) → [repeat unit]ₙ; C=C π bond opens, no by-product.",
              },
            ),
            body: "Formed from unsaturated monomers without by-product: nCH₂=CH₂ → [–CH₂–CH₂–]ₙ (poly(ethene)); PVC from chloroethene; poly(propene) has methyl side groups. The C=C π bond opens to link monomers.",
          },
          {
            heading: "Condensation polymers",
            figure: acctTable(
              ["Monomers", "Polymer", "By-product"],
              [
                [
                  "diamine + dicarboxylic acid",
                  "polyamide (nylon)",
                  "H₂O per bond",
                ],
                [
                  "diol + dicarboxylic acid",
                  "polyester (Terylene)",
                  "H₂O per bond",
                ],
                ["amino acids", "polypeptide/protein", "H₂O per peptide bond"],
              ],
              {
                title: "Condensation polymerisation",
                caption: "Small molecule (usually H₂O) lost at each linkage.",
              },
            ),
            body: "Formed with loss of small molecule (usually H₂O): polyesters (dicarboxylic acid + diol), polyamides (nylon — diamine + dicarboxylic acid), proteins (amino acids). Terylene = polyester from benzene-1,4-dicarboxylic acid + ethane-1,2-diol.",
          },
          {
            heading: "Analysis techniques",
            figure: acctTable(
              ["Technique", "What it gives"],
              [
                [
                  "Chromatography (paper/TLC)",
                  "separates by solubility; Rf = spot/front",
                ],
                ["Mass spectrometry", "molecular mass from m/z peak"],
                [
                  "IR spectroscopy",
                  "functional groups from absorption frequencies",
                ],
                ["¹H NMR", "number of H environments"],
              ],
              {
                title: "Analytical techniques",
                caption: "Rf = distance of spot / distance of solvent front.",
              },
            ),
            body: "Paper/thin-layer chromatography: separates by solubility — Rf = distance spot/distance solvent. Mass spectrometry: molecular mass from m/z. IR spectroscopy: identifies functional groups by absorption frequencies. NMR: identifies H environments.",
          },
        ],
        keyFormulas: [
          {
            name: "Addition polymer",
            statement: "n(alkene) → [repeat unit]ₙ, no by-product.",
          },
          {
            name: "Rf",
            statement:
              "$R_f = \\frac{\\text{distance of spot}}{\\text{distance of solvent front}}$",
          },
        ],
        workedExample: {
          problem: "What type of polymer is nylon and how is it formed?",
          figure: acctTable(
            ["Component", "Detail"],
            [
              ["Monomer 1", "hexamethylenediamine H₂N–(CH₂)₆–NH₂"],
              ["Monomer 2", "adipic acid HOOC–(CH₂)₄–COOH"],
              ["Linkage", "amide bond –CONH–"],
              ["By-product", "H₂O eliminated each bond"],
              ["Type", "condensation polymer (nylon-6,6)"],
            ],
            {
              title: "Nylon formation",
              caption: "Diamine + dicarboxylic acid → polyamide + water.",
            },
          ),
          solution:
            "Condensation polymer — hexamethylenediamine + adipic acid join via amide bonds, eliminating water.",
        },
      },
      questions: [
        {
          id: "cial-c-u6-pa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which polymer is formed by addition polymerisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Poly(ethene)" },
              { id: "b", text: "Nylon" },
              { id: "c", text: "Protein" },
              { id: "d", text: "Terylene" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Addition polymer",
                statement: "From unsaturated monomer, no by-product.",
              },
            ],
            steps: [
              {
                reasoning: "Poly(ethene) from ethene — addition polymer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Poly(ethene)",
          },
        },
        {
          id: "cial-c-u6-pa-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the repeat unit of poly(ethene) and state the monomer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Repeat unit",
                statement: "–CH₂–CH₂– from CH₂=CH₂.",
              },
            ],
            steps: [
              {
                reasoning: "Monomer: ethene CH₂=CH₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Repeat unit: –CH₂–CH₂–.", marks: 1, markCode: "M" },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "–CH₂–CH₂– from ethene",
          },
        },
        {
          id: "cial-c-u6-pa-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between addition and condensation polymers with one example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Polymer types",
                statement:
                  "Addition: no by-product; condensation: loses small molecule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Addition: monomers join without eliminating anything (e.g. poly(ethene)).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Condensation: monomers join eliminating H₂O or HCl (e.g. nylon, Terylene).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Addition needs C=C bonds; condensation needs two functional groups.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both types correctly distinguished.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Addition no byproduct vs condensation loses H2O",
          },
        },
        {
          id: "cial-c-u6-pa-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Polymers and analysis.",
          parts: [
            {
              label: "a",
              prompt: "Give the monomer and repeat unit of PVC.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Is nylon an addition or condensation polymer? Justify.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "What does Rf measure in chromatography?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Name two analytical techniques used to identify organic compounds.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Polymers and analysis",
                statement:
                  "Addition vs condensation; Rf = spot/solvent distance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Monomer: chloroethene CH₂=CHCl.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Repeat unit: –CH₂–CHCl–.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Condensation — formed from diamine + dicarboxylic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Eliminates water at each amide bond.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Therefore condensation polymer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$R_f$ = distance moved by spot / distance moved by solvent.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Identifies compound in chromatography.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Any two: IR spectroscopy, mass spectrometry, NMR, chromatography.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Two valid techniques named.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) chloroethene/-CH2-CHCl- (b) condensation (c) Rf ratio (d) IR/MS/NMR",
          },
        },
        {
          id: "cial-c-u6-pa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which polymer is formed by condensation polymerisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Poly(ethene)" },
              { id: "b", text: "PVC" },
              { id: "c", text: "Nylon" },
              { id: "d", text: "Poly(propene)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Condensation polymer",
                statement:
                  "Monomers join with loss of a small molecule such as water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nylon forms from diamine and dicarboxylic acid with water eliminated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Nylon",
          },
        },
        {
          id: "cial-c-u6-pa-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What monomer forms poly(propene)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propene" },
              { id: "b", text: "Propanoic acid" },
              { id: "c", text: "Propanal" },
              { id: "d", text: "Propane" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Addition polymer monomer",
                statement:
                  "Unsaturated monomers polymerise by opening C=C bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Propene CH$_2$=CHCH$_3$ gives the repeat unit –CH$_2$–CH(CH$_3$)–.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Propene",
          },
        },
        {
          id: "cial-c-u6-pa-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the $R_f$ value for a spot $3.2$ cm from the origin when the solvent front is $8.0$ cm from the origin.",
          figure: chromatographyFigure({
            caption: "Rf = distance of spot ÷ distance of solvent front.",
          }),
          response: { type: "numeric", parts: [{ label: "Rf", answer: 0.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "$R_f$",
                statement:
                  "$R_f=\\frac{\\text{distance of spot}}{\\text{distance of solvent front}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Divide spot distance by solvent-front distance.",
                working: "\\frac{3.2}{8.0}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$R_f=0.40$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.40$",
          },
        },
        {
          id: "cial-c-u6-pa-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the repeat unit of poly(chloroethene) and identify its monomer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "PVC structure",
                statement:
                  "PVC is an addition polymer of chloroethene with repeat unit –CH$_2$–CHCl–.",
              },
            ],
            steps: [
              {
                reasoning: "Monomer is chloroethene CH$_2$=CHCl.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The C=C opens to link monomers without a by-product.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Repeat unit is –CH$_2$–CHCl–.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Monomer and repeat unit are consistent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "–CH$_2$–CHCl– from CH$_2$=CHCl",
          },
        },
        {
          id: "cial-c-u6-pa-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which technique is most useful for identifying functional groups in an organic compound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass spectrometry" },
              { id: "b", text: "Infrared spectroscopy" },
              { id: "c", text: "Titration" },
              { id: "d", text: "Paper chromatography alone" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "IR spectroscopy",
                statement:
                  "Bonds absorb infrared at characteristic frequencies, identifying functional groups.",
              },
            ],
            steps: [
              {
                reasoning:
                  "IR spectra show absorption peaks for bonds such as O–H, C=O and C–H.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Infrared spectroscopy",
          },
        },
        {
          id: "cial-c-u6-pa-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the moles of repeat units in $56$ g of poly(ethene). The repeat unit has $M_r=28$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Polymer", "poly(ethene) [–CH₂–CH₂–]ₙ"],
              ["Mass", "56 g"],
              ["Mᵣ repeat unit", "28 g mol⁻¹"],
            ],
            {
              title: "Polymer repeat-unit data",
              caption: "n(repeat units) = mass ÷ Mᵣ.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "n(units)", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles from mass",
                statement: "$n=\\frac{m}{M}$ using repeat-unit molar mass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Poly(ethene) repeat unit –CH$_2$–CH$_2$– has $M_r=28$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n=\\frac{56}{28}$.",
                working: "\\frac{56}{28}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount is $2.0$ mol of repeat units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.0$ mol",
          },
        },
        {
          id: "cial-c-u6-pa-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how nylon is formed and why it is classified as a condensation polymer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nylon formation",
                statement:
                  "Diamine + dicarboxylic acid → polyamide with amide bonds and water eliminated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nylon forms from a diamine and a dicarboxylic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each amide bond forms by condensation, eliminating water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Loss of a small molecule at each linkage makes it condensation polymerisation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Nylon is therefore a polyamide condensation polymer.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Diamine + diacid lose water → polyamide",
          },
        },
        {
          id: "cial-c-u6-pa-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In $^{1}$H NMR, how many different hydrogen environments are present in ethanol?",
          response: {
            type: "numeric",
            parts: [{ label: "environments", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "$^{1}$H NMR",
                statement:
                  "Hydrogens in different chemical environments give separate signals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethanol CH$_3$CH$_2$OH has CH$_3$, CH$_2$ and OH hydrogen environments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are $3$ environments.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
          },
        },
        {
          id: "cial-c-u6-pa-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about addition polymers is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They form from unsaturated monomers with no by-product",
              },
              { id: "b", text: "They always eliminate water" },
              { id: "c", text: "They contain only carbon and hydrogen" },
              { id: "d", text: "They cannot be moulded" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Addition polymer",
                statement:
                  "C=C monomers link directly; no small molecule is eliminated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Poly(ethene), PVC and poly(propene) are formed without a by-product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Formed with no by-product",
          },
        },
        {
          id: "cial-c-u6-pa-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does mass spectrometry primarily provide for an organic compound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The pH of the sample" },
              { id: "b", text: "Molecular mass and fragmentation pattern" },
              { id: "c", text: "Separation of coloured pigments" },
              { id: "d", text: "Infrared absorption frequencies" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Mass spectrometry",
                statement:
                  "Ionisation and fragmentation give m/z peaks, including molecular ion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The molecular ion peak gives molar mass and fragments help identify structure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Molecular mass and fragments",
          },
        },
        {
          id: "cial-c-u6-pa-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the number of repeat units in a poly(ethene) chain of molar mass $2800$ g/mol. The repeat unit has $M_r=28$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Polymer", "poly(ethene) [–CH₂–CH₂–]ₙ"],
              ["Molar mass of chain", "2800 g mol⁻¹"],
              ["Mᵣ repeat unit", "28 g mol⁻¹"],
            ],
            {
              title: "Polymer chain data",
              caption: "Degree of polymerisation = M(chain) ÷ M(repeat).",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "units", answer: 100 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degree of polymerisation",
                statement:
                  "Number of repeat units = polymer molar mass / repeat-unit molar mass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each repeat unit contributes $M_r=28$ to the chain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units = $2800/28$.",
                working: "2800 \\div 28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are $100$ repeat units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$",
          },
        },
        {
          id: "cial-c-u6-pa-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Polymers and analytical techniques.",
          parts: [
            {
              label: "a",
              prompt:
                "Distinguish addition from condensation polymers with one example of each.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Give the monomer and repeat unit of poly(ethene).",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain what $R_f$ measures in chromatography.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State one use each of IR spectroscopy and mass spectrometry.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Polymers and analysis",
                statement:
                  "Addition polymers have no by-product; condensation polymers lose small molecules; Rf identifies separated spots.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Addition polymers form from unsaturated monomers without eliminating a molecule, e.g. poly(ethene).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Condensation polymers form with loss of water or HCl, e.g. nylon or Terylene.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The distinction is the presence or absence of a small-molecule by-product.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Monomer is ethene CH$_2$=CH$_2$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Repeat unit is –CH$_2$–CH$_2$–.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$R_f$ = distance moved by spot / distance moved by solvent front.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "It identifies a compound by comparison with a known $R_f$ value.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "IR identifies functional groups; mass spectrometry determines molecular mass/fragments.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Both uses stated correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) addition vs condensation (b) ethene/–CH2CH2– (c) Rf ratio (d) IR groups/MS mass",
          },
        },
        {
          id: "ciealc-u6-pa-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An unknown compound has molecular formula C₃H₈O. The table gives its spectroscopic data. (i) Identify the compound. (ii) Justify the identification using the data in the table.",
          figure: acctTable(
            ["Technique", "Data"],
            [
              ["Mass spectrometry", "M⁺ peak at m/z = 60"],
              [
                "IR spectroscopy",
                "broad O–H absorption ~3300 cm⁻¹; C–O absorption ~1050 cm⁻¹",
              ],
              [
                "¹H NMR",
                "δ 1.2, doublet, 6H; δ 4.0, septet, 1H; δ 2.3, broad singlet, 1H",
              ],
            ],
            {
              title: "Spectroscopic data for unknown C₃H₈O",
              caption:
                "M = 60 confirms C₃H₈O; NMR splitting reveals the carbon skeleton.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Spectroscopy",
                statement:
                  "IR shows O–H (alcohol); NMR doublet+septet = two equivalent CH₃ groups on one CH.",
              },
            ],
            steps: [
              {
                reasoning:
                  "IR broad O–H and C–O absorptions indicate an alcohol (not a carbonyl).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Doublet (6H) + septet (1H) shows two equivalent CH₃ groups attached to one CH — the CHOH group of propan-2-ol.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "M⁺ = 60 matches C₃H₈O; conclusion: propan-2-ol, (CH₃)₂CHOH.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Propan-2-ol, (CH₃)₂CHOH",
            commonErrors: [
              "Choosing propan-1-ol — it would show a triplet/quartet pattern, not doublet/septet.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-c-u6-polymers-analysis-notes",
      title: "Polymers and analytical techniques — revision notes",
      summary:
        "Addition vs condensation polymers, chromatography and spectroscopy.",
      sections: [
        {
          heading: "Polymers",
          body: "Addition: unsaturated monomer, C=C opens, no by-product — poly(ethene), PVC, poly(propene). Condensation: bifunctional monomers, lose H₂O/HCl — nylon (polyamide), Terylene (polyester), proteins. Identify by checking if a small molecule is eliminated.",
        },
        {
          heading: "Analysis",
          body: "Chromatography separates mixtures — $R_f$ identifies compounds. IR spectroscopy: functional groups via absorption frequencies. Mass spectrometry: molecular mass/fragmentation. NMR: H environments.",
        },
        {
          heading: "Exam checklist",
          body: "For polymer questions state monomer, repeat unit and type (addition/condensation) separately — each earns marks.",
        },
      ],
    },
  ],
};
