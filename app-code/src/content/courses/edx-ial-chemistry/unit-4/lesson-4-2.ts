import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  chromatographyFigure,
  processFigure,
  titrationApparatusFigure,
} from "../figures.ts";

export const lesson42: Lesson = {
  id: "edialchem-u4-lesson-4-2",
  code: "4-2",
  title: "Analysis and Identification",
  goal: "I CAN describe spectroscopic and chromatographic techniques for identifying organic compounds.",
  standards: ["IC4 Organic chemistry II", "Analytical techniques"],
  vocabulary: [
    {
      term: "Mass spectrometry",
      definition: "Technique measuring mass-to-charge ratio of ions.",
    },
    {
      term: "IR spectroscopy",
      definition:
        "Identifies functional groups by bond vibrations absorbing IR.",
    },
    {
      term: "Chromatography",
      definition: "Separates mixtures by differential movement through medium.",
    },
    {
      term: "R_f value",
      definition:
        "Retention factor = distance moved by substance / distance moved by solvent.",
    },
  ],
  concepts: [
    {
      id: "edialchem-u4-spec",
      title: "Mass and IR spectroscopy",
      skill: "Interpret mass spectra and IR spectra to identify compounds.",
      lesson: {
        sections: [
          {
            heading: "Mass spectrometry",
            figure: processFigure(
              [
                {
                  title: "Ionisation",
                  subtitle: "sample → positive ions",
                  icon: "zap",
                },
                {
                  title: "Acceleration + magnetic field",
                  subtitle: "heavier ions deflect less",
                  icon: "magnet",
                },
                {
                  title: "Detector",
                  subtitle: "peaks at each m/z value",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Mass spectrometry: ions separated by mass-to-charge ratio; molecular ion peak gives Mr.",
              },
            ),
            body: "Sample ionised → accelerated → magnetic field separates by m/z. Molecular ion peak = molecular mass. Fragment peaks identify structure. Base peak = most abundant fragment. Isotope peaks (Cl: 35/37; Br: 79/81) aid identification.",
          },
          {
            heading: "IR spectroscopy",
            figure: acctTable(
              ["Bond / group", "Wavenumber / cm⁻¹", "Appearance"],
              [
                ["O–H (alcohol/acid)", "3200–3600", "broad"],
                ["N–H (amine/amide)", "3300–3500", "medium"],
                ["C≡N (nitrile)", "~2200", "sharp, strong"],
                ["C=O (carbonyl)", "~1700", "strong, sharp"],
                ["C–H", "2850–3300", "several peaks"],
              ],
              {
                title: "IR absorption regions",
                caption:
                  "Each functional group absorbs IR at a characteristic wavenumber.",
              },
            ),
            body: "IR radiation absorbed by bonds vibrating. Each functional group absorbs at characteristic wavenumber: O–H ~3200-3600 cm⁻¹ (broad = alcohol/acid), C=O ~1700 cm⁻¹, C≡N ~2200 cm⁻¹, C–H ~2850-3300 cm⁻¹. Absence of O–H peak rules out alcohol/acid.",
          },
          {
            heading: "Combined techniques",
            figure: processFigure(
              [
                {
                  title: "Chromatography",
                  subtitle: "separate the mixture",
                  icon: "git-branch",
                },
                {
                  title: "Mass spec + IR + NMR",
                  subtitle: "mass, groups, structure",
                  icon: "microscope",
                },
                {
                  title: "Identification",
                  subtitle: "complete structure found",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "No single technique identifies a compound — they are used together.",
              },
            ),
            body: "Mass spec gives molecular formula/mass; IR gives functional groups; NMR gives carbon/hydrogen environment; chromatography separates components. Together provide complete structural identification.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "m/z = mass/charge ratio" },
          {
            name: "Key formula",
            statement: "R_f = distance substance / distance solvent",
          },
        ],
        workedExample: {
          problem:
            "An IR spectrum shows broad peak at 3300 cm⁻¹ and strong peak at 1710 cm⁻¹. What functional groups are present?",
          figure: acctTable(
            ["Peak / cm⁻¹", "Assignment", "Interpretation"],
            [
              ["3300 (broad)", "O–H stretch", "alcohol or carboxylic acid"],
              ["1710 (strong)", "C=O stretch", "carbonyl group present"],
              ["Combination", "–COOH", "carboxylic acid"],
            ],
            {
              title: "IR spectrum interpretation",
              caption:
                "Broad O–H + carbonyl C=O → –COOH functional group.",
            },
          ),
          solution:
            "Broad 3300 = O–H (alcohol or acid); 1710 = C=O (carbonyl). Likely carboxylic acid.",
        },
      },
      questions: [
        {
          id: "edialchem-spec-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the molecular ion peak in mass spectrometry show?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Molecular mass" },
              { id: "b", text: "Most abundant fragment" },
              { id: "c", text: "Number of carbons" },
              { id: "d", text: "Functional groups" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Molecular ion",
                statement: "Intact molecule ionised.",
              },
            ],
            steps: [
              {
                reasoning: "Peak at m/z = molecular mass.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Molecular mass",
          },
        },
        {
          id: "edialchem-spec-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What wavenumber region indicates an O–H bond in IR?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "~1400 cm⁻¹" },
              { id: "b", text: "~2200 cm⁻¹" },
              { id: "c", text: "~1700 cm⁻¹" },
              { id: "d", text: "~3300 cm⁻¹" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "IR",
                statement: "O–H ~3200-3600 cm⁻¹.",
              },
            ],
            steps: [
              {
                reasoning: "Broad peak = H-bonded O–H.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** ~3300 cm⁻¹",
          },
        },
        {
          id: "edialchem-spec-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how mass spectrometry can distinguish between ethanol and dimethyl ether (both C₂H₆O).",
          figure: acctTable(
            ["Fragment / m/z", "Ethanol CH₃CH₂OH", "Dimethyl ether CH₃OCH₃"],
            [
              ["46", "molecular ion M⁺", "molecular ion M⁺"],
              ["45", "M − H", "M − H"],
              ["31", "CH₂OH⁺ (strong)", "absent"],
              ["29", "C₂H₅⁺", "CHO⁺ (strong)"],
            ],
            {
              title: "Fragment patterns compared",
              caption:
                "Same molecular mass but different fragments identify each isomer.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mass spec",
                statement: "Fragment patterns differ.",
              },
            ],
            steps: [
              {
                reasoning: "Both have same molecular ion peak at m/z = 46.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethanol fragments: m/z 31 (CH₂OH⁺), 45 (M−H).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dimethyl ether fragments differently (m/z 45, 29).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Different fragmentation → distinguishable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fragment patterns differ despite same mass",
            commonErrors: ["Saying same mass = indistinguishable."],
          },
        },
        {
          id: "edialchem-spec-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe how IR spectroscopy identifies functional groups.",
          parts: [
            { label: "a", prompt: "Principle.", marks: 3 },
            { label: "b", prompt: "Key absorption regions.", marks: 4 },
            { label: "c", prompt: "Example interpretation.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "IR spectroscopy",
                statement: "Bond vibrations absorb IR.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "IR radiation passed through sample.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Bonds vibrate at specific frequencies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Absorbed frequencies → characteristic peaks.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "O–H: ~3200-3600 (broad).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "C=O: ~1700.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "C≡N: ~2200; C–H: ~2850-3300.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Each group unique fingerprint.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Example: 3300 broad + 1710 = carboxylic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "O–H confirms acid/alcohol; C=O confirms carbonyl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Combined = COOH.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "IR peaks identify functional groups",
            commonErrors: ["Confusing with mass spec."],
          },
        },
      ],
    },
    {
      id: "edialchem-u4-chromatography",
      title: "Chromatography and titrations",
      skill:
        "Describe chromatography types and use titrations to determine concentrations.",
      lesson: {
        sections: [
          {
            heading: "Chromatography",
            figure: chromatographyFigure({
              caption:
                "Paper chromatography: solvent front rises; each component moves at its own rate → R_f identifies it.",
            }),
            body: "Separates mixture components by differential movement. Paper chromatography: stationary = paper, mobile = solvent. Thin-layer: silica gel on glass. Gas chromatography: stationary = coating in column, mobile = carrier gas. R_f = distance substance/distance solvent — identifies compounds.",
          },
          {
            heading: "Titration of organic acids",
            figure: titrationApparatusFigure({
              caption:
                "Titrating a carboxylic acid with standard NaOH — phenolphthalein endpoint at pH ≈ 8–10.",
            }),
            body: "Carboxylic acids titrated with standard NaOH using phenolphthalein. c₁V₁ = c₂V₂. Used to determine acid content (e.g. ethanoic acid in vinegar). pH curves show weak acid vs strong acid differences.",
          },
          {
            heading: "Combined analysis",
            figure: processFigure(
              [
                {
                  title: "Separate",
                  subtitle: "chromatography isolates components",
                  icon: "git-branch",
                },
                {
                  title: "Characterise",
                  subtitle: "R_f + Mr + IR peaks",
                  icon: "microscope",
                },
                {
                  title: "Identify",
                  subtitle: "structure fully determined",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Combined analysis: chromatography, mass spec, IR and NMR together identify an unknown.",
              },
            ),
            body: "Unknown compound: chromatography separates components → each spot's R_f compared to knowns → mass spec gives molecular mass → IR gives functional groups → NMR gives structure. Complete identification possible.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "R_f = distance substance / distance solvent",
          },
          { name: "Key formula", statement: "c₁V₁ = c₂V₂" },
        ],
        workedExample: {
          problem:
            "A compound travels 3.2 cm while solvent travels 8.0 cm. Find R_f.",
          figure: acctTable(
            ["Measurement", "Distance / cm"],
            [
              ["Solvent front from baseline", "8.0"],
              ["Spot centre from baseline", "3.2"],
              ["R_f = 3.2 ÷ 8.0", "0.40"],
            ],
            {
              title: "R_f calculation",
              caption:
                "R_f = distance moved by substance ÷ distance moved by solvent.",
            },
          ),
          solution: "R_f = 3.2/8.0 = 0.40.",
        },
      },
      questions: [
        {
          id: "edialchem-chrom-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does R_f value measure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Melting point" },
              { id: "b", text: "Distance ratio in chromatography" },
              { id: "c", text: "pH of solution" },
              { id: "d", text: "Mass of compound" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "R_f",
                statement: "Substance distance / solvent distance.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Distance ratio",
          },
        },
        {
          id: "edialchem-chrom-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A spot moves 2.4 cm while solvent front moves 6.0 cm. Calculate R_f.",
          figure: acctTable(
            ["Distance", "Value / cm"],
            [
              ["Solvent front", "6.0"],
              ["Spot centre", "2.4"],
            ],
            {
              title: "Chromatography distances",
              caption: "R_f = spot distance ÷ solvent distance.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.4, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              { kind: "method", name: "R_f", statement: "Distance ratio." },
            ],
            steps: [
              { reasoning: "R_f = 2.4/6.0.", marks: 1, markCode: "M" },
              { reasoning: "= 0.40.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.40",
            commonErrors: ["Inverting ratio."],
          },
        },
        {
          id: "edialchem-chrom-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why different compounds have different R_f values.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromatography",
                statement:
                  "Different solubility/adsorption → different movement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compounds have different solubility in mobile phase.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Different attraction to stationary phase (adsorption).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balance determines speed of movement.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "More soluble in solvent → higher R_f; more attracted to stationary → lower R_f.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Different solubility/adsorption → different R_f",
            commonErrors: ["Saying all compounds move together."],
          },
        },
        {
          id: "edialchem-chrom-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe paper chromatography and its uses.",
          parts: [
            { label: "a", prompt: "Apparatus and procedure.", marks: 4 },
            { label: "b", prompt: "How separation works.", marks: 3 },
            { label: "c", prompt: "Uses and limitations.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Paper chromatography",
                statement: "Stationary paper, mobile solvent.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Baseline drawn near bottom of paper.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sample spotted on baseline; solvent in beaker.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Paper suspended so baseline above solvent level.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Cap to saturate atmosphere.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Solvent rises by capillary action.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Components separate by different solubility/adsorption.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Different R_f values identify components.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Uses: separating pigments, amino acids, drugs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Purity testing, forensic analysis.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Limitation: only separates, doesn't identify alone.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Paper chromatography separates by R_f",
            commonErrors: ["Saying it identifies compounds alone."],
          },
        },
        {
          id: "edialchem-chrom-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows R_f values for three components separated by paper chromatography, with reference R_f values for known compounds. Using the figure, (a) calculate the R_f of each unknown component, (b) identify which known compound each matches, and (c) state one limitation of using R_f alone for identification.",
          figure: acctTable(
            ["Spot", "Distance spot moved / cm", "Distance solvent front / cm"],
            [
              ["Unknown A", "4.8", "8.0"],
              ["Unknown B", "2.4", "8.0"],
              ["Unknown C", "6.4", "8.0"],
            ],
            {
              title: "Chromatography results",
              caption:
                "Reference R_f values: dye X = 0.60, dye Y = 0.30, dye Z = 0.80.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "R_f",
                statement:
                  "R_f = distance moved by substance ÷ distance moved by solvent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A: 4.8/8.0 = 0.60; B: 2.4/8.0 = 0.30; C: 6.4/8.0 = 0.80.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A matches dye X (0.60), B matches dye Y (0.30), C matches dye Z (0.80).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "R_f must be measured under identical conditions (same solvent, temperature).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "R_f only indicates likely identity — confirm with another technique (e.g. mass spec).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A=X (0.60), B=Y (0.30), C=Z (0.80); R_f alone is not proof",
            commonErrors: ["Inverting the R_f ratio."],
          },
        },
      ],
    },
  ],
};
