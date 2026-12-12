import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  titrationApparatusFigure,
  titrationCurveFigure,
} from "../figures.ts";

export const lesson172: Lesson = {
  id: "ciecy-u7-lesson-7-2",
  code: "7-2",
  title: "Titration and Indicators",
  goal: "I CAN describe titration procedure, indicators and pH curves.",
  standards: ["0654 7.2"],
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
      id: "ciecy-u7-titration",
      title: "Titration procedure",
      skill:
        "Describe acid–alkali titration and choose appropriate indicators.",
      lesson: {
        sections: [
          {
            heading: "Procedure",
            figure: titrationApparatusFigure(),
            body: "1. Rinse burette with solution, fill with known concentration\n2. Pipette fixed volume (25 cm³) of unknown into conical flask\n3. Add 2-3 drops indicator\n4. Titrate: add solution, swirl, until colour just changes\n5. Record volume; repeat for concordant titres (±0.1 cm³)\n6. Calculate concentration",
          },
          {
            heading: "Indicators",
            figure: acctTable(
              ["Indicator", "Colour in acid", "Colour in alkali", "pH range"],
              [
                ["Litmus", "Red", "Blue", "4.5–8.3"],
                ["Methyl orange", "Red", "Yellow", "3.1–4.4"],
                ["Phenolphthalein", "Colourless", "Pink", "8.3–10.0"],
              ],
              {
                caption:
                  "Choose an indicator whose range matches the steep part of the curve.",
              },
            ),
            body: "| Indicator | Acid | Neutral | Alkali | Use for |\n|---|---|---|---|---|\n| Litmus | red | purple | blue | rough only |\n| Methyl orange | red | orange | yellow | strong acid-strong base |\n| Phenolphthalein | colourless | colourless | pink | strong base titrations |",
          },
          {
            heading: "Calculations",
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
          figure: titrationApparatusFigure({
            caption:
              "Read the burette volume at the endpoint for the HCl used.",
          }),
          solution:
            "n(NaOH) = 0.1 × 0.025 = 0.0025 mol. HCl 1:1 → n(HCl) = 0.0025 mol. c = 0.0025/0.020 = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u7-titration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the endpoint in a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Maximum volume" },
              { id: "b", text: "Equivalence point of pH 7" },
              { id: "c", text: "Indicator colour change" },
              { id: "d", text: "Start of experiment" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Indicator colour change",
            commonErrors: [
              "Endpoint vs equivalence — endpoint is observed colour change.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q2",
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
          id: "ciecy-u7-titration-q3",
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
          id: "ciecy-u7-titration-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe an acid–alkali titration to find the concentration of an unknown alkali.",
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
          id: "ciecy-u7-titration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which piece of apparatus delivers an accurate fixed volume of the unknown solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beaker" },
              { id: "b", text: "Pipette" },
              { id: "c", text: "Burette" },
              { id: "d", text: "Funnel" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration apparatus",
                statement: "A pipette measures a fixed volume accurately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The burette measures variable volume; the pipette gives a fixed volume.",
                working: "\\text{pipette}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Pipette",
            commonErrors: [
              "Choosing burette — it measures variable volume delivered.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What are concordant titres?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any two volumes" },
              { id: "b", text: "Volumes measured in different units" },
              { id: "c", text: "The largest and smallest volumes" },
              { id: "d", text: "Volumes agreeing within about 0.1 cm³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Concordant titres",
                statement: "Repeat titres that agree within a small tolerance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Concordant titres are close, usually within ±0.1 cm³.",
                working: "\\pm 0.1\\ \\text{cm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Volumes agreeing within about 0.1 cm³",
            commonErrors: [
              "Thinking concordant means identical to the last digit.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the burette rinsed with the solution it will contain before filling?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Apparatus rinsing",
                statement:
                  "Rinsing prevents dilution of the titrant by residual water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water left in the burette would dilute the solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rinsing with the solution ensures concentration is unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Rinsing removes water so the titrant is not diluted and its concentration remains accurate.",
            commonErrors: [
              "Rinsing with distilled water immediately before filling.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "25.0 cm³ of 0.15 mol/dm³ NaOH is neutralised by 15.0 cm³ of acid. Calculate the acid concentration in mol/dm³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.25, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n(acid) = n(base) for a 1:1 reaction; c = n/V.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(NaOH) = 0.15 × 0.0250 = 0.00375 mol, so n(acid) = 0.00375 mol.",
                working: "n = 0.15 \\times 0.0250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(acid) = 0.00375 ÷ 0.0150 = 0.25 mol/dm³.",
                working: "c = 0.00375 / 0.0150",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.25 mol/dm³",
            commonErrors: ["Using cm³ instead of dm³ for either volume."],
          },
        },
        {
          id: "ciecy-u7-titration-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe how to perform an accurate acid–alkali titration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration procedure",
                statement:
                  "Measure fixed volume, add indicator, titrate to endpoint, repeat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pipette a fixed volume of one solution into a conical flask.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add a suitable indicator.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Titrate from the burette, swirling until the colour just changes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Record the titre and repeat until concordant results are obtained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pipette the unknown, add indicator, titrate to the endpoint, record the volume and repeat for concordant titres.",
            commonErrors: [
              "Using the conical flask as the measuring device for variable volume.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which indicator is most suitable when titrating a strong acid with a weak base?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phenolphthalein" },
              { id: "b", text: "Bromothymol blue only" },
              { id: "c", text: "Litmus only" },
              { id: "d", text: "Methyl orange" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indicator choice",
                statement:
                  "The indicator must change within the steep part of the curve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strong acid + weak base has an acidic equivalence point, so methyl orange changes in the right region.",
                working: "\\text{methyl orange}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Methyl orange",
            commonErrors: [
              "Choosing phenolphthalein, which changes too late for an acidic equivalence point.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between the endpoint and the equivalence point in a titration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endpoint vs equivalence",
                statement:
                  "Endpoint is observed colour change; equivalence is equal moles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equivalence point is when moles of acid and base are equal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Endpoint is the indicator colour change used to detect it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A good indicator makes endpoint very close to equivalence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They are not always exactly identical.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Equivalence is the point of equal moles; endpoint is the observed indicator change, chosen to be close to equivalence.",
            commonErrors: [
              "Treating endpoint and equivalence as exactly the same in all cases.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q12",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Plan an investigation to find the concentration of an unknown sodium hydroxide solution using hydrochloric acid.",
          parts: [
            { label: "a", prompt: "List the apparatus needed.", marks: 3 },
            {
              label: "b",
              prompt: "Describe the titration procedure.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe how the concentration is calculated.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration investigation",
                statement:
                  "Burette, pipette, flask and indicator; repeat for concordant titres.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Burette for HCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pipette for NaOH and conical flask.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Suitable indicator.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add indicator to pipetted NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Titrate to endpoint and record volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat until concordant and use mean.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Calculate n(HCl) = cV.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use 1:1 mole ratio for NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Divide by NaOH volume to find concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) burette/pipette/flask/indicator (b) titrate→repeat→mean (c) n=cV and 1:1 ratio",
            commonErrors: ["In (c) forgetting to convert cm³ to dm³."],
          },
        },
        {
          id: "ciecy-u7-titration-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why are titrations repeated until concordant results are obtained?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To use up all the solution" },
              { id: "b", text: "To check reliability and reduce random error" },
              { id: "c", text: "To make the flask warmer" },
              { id: "d", text: "To change the indicator" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Reliability",
                statement: "Repeat measurements improve reliability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Concordant titres show the result is repeatable and reliable.",
                working: "\\text{repeat} \\rightarrow \\text{reliable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** To check reliability and reduce random error",
            commonErrors: [
              "Thinking repeats are only needed if the first result looks wrong.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the purpose of swirling the conical flask during a titration?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Mixing",
                statement:
                  "Swirling mixes the titrant evenly throughout the solution.",
              },
            ],
            steps: [
              {
                reasoning: "It ensures added solution is mixed uniformly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This gives a sharp, accurate endpoint.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Swirling mixes the titrant evenly so the indicator changes sharply at the true endpoint.",
            commonErrors: [
              "Using a glass rod unnecessarily — swirling is sufficient.",
            ],
          },
        },
        {
          id: "ciecy-u7-titration-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three titres are 18.3 cm³, 18.5 cm³ and 18.4 cm³. Calculate the mean titre in cm³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 18.4, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean titre",
                statement:
                  "Mean = sum of concordant titres ÷ number of titres.",
              },
            ],
            steps: [
              {
                reasoning: "All three titres are concordant.",
                working: "18.3 + 18.5 + 18.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean = 55.2 ÷ 3 = 18.4 cm³.",
                working: "55.2 / 3 = 18.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18.4 cm³",
            commonErrors: ["Including a non-concordant titre in the mean."],
          },
        },
        {
          id: "ciecy-u7-titration-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the importance of accuracy and reliability in a titration experiment.",
          parts: [
            {
              label: "a",
              prompt: "Describe two sources of error in a titration.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how repeating titrations improves reliability.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how a suitable indicator improves accuracy.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Experimental errors",
                statement:
                  "Accurate volumes and suitable indicator give reliable concentration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Misreading burette or pipette.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Adding too much indicator or overshooting endpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Any valid error.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Repeats reveal random variation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Concordant titres can be averaged.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Improves confidence in result.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Indicator changes near equivalence point.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Endpoint is close to true moles ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reduces systematic error.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) volume/endpoint errors (b) repeats give concordant mean (c) indicator matches equivalence",
            commonErrors: [
              "In (b) suggesting repeats remove all systematic errors.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u7-ph-curves",
      title: "pH curves",
      skill: "Interpret titration curves for different acid–base combinations.",
      lesson: {
        sections: [
          {
            heading: "Types of curves",
            figure: compareTables(
              {
                title: "Strong acid + strong base",
                columns: ["", ""],
                rows: [
                  ["Curve", "Steep S-shape"],
                  ["Equivalence pH", "≈ 7"],
                  ["Indicators", "Most work"],
                ],
              },
              {
                title: "Weak acid + strong base",
                columns: ["", ""],
                rows: [
                  ["Curve", "Less steep"],
                  ["Equivalence pH", "> 7"],
                  ["Indicators", "Phenolphthalein"],
                ],
              },
            ),
            body: "| Combination | Equivalence pH | Curve shape |\n|---|---|---|\n| Strong acid + strong base | 7 | steep drop |\n| Strong acid + weak base | <7 | less steep |\n| Weak acid + strong base | >7 | less steep |\n| Weak acid + weak base | ~7 | very gradual |",
          },
          {
            heading: "Reading the curve",
            figure: titrationCurveFigure({
              caption:
                "The steepest point = equivalence point — read the volume there.",
            }),
            body: "- Equivalence point = steepest part\n- pH at equivalence depends on strengths\n- Buffer regions: gradual pH change near weak acid pKa",
          },
          {
            heading: "Indicator selection",
            figure: acctTable(
              ["Titration", "Best indicator"],
              [
                [
                  "Strong acid + strong base",
                  "Litmus, methyl orange or phenolphthalein",
                ],
                ["Strong acid + weak base", "Methyl orange"],
                ["Weak acid + strong base", "Phenolphthalein"],
              ],
              {
                caption:
                  "The indicator must change colour at the equivalence point.",
              },
            ),
            body: "Choose indicator that changes colour within the steep portion of the curve — so endpoint ≈ equivalence point.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does weak acid + strong base give equivalence pH > 7?",
          figure: titrationCurveFigure({
            caption:
              "Weak acid titrations end above pH 7 — the salt hydrolyses to give OH⁻.",
          }),
          solution:
            "At equivalence, solution contains only salt of weak acid + strong base — the anion hydrolyses to give alkaline solution.",
        },
      },
      questions: [
        {
          id: "ciecy-u7-ph-curves-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the equivalence point on a titration curve?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Start of titration" },
              { id: "b", text: "pH = 7 always" },
              { id: "c", text: "End of curve" },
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
          id: "ciecy-u7-ph-curves-q2",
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
          id: "ciecy-u7-ph-curves-q3",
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
          id: "ciecy-u7-ph-curves-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe and interpret titration curves.",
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
          id: "ciecy-u7-ph-curves-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a titration between a strong acid and a strong base, the pH at the equivalence point is approximately…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "1" },
              { id: "c", text: "7" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Titration curve",
                statement: "Strong acid + strong base → equivalence at pH 7.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Neither ion hydrolyses, so the salt solution is neutral.",
                working: "\\text{pH} = 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 7",
            commonErrors: [
              "Assuming the equivalence pH depends on the volumes used.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why a weak acid–weak base titration has no sharp equivalence point.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Titration curves",
                statement: "Weak acid + weak base → very gradual curve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both reactants are only partially ionised, so pH changes slowly throughout.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "There is no steep region, so the equivalence point is not sharply defined.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both the acid and base are weak, so the pH changes gradually throughout the titration and there is no steep equivalence point — making indicator choice difficult.",
            commonErrors: [
              "Saying the equivalence point is at pH 7 exactly — it is only approximate.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which acid–base combination gives an equivalence point with a pH below 7?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strong acid + strong base" },
              { id: "b", text: "Weak acid + weak base" },
              { id: "c", text: "Weak acid + strong base" },
              { id: "d", text: "Strong acid + weak base" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Salt hydrolysis",
                statement:
                  "Salt of strong acid + weak base gives acidic solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The weak base cation hydrolyses to give H⁺, so pH < 7.",
                working:
                  "\\text{strong acid} + \\text{weak base} \\rightarrow \\text{pH} < 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Strong acid + weak base",
            commonErrors: [
              "Reversing the rule — weak acid gives pH above 7, weak base gives pH below 7.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "25.0 cm³ of 0.10 mol/dm³ NaOH is titrated with 0.10 mol/dm³ HCl (1:1 ratio). (a) Calculate the volume of HCl needed at the equivalence point in dm³. (b) State the pH at the equivalence point.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.025, unit: "dm³" },
              { label: "b", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equivalence point",
                statement: "Equal moles; strong acid + strong base → pH 7.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equal concentrations and 1:1 ratio → equal volumes.",
                working: "V(HCl) = 0.025 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH at equivalence for strong acid–strong base.",
                working: "\\text{pH} = 7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.025 dm³ (b) 7",
            commonErrors: [
              "Answering pH 7 for every titration regardless of acid/base strength.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The buffer region on a titration curve is where…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the pH changes very gradually" },
              { id: "b", text: "the indicator changes colour" },
              { id: "c", text: "the equivalence point occurs" },
              { id: "d", text: "the curve is steepest" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Buffer region",
                statement: "Gradual pH change near a weak acid's pKa.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Buffer regions show a slow pH change before/after equivalence.",
                working: "\\text{gradual } \\Delta\\text{pH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** the pH changes very gradually",
            commonErrors: [
              "Confusing the buffer region with the equivalence point.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the titration curve for a weak acid titrated with a strong base differs from that for a strong acid titrated with a strong base, and how this affects the choice of indicator.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Titration curves",
                statement: "Weak acid: less steep, equivalence pH > 7.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The weak acid curve has a buffer region and is less steep.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The equivalence point pH is above 7 because the salt hydrolyses.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The strong acid curve is steep with equivalence at pH 7.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The indicator must change colour within the steep region near the equivalence point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weak acid + strong base gives a less steep curve with a buffer region and equivalence pH > 7, so the indicator (e.g. phenolphthalein) must change colour in the alkaline steep region; strong acid + strong base is steep with equivalence at pH 7.",
            commonErrors: [
              "Choosing methyl orange for weak acid + strong base — it changes too early.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The steepest part of a titration curve indicates the point where…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the moles of acid and base are equal" },
              { id: "b", text: "the indicator changes colour" },
              { id: "c", text: "the solution is always neutral" },
              { id: "d", text: "the titration has finished" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalence point",
                statement: "Steepest point where moles acid = moles base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The steep region corresponds to the equivalence point.",
                working:
                  "\\text{steepest} \\Leftrightarrow n_{acid} = n_{base}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** the moles of acid and base are equal",
            commonErrors: [
              "Confusing the equivalence point with the endpoint (indicator change).",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "20.0 cm³ of an acid is neutralised by 18.0 cm³ of 0.15 mol/dm³ NaOH (1:1 ratio). (a) Calculate the moles of NaOH used. (b) Calculate the moles of acid. (c) Calculate the concentration of the acid in mol/dm³.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.0027, unit: "mol" },
              { label: "b", answer: 0.0027, unit: "mol" },
              { label: "c", answer: 0.135, unit: "mol/dm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n = cV; 1:1 ratio at equivalence; c = n/V.",
              },
            ],
            steps: [
              {
                reasoning: "n(NaOH) = 0.15 × 0.018.",
                working: "n = 0.15 \\times 0.018",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 ratio → n(acid) = 0.0027 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert acid volume and apply c = n/V.",
                working: "c = \\frac{0.0027}{0.020}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "c = 0.135 mol/dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.0027 mol (b) 0.0027 mol (c) 0.135 mol/dm³",
            commonErrors: [
              "Using 18.0 or 20.0 cm³ directly without converting to dm³.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which indicator is most suitable for a weak acid titrated with a strong base?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phenolphthalein" },
              { id: "b", text: "Litmus only" },
              { id: "c", text: "Methyl orange" },
              { id: "d", text: "No indicator is needed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Indicator choice",
                statement:
                  "Indicator must change within the steep part of the curve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equivalence pH is above 7, so phenolphthalein changes in the right region.",
                working: "\\text{phenolphthalein}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Phenolphthalein",
            commonErrors: [
              "Choosing methyl orange, which changes before the equivalence point.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "25.0 cm³ of 0.20 mol/dm³ NaOH is neutralised by HCl; the equivalence point is reached at 20.0 cm³ of acid. (a) State the volume of NaOH solution in dm³. (b) Calculate the concentration of the acid in mol/dm³.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.025, unit: "dm³" },
              { label: "b", answer: 0.25, unit: "mol/dm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement:
                  "n(NaOH) = 0.20 × 0.025 = 0.005 mol = n(HCl); c = n/V.",
              },
            ],
            steps: [
              {
                reasoning: "Convert volume.",
                working: "25.0 \\text{cm}^3 = 0.025 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = 0.005 mol; c = 0.005 ÷ 0.020 = 0.25 mol/dm³.",
                working: "c = \\frac{0.005}{0.020}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.025 dm³ (b) 0.25 mol/dm³",
            commonErrors: ["Using cm³ in the concentration calculation."],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "For a weak acid titrated with a strong base, the pH at the equivalence point is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "exactly 7" },
              { id: "b", text: "below 7" },
              { id: "c", text: "equal to the initial pH" },
              { id: "d", text: "above 7" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Salt hydrolysis",
                statement:
                  "Weak acid + strong base → alkaline equivalence point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The salt of a weak acid and strong base hydrolyses to give OH⁻.",
                working: "\\text{pH} > 7",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** above 7",
            commonErrors: ["Assuming equivalence is always pH 7."],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A student titrates a weak acid with sodium hydroxide and plots a pH curve.",
          parts: [
            {
              label: "a",
              prompt: "Describe the shape of the curve.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State the approximate pH at the equivalence point and explain why.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how the curve is used to choose a suitable indicator.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Titration curves",
                statement:
                  "Weak acid + strong base → less steep curve, equivalence pH > 7.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gradual pH change at the start (buffer region).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Steep rise near the equivalence point, then levels off.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Overall less steep than a strong acid curve.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "pH above 7 at equivalence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Salt of weak acid + strong base hydrolyses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Anion produces OH⁻ ions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Indicator must change colour within the steep region.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "This makes the endpoint close to equivalence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Phenolphthalein is suitable; methyl orange is not.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gradual then steep rise, less steep overall (b) pH > 7 — salt hydrolysis (c) indicator changes in steep region near equivalence",
            commonErrors: [
              "In (b) claiming pH = 7 — hydrolysis makes it alkaline.",
            ],
          },
        },
        {
          id: "ciecy-u7-ph-curves-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the pH curve for titrating $25.0\\ \\text{cm}^3$ of $0.100\\ \\text{mol/dm}^3$ ethanoic acid (weak) with sodium hydroxide. At the equivalence point the pH is about 8.9. Explain why the pH is above 7 and choose the most suitable indicator.",
          figure: titrationCurveFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Salt hydrolysis",
                statement:
                  "The salt of a weak acid and strong base gives a basic solution — the anion accepts H⁺ from water, leaving OH⁻.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At equivalence, sodium ethanoate forms — a salt of weak acid + strong base.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ethanoate ions hydrolyse: $CH_3COO^- + H_2O \\rightleftharpoons CH_3COOH + OH^-$ → excess OH⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Indicator must change near pH 8.9 → phenolphthalein (8.3–10) is best.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "pH > 7 because the salt hydrolyses to produce OH⁻; phenolphthalein is the most suitable indicator.",
            commonErrors: [
              "Saying the equivalence point is always pH 7 — only for strong acid + strong base.",
              "Choosing methyl orange — its range ends at pH 4.4, far below 8.9.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u7-titration-notes",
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
