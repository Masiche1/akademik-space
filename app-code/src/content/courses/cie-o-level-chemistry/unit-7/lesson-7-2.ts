import type { Lesson } from "../../../types.ts";
import {
  titrationApparatusFigure,
  titrationCurveFigure,
  phScaleFigure,
  acctTable,
} from "../figures.ts";

export const lesson172: Lesson = {
  id: "olchem-u7-lesson-7-2",
  code: "7-2",
  title: "Titration and Indicators",
  goal: "I CAN describe titration procedure, indicators and pH curves.",
  standards: ["5070 7.2"],
  vocabulary: [
    {
      term: "Titration",
      definition: "Accurate method to find concentration of unknown solution.",
    },
    {
      term: "Burette",
      definition: "Graduated tube delivering measured volumes of solution.",
    },
    {
      term: "Pipette",
      definition: "Delivers fixed volume (usually 25 cm³) of solution.",
    },
    {
      term: "Conical flask",
      definition: "Container for titration — swirling without splashing.",
    },
    {
      term: "Endpoint",
      definition: "Point where indicator changes — reaction complete.",
    },
    {
      term: "Indicator",
      definition:
        "Substance changing colour near neutral point (litmus, methyl orange, phenolphthalein).",
    },
    {
      term: "Titration curve",
      definition: "Graph of pH vs volume added showing equivalence point.",
    },
    {
      term: "Equivalence point",
      definition: "Point where moles acid = moles alkali.",
    },
  ],
  concepts: [
    {
      id: "olchem-u7-titration",
      title: "Titration procedure",
      skill:
        "Describe acid–alkali titration and choose appropriate indicators.",
      lesson: {
        sections: [
          {
            heading: "Procedure",
            figure: titrationApparatusFigure({
              caption:
                "Titration setup: burette (known solution) above a conical flask holding pipetted analyte + indicator.",
            }),
            body: "1. Rinse burette with solution, fill with known concentration\n2. Pipette fixed volume (25 cm³) of unknown into conical flask\n3. Add 2-3 drops indicator\n4. Titrate: add solution, swirl, until colour just changes\n5. Record volume; repeat for concordant titres (±0.1 cm³)\n6. Calculate concentration",
          },
          {
            heading: "Indicators",
            figure: phScaleFigure({
              caption:
                "Each indicator changes colour over a different pH range — choose one matching the steep part of the curve.",
            }),
            body: "| Indicator | Acid | Neutral | Alkali | Use for |\n|---|---|---|---|---|\n| Litmus | red | purple | blue | rough only |\n| Methyl orange | red | orange | yellow | strong acid-strong base |\n| Phenolphthalein | colourless | colourless | pink | strong base titrations |",
          },
          {
            heading: "Calculations",
            figure: titrationCurveFigure({
              startPH: 1,
              endPH: 13,
              eqPH: 7,
              eqV: 20,
              maxV: 40,
              xLabel: "volume of acid added / cm³",
              caption:
                "At the equivalence point (steepest part) moles of acid = moles of base — use n = cV on both sides.",
            }),
            body: "At endpoint: n(acid) = n(alkali) for 1:1 reaction.\nc₁V₁ = c₂V₂ (when ratio 1:1).\n\nUse moles: n = c×V for each, apply mole ratio.",
          },
        ],
        keyFormulas: [
          {
            name: "Titration",
            statement: "$n_{acid} = n_{base}\\ \\text{at endpoint (1:1)}$",
          },
        ],
        workedExample: {
          problem:
            "25 cm³ of 0.1 mol/dm³ NaOH needs 20 cm³ HCl. Find HCl concentration.",
          figure: titrationCurveFigure({
            startPH: 13,
            endPH: 1,
            eqPH: 7,
            eqV: 20,
            maxV: 40,
            xLabel: "volume of HCl added / cm³",
            caption:
              "Equivalence at 20.0 cm³ HCl — the volume used in the calculation.",
          }),
          solution:
            "n(NaOH) = 0.1 × 0.025 = 0.0025 mol. HCl 1:1 → n(HCl) = 0.0025 mol. c = 0.0025/0.020 = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "olchem-u7-titration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the endpoint in a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Indicator colour change" },
              { id: "b", text: "Start of experiment" },
              { id: "c", text: "Maximum volume" },
              { id: "d", text: "Equivalence point of pH 7" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endpoint",
                statement: "Indicator colour change = reaction complete.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{colour change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Indicator colour change",
            commonErrors: [
              "Endpoint vs equivalence — endpoint is observed colour change.",
            ],
          },
        },
        {
          id: "olchem-u7-titration-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is phenolphthalein suitable for titrating strong acid with strong base?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indicator choice",
                statement: "Colour change near pH 7-10.",
              },
            ],
            steps: [
              {
                reasoning: "Changes colour in alkaline range.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Matches equivalence point region.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Phenolphthalein changes colour around pH 8-10, which coincides with the steep part of the titration curve near the equivalence point for strong acid–strong base.",
            commonErrors: [
              "Saying litmus is better — it changes over wide range.",
            ],
          },
        },
        {
          id: "olchem-u7-titration-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "25 cm³ of NaOH solution needs 18.5 cm³ of 0.2 mol/dm³ HCl. Calculate NaOH concentration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n acid = n base (1:1).",
              },
            ],
            steps: [
              {
                reasoning: "n(HCl) = 0.2 × 0.0185 = 0.0037 mol.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(NaOH) = 0.0037 mol.", marks: 1, markCode: "M" },
              { reasoning: "c(NaOH) = 0.0037/0.025.", marks: 1, markCode: "M" },
              { reasoning: "= 0.148 mol/dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.148 mol/dm³",
            commonErrors: ["Using cm³ directly — convert to dm³."],
          },
        },
        {
          id: "olchem-u7-titration-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe an acid–alkali titration to find the concentration of an unknown alkali.",
          figure: titrationApparatusFigure({
            caption:
              "Burette of known acid, pipette of 25.0 cm³ unknown alkali + indicator in the flask.",
          }),
          parts: [
            { label: "a", prompt: "Describe the apparatus setup.", marks: 3 },
            { label: "b", prompt: "Describe the procedure.", marks: 4 },
            {
              label: "c",
              prompt: "State how concentration is calculated.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "Burette+pipette+flask+indicator.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Burette with known acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pipette 25 cm³ unknown + indicator.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Conical flask under burette.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Titrate to colour change.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Record volume; repeat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Concordant titres ±0.1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use mean titre.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "n=cV for both; ratio 1:1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve for unknown c.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) burette+pipette+flask (b) titrate→repeat→mean (c) n=cV",
            commonErrors: ["In (b) not repeating for concordant results."],
          },
        },
        {
          id: "olchem-u7-titration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which piece of apparatus delivers a measured variable volume of solution during a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beaker" },
              { id: "b", text: "Pipette" },
              { id: "c", text: "Burette" },
              { id: "d", text: "Filter funnel" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Apparatus",
                statement: "Burette = variable volume.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{burette}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Burette",
            commonErrors: ["Pipette delivers a fixed volume."],
          },
        },
        {
          id: "olchem-u7-titration-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which indicator is best for titrating a weak acid with a strong base?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Litmus" },
              { id: "b", text: "Phenolphthalein" },
              { id: "c", text: "None is suitable" },
              { id: "d", text: "Methyl orange" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Indicator choice",
                statement: "Change near equivalence pH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{phenolphthalein}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Phenolphthalein",
            commonErrors: ["Methyl orange changes in acidic range, too early."],
          },
        },
        {
          id: "olchem-u7-titration-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$20.0$ cm³ of $0.10$ mol dm⁻³ NaOH is neutralised by $25.0$ cm³ of HCl. Calculate the concentration of the HCl.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.08 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n acid = n base (1:1).",
              },
            ],
            steps: [
              {
                reasoning:
                  "$c = \\frac{0.10 \\times 20.0}{25.0} = 0.08$ mol dm⁻³.",
                working: "c = \\frac{0.10 \\times 20.0}{25.0} = 0.08",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.08$ mol dm⁻³",
            commonErrors: ["Inverting the volumes."],
          },
        },
        {
          id: "olchem-u7-titration-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "$25.0$ cm³ of $0.20$ mol dm⁻³ KOH needs $20.0$ cm³ of HCl for neutralisation. Calculate the concentration of the HCl.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.25 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "c₁V₁ = c₂V₂ for 1:1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$c = \\frac{0.20 \\times 25.0}{20.0} = 0.25$ mol dm⁻³.",
                working: "c = \\frac{0.20 \\times 25.0}{20.0} = 0.25",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.25$ mol dm⁻³",
            commonErrors: ["Forgetting volumes are in cm³ but ratio works."],
          },
        },
        {
          id: "olchem-u7-titration-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is a titration repeated until concordant results are obtained?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To change the indicator" },
              { id: "b", text: "It is required by law" },
              { id: "c", text: "To use up more solution" },
              { id: "d", text: "To improve accuracy and reliability" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Concordant titres",
                statement: "Repeats improve accuracy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{repeat} \\to \\text{accuracy}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** To improve accuracy and reliability",
            commonErrors: ["Thinking one reading is enough."],
          },
        },
        {
          id: "olchem-u7-titration-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Titres recorded in a titration are $24.6$, $24.8$ and $25.0$ cm³. Calculate the mean titre.",
          figure: acctTable(
            ["Trial", "Titre / cm³"],
            [
              ["1", "24.6"],
              ["2", "24.8"],
              ["3", "25.0"],
            ],
            {
              caption:
                "Check whether all three titres are concordant before averaging.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 24.8, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\frac{\\text{sum}}{\\text{number of readings}}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{24.6+24.8+25.0}{3} = 24.8$ cm³.",
                working: "\\text{mean} = \\frac{74.4}{3} = 24.8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$24.8$ cm³",
            commonErrors: ["Including an anomalous result."],
          },
        },
        {
          id: "olchem-u7-titration-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pipette is used in a titration to measure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the temperature" },
              { id: "b", text: "a fixed volume of solution" },
              { id: "c", text: "the mass of a solid" },
              { id: "d", text: "a variable volume" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pipette",
                statement: "Fixed volume (e.g. 25.0 cm³).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fixed volume}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** a fixed volume of solution",
            commonErrors: ["Confusing with burette (variable)."],
          },
        },
        {
          id: "olchem-u7-titration-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "$25.0$ cm³ of NaOH solution is titrated with $0.150$ mol dm⁻³ HCl; the mean titre is $30.0$ cm³. Calculate the concentration of the NaOH solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n acid = n base (1:1).",
              },
            ],
            steps: [
              {
                reasoning: "n(HCl) = $0.150 \\times 0.0300 = 0.0045$ mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(NaOH) = 0.0045 mol (1:1).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(NaOH) = $0.0045 / 0.0250$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= $0.18$ mol dm⁻³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.18$ mol dm⁻³",
            commonErrors: ["Using cm³ directly without converting to dm³."],
          },
        },
        {
          id: "olchem-u7-titration-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is added to the conical flask before the titration begins?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium chloride" },
              { id: "b", text: "Nothing" },
              { id: "c", text: "Indicator" },
              { id: "d", text: "A catalyst" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "Indicator added to flask.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{indicator}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Indicator",
            commonErrors: ["Indicator goes in the flask, not the burette."],
          },
        },
        {
          id: "olchem-u7-titration-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "$20.0$ cm³ of $0.10$ mol dm⁻³ H₂SO₄ is titrated with $0.10$ mol dm⁻³ NaOH ($\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$). Calculate the volume of NaOH required.",
          figure: acctTable(
            [
              "Species",
              "Mole ratio",
              "Concentration / mol dm⁻³",
              "Volume / cm³",
            ],
            [
              ["H₂SO₄", "1", "0.10", "20.0"],
              ["NaOH", "2", "0.10", "?"],
            ],
            {
              caption:
                "The 1 : 2 mole ratio means twice as many moles of NaOH are needed.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 40 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration ratio",
                statement: "1 mol H₂SO₄ : 2 mol NaOH.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(H₂SO₄) = $0.10 \\times 0.0200 = 0.0020$ mol → n(NaOH) = $0.0040$ mol.",
                working: "n(NaOH) = 2 \\times 0.0020 = 0.0040",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V(NaOH) = $0.0040 / 0.10 = 0.040$ dm³ = $40$ cm³.",
                working:
                  "V = \\frac{0.0040}{0.10} = 0.040\\text{ dm}^3 = 40\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$ cm³",
            commonErrors: [
              "Using a 1:1 ratio — H₂SO₄ needs 2 mol NaOH per mol.",
            ],
          },
        },
        {
          id: "olchem-u7-titration-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how an indicator is chosen for an acid–alkali titration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Indicator choice",
                statement: "Change within steep part of curve.",
              },
            ],
            steps: [
              {
                reasoning: "Consider the strengths of acid and base.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Choose indicator that changes colour within the steep portion near the equivalence point.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ensures endpoint ≈ equivalence point → accurate result.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The indicator is chosen so its colour change occurs within the steep part of the titration curve near the equivalence point, so the observed endpoint matches the true equivalence point.",
            commonErrors: [
              "Choosing an indicator by colour preference rather than curve shape.",
            ],
          },
        },
        {
          id: "olchem-u7-titration-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe an acid–alkali titration experiment to find the concentration of an unknown solution.",
          parts: [
            { label: "a", prompt: "Describe the apparatus setup.", marks: 3 },
            { label: "b", prompt: "Describe the procedure.", marks: 3 },
            {
              label: "c",
              prompt: "State how the concentration is calculated.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "Burette + pipette + flask + indicator.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Burette filled with known solution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Pipette fixed volume of unknown + indicator in flask.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Flask under burette on white tile.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add solution, swirl, until colour just changes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Record volume; repeat for concordant titres.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use mean titre.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "n = c × V for both solutions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Apply mole ratio; solve for unknown c.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) burette+pipette+flask+indicator (b) titrate→repeat→mean (c) n=cV ratio",
            commonErrors: ["In (b) using only one titre."],
          },
        },
      ],
    },
    {
      id: "olchem-u7-ph-curves",
      title: "pH curves",
      skill: "Interpret titration curves for different acid–base combinations.",
      lesson: {
        sections: [
          {
            heading: "Types of curves",
            figure: titrationCurveFigure({
              startPH: 1,
              endPH: 13,
              eqPH: 7,
              eqV: 25,
              maxV: 50,
              caption:
                "Strong acid + strong base: steepest curve, equivalence at pH 7. Weak partners give a less steep curve and an equivalence pH ≠ 7.",
            }),
            body: "| Combination | Equivalence pH | Curve shape |\n|---|---|---|\n| Strong acid + strong base | 7 | steep drop |\n| Strong acid + weak base | <7 | less steep |\n| Weak acid + strong base | >7 | less steep |\n| Weak acid + weak base | ~7 | very gradual |",
          },
          {
            heading: "Reading the curve",
            figure: titrationCurveFigure({
              startPH: 3,
              endPH: 13,
              eqPH: 9,
              eqV: 25,
              maxV: 50,
              caption:
                "Weak acid + strong base: buffer region before the equivalence point; equivalence pH above 7 (salt hydrolysis).",
            }),
            body: "- Equivalence point = steepest part\n- pH at equivalence depends on strengths\n- Buffer regions: gradual pH change near weak acid pKa",
          },
          {
            heading: "Indicator selection",
            figure: titrationCurveFigure({
              startPH: 1,
              endPH: 13,
              eqPH: 7,
              eqV: 25,
              maxV: 50,
              caption:
                "Pick an indicator whose colour change sits inside the steep part of the curve, so endpoint ≈ equivalence point.",
            }),
            body: "Choose indicator that changes colour within the steep portion of the curve — so endpoint ≈ equivalence point.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does weak acid + strong base give equivalence pH > 7?",
          figure: titrationCurveFigure({
            startPH: 3,
            endPH: 13,
            eqPH: 9,
            eqV: 25,
            maxV: 50,
            caption:
              "Weak acid + strong base curve: the equivalence point sits above pH 7 because the salt formed hydrolyses.",
          }),
          solution:
            "At equivalence, solution contains only salt of weak acid + strong base — the anion hydrolyses to give alkaline solution.",
        },
      },
      questions: [
        {
          id: "olchem-u7-ph-curves-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the equivalence point on a titration curve?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Start of titration" },
              { id: "b", text: "End of curve" },
              { id: "c", text: "pH = 7 always" },
              { id: "d", text: "Steepest part of curve" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalence point",
                statement: "Steepest point where moles equal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{steepest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Steepest part of curve",
            commonErrors: ["Assuming always pH 7."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the equivalence point pH above 7 for weak acid + strong base?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "Weak acid anion gives alkaline solution.",
              },
            ],
            steps: [
              {
                reasoning: "Salt of weak acid + strong base.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Anion hydrolyses → OH⁻ → pH>7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At equivalence the solution contains the salt of a weak acid and strong base; the anion hydrolyses producing OH⁻ ions, making the solution alkaline (pH > 7).",
            commonErrors: [
              "Saying 'acid is stronger' — it's about salt hydrolysis.",
            ],
          },
        },
        {
          id: "olchem-u7-ph-curves-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare titration curves for strong acid–strong base vs weak acid–strong base.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Curves",
                statement: "Weak acid: less steep, equivalence pH>7.",
              },
            ],
            steps: [
              { reasoning: "Strong: steep, pH 7.", marks: 1, markCode: "M" },
              {
                reasoning: "Weak: gradual start, less steep.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equivalence pH >7 for weak.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude comparison.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Strong acid–strong base: steep curve, equivalence at pH 7. Weak acid–strong base: less steep (buffer region), equivalence above pH 7.",
            commonErrors: ["Saying weak curve is 'flatter overall'."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe and interpret titration curves.",
          figure: titrationCurveFigure({
            startPH: 1,
            endPH: 13,
            eqPH: 7,
            eqV: 25,
            maxV: 50,
            caption:
              "Reference strong acid–strong base curve for comparison with weaker systems.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe strong acid–strong base curve.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe weak acid–strong base curve.",
              marks: 3,
            },
            { label: "c", prompt: "Explain indicator selection.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Titration curves",
                statement: "Shape depends on acid/base strength.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Steep, pH 7 eq.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Full range ~1-13.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Less steep, buffer region.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Eq pH >7.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Indicator must change near eq.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Within steep portion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ensures accurate endpoint.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) steep pH7 (b) less steep pH>7 (c) change near eq",
            commonErrors: ["In (c) choosing indicator by colour preference."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a strong acid–strong base titration, the pH at the equivalence point is approximately...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "14" },
              { id: "c", text: "7" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equivalence point",
                statement: "Strong+strong → pH 7.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "pH = 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 7",
            commonErrors: ["Assuming every titration ends at pH 7."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which titration gives an equivalence point below pH 7?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weak acid + strong base" },
              { id: "b", text: "Strong acid + weak base" },
              { id: "c", text: "Strong acid + strong base" },
              { id: "d", text: "Weak acid + weak base" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Curve types",
                statement: "Strong acid + weak base → pH < 7.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pH} < 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Strong acid + weak base",
            commonErrors: ["Weak acid + strong base gives pH > 7."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A solution has $[\\text{OH}^-] = 1.0 \\times 10^{-2}$ mol dm⁻³. Calculate the pH.",
          response: { type: "numeric", parts: [{ label: "a", answer: 12 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH/pOH", statement: "$pH + pOH = 14$" },
            ],
            steps: [
              {
                reasoning: "$pOH = 2$, so $pH = 14 - 2 = 12$.",
                working: "pOH = 2 \\Rightarrow pH = 12",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$12$",
            commonErrors: ["Answering 2 — that is pOH, not pH."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A solution has $[\\text{H}^+] = 1.0 \\times 10^{-5}$ mol dm⁻³. Calculate the pH.",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "$pH = -\\log[\\text{H}^+]$",
              },
            ],
            steps: [
              {
                reasoning: "$pH = -\\log(10^{-5}) = 5$.",
                working: "pH = -\\log(10^{-5}) = 5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Answering -5 instead of 5."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a weak acid–strong base titration curve, the buffer region is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a gradual pH change before the equivalence point",
              },
              { id: "b", text: "after the endpoint" },
              { id: "c", text: "a flat line at pH 14" },
              { id: "d", text: "the steep vertical drop" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Buffer region",
                statement: "Resists pH change.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradual rise}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** a gradual pH change before the equivalence point",
            commonErrors: ["Confusing buffer region with equivalence point."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A solution has $pOH = 3.0$. Calculate the pH.",
          response: { type: "numeric", parts: [{ label: "a", answer: 11 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH/pOH", statement: "$pH + pOH = 14$" },
            ],
            steps: [
              {
                reasoning: "$pH = 14 - 3 = 11$.",
                working: "pH = 14 - 3 = 11",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$11$",
            commonErrors: ["Answering 3 — that is pOH."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which indicator is suitable for a weak acid–strong base titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "None is suitable" },
              { id: "b", text: "Litmus" },
              { id: "c", text: "Methyl orange" },
              { id: "d", text: "Phenolphthalein" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Indicator choice",
                statement: "Equivalence pH > 7.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{phenolphthalein}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Phenolphthalein",
            commonErrors: ["Methyl orange changes too early in acidic range."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the titration curve for a weak acid is less steep than for a strong acid.",
          figure: titrationCurveFigure({
            startPH: 3,
            endPH: 13,
            eqPH: 9,
            eqV: 25,
            maxV: 50,
            caption:
              "Weak acid curve: gradual buffer region, then a steep jump only near the equivalence point.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weak acid",
                statement: "Partially ionised → buffer region.",
              },
            ],
            steps: [
              {
                reasoning: "Weak acid is only partially ionised.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Buffer region resists pH change as base added.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH rises gradually before equivalence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Steep section only near equivalence point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A weak acid is only partially ionised and its buffer region resists pH change, so the pH rises gradually until near the equivalence point where it jumps steeply — unlike a strong acid whose curve is steep throughout.",
            commonErrors: [
              "Saying weak acid curve is 'flat overall' — it still has a steep section.",
            ],
          },
        },
        {
          id: "olchem-u7-ph-curves-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The equivalence point on a titration curve is where...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "moles of acid equal moles of base" },
              { id: "b", text: "the curve ends" },
              { id: "c", text: "pH is always 7" },
              { id: "d", text: "the indicator changes colour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalence point",
                statement: "Moles equal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "n_{acid} = n_{base}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** moles of acid equal moles of base",
            commonErrors: ["Endpoint (colour change) ≠ equivalence point."],
          },
        },
        {
          id: "olchem-u7-ph-curves-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A solution has $[\\text{H}^+] = 1.0 \\times 10^{-9}$ mol dm⁻³. Calculate the pH.",
          response: { type: "numeric", parts: [{ label: "a", answer: 9 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "$pH = -\\log[\\text{H}^+]$",
              },
            ],
            steps: [
              {
                reasoning: "$pH = -\\log(10^{-9}) = 9$.",
                working: "pH = -\\log(10^{-9}) = 9",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Thinking pH cannot exceed 7 — very dilute alkali has pH > 7.",
            ],
          },
        },
        {
          id: "olchem-u7-ph-curves-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how salt hydrolysis affects the pH at the equivalence point of a weak acid–strong base titration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "Weak acid anion → alkaline.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equivalence solution contains salt of weak acid + strong base.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The anion hydrolyses, producing OH⁻ ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solution is alkaline, pH > 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At equivalence the solution contains the salt of a weak acid and strong base; the anion hydrolyses to produce OH⁻ ions, so the solution is alkaline with pH > 7.",
            commonErrors: [
              "Saying the weak acid 'makes it acidic' — it is the salt anion.",
            ],
          },
        },
        {
          id: "olchem-u7-ph-curves-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe and interpret titration curves for different acid–base combinations.",
          parts: [
            {
              label: "a",
              prompt: "Describe the strong acid–strong base curve.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the weak acid–strong base curve.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how an indicator is selected from the curve.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Titration curves",
                statement: "Shape depends on acid/base strength.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Steep curve, equivalence at pH 7.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Full pH range ~1–13.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct description.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Less steep, buffer region before equivalence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Equivalence pH > 7.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct description.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Indicator must change within steep portion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ensures endpoint ≈ equivalence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) steep pH7 (b) less steep pH>7 (c) change near eq",
            commonErrors: [
              "In (c) choosing indicator without reference to curve.",
            ],
          },
        },
        {
          id: "cieolc-u7-ph-curves-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows pH measurements during the titration of $25.0$ cm³ of sodium hydroxide solution with $0.100$ mol/dm³ hydrochloric acid. (a) State the volume of HCl at the equivalence point. (b) Calculate the concentration of the sodium hydroxide solution.",
          figure: acctTable(
            ["Volume of HCl added / cm³", "pH"],
            [
              ["0.0", "13.0"],
              ["10.0", "12.9"],
              ["20.0", "12.7"],
              ["24.0", "11.9"],
              ["24.8", "10.5"],
              ["25.0", "7.0"],
              ["25.2", "3.5"],
              ["26.0", "2.1"],
              ["30.0", "1.3"],
            ],
            {
              title: "Titration data — NaOH (flask) vs HCl (burette)",
              caption:
                "The equivalence point is where the pH changes most steeply.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "equivalence volume", answer: 25.0, unit: "cm³" },
              {
                label: "NaOH concentration",
                answer: 0.1,
                unit: "mol/dm³",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equivalence point",
                statement:
                  "pH changes most steeply where moles of acid = moles of base.",
              },
              {
                kind: "formula",
                name: "Titration calculation",
                statement: "n = cV; 1:1 mole ratio for NaOH + HCl.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The steepest pH jump is between 24.8 and 25.2 cm³ — the equivalence volume is 25.0 cm³.",
                working: "V_{eq} = 25.0\\ \\text{cm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(HCl) = cV = 0.100 × 0.0250.",
                working:
                  "n = 0.100 \\times 0.0250 = 2.50 \\times 10^{-3}\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 ratio → n(NaOH) = 2.50×10⁻³ mol.",
                working: "n(\\text{NaOH}) = 2.50 \\times 10^{-3}\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(NaOH) = n/V = 2.50×10⁻³ ÷ 0.0250.",
                working:
                  "c = \\frac{2.50 \\times 10^{-3}}{0.0250} = 0.100\\ \\text{mol dm}^{-3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Equivalence at 25.0 cm³ HCl; [NaOH] = 0.100 mol/dm³",
            commonErrors: [
              "Reading the equivalence point as the pH = 7 row rather than the steepest change.",
              "Forgetting to convert cm³ to dm³.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u7-titration-notes",
      title: "Titration and pH curves — revision notes",
      summary: "Titration procedure, indicators, curve interpretation.",
      sections: [
        {
          heading: "Key facts",
          body: "Endpoint = indicator change. Equivalence = steepest point. Strong+strong → pH7 steep. Weak+strong → pH>7 less steep. Phenolphthalein for strong base, methyl orange for strong acid.",
        },
        {
          heading: "Exam technique",
          body: "- Repeat for concordant titres (±0.1 cm³).\n- Indicator chosen by curve steep region.\n- Salt hydrolysis explains eq pH.",
        },
      ],
    },
  ],
};
