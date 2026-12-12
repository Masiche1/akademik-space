import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  bindingEnergyFigure,
  compareTables,
  decayFigure,
  graphFigure,
  halfLifeGraph,
  nuclearProcessFigure,
} from "../figures.ts";

export const lessonp71: Lesson = {
  id: "olphys-u7-lesson-7-1",
  code: "7-1",
  title: "Radioactivity",
  goal: "I CAN describe radioactive decay, half-life and nuclear processes.",
  standards: ["5054 7.1", "5054 7.2", "5054 7.3"],
  vocabulary: [
    {
      term: "Radioactivity",
      definition: "Spontaneous emission of radiation from unstable nuclei.",
    },
    {
      term: "Alpha",
      definition:
        "Helium nucleus (2p+2n); +2 charge; weak penetration, strong ionisation.",
    },
    {
      term: "Beta",
      definition: "Fast electron; −1 charge; medium penetration.",
    },
    {
      term: "Gamma",
      definition:
        "Electromagnetic wave; no charge; high penetration, weak ionisation.",
    },
    { term: "Half-life", definition: "Time for half the nuclei to decay." },
    {
      term: "Fission",
      definition: "Heavy nucleus splits → energy (nuclear power).",
    },
    { term: "Fusion", definition: "Light nuclei combine → energy (stars)." },
    {
      term: "Background radiation",
      definition: "Natural radiation from rocks, cosmic rays, food.",
    },
  ],
  concepts: [
    {
      id: "olphys-u7-decay",
      title: "Types of decay and half-life",
      skill: "Compare alpha, beta and gamma and calculate half-life.",
      lesson: {
        sections: [
          {
            heading: "Radiation types",
            figure: decayFigure({
              caption:
                "Alpha ($+2$), beta ($-1$) and gamma (uncharged) differ in penetration and ionisation.",
            }),
            body: "| | Alpha | Beta | Gamma |\n|---|---|---|---|\n| Nature | He nucleus | electron | EM wave |\n| Charge | +2 | −1 | 0 |\n| Penetration | paper stops | aluminium stops | lead/concrete needed |\n| Ionisation | strong | medium | weak |",
          },
          {
            heading: "Half-life",
            figure: halfLifeGraph(
              4,
              100,
              "Activity halves every half-life $t_{1/2}$ — a constant fraction decays per unit time.",
            ),
            body: "Time for half the unstable nuclei to decay — constant for each isotope. After n half-lives: remaining = initial × (½)ⁿ.",
          },
          {
            heading: "Uses",
            figure: acctTable(
              ["Use", "Radiation", "Why it suits the job"],
              [
                [
                  "Medical tracer",
                  "Beta",
                  "Short range — detected inside the body",
                ],
                [
                  "Smoke detector",
                  "Alpha",
                  "Strong ionisation of air between plates",
                ],
                [
                  "Archaeological dating",
                  "Beta (C-14)",
                  "Known half-life of 5730 years",
                ],
                [
                  "Sterilisation",
                  "Gamma",
                  "Penetrates packaging and kills microbes",
                ],
              ],
              {
                title: "Uses of radiation",
                caption:
                  "Each isotope is chosen for its half-life, penetration and ionisation.",
              },
            ),
            body: "Tracers (medical), dating (carbon-14), smoke detectors (alpha), sterilisation (gamma).",
          },
        ],
        keyFormulas: [
          {
            name: "Half-life",
            statement: "$N = N_0 \\times (\\tfrac{1}{2})^n$",
          },
        ],
        workedExample: {
          problem:
            "A sample has 800 nuclei, half-life 5 days. How many after 15 days?",
          figure: halfLifeGraph(
            3,
            800,
            "800 nuclei initially; 15 days = 3 half-lives → 800 × (1/2)³ = 100 nuclei remain.",
          ),
          solution: "15 days = 3 half-lives → 800 × (½)³ = 800/8 = 100 nuclei.",
        },
      },
      questions: [
        {
          id: "olphys-u7-decay-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is most penetrating?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All equal" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Alpha" },
              { id: "d", text: "Beta" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Penetration",
                statement: "Gamma most penetrating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Gamma",
            commonErrors: ["Alpha is most ionising, not penetrating."],
          },
        },
        {
          id: "olphys-u7-decay-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define half-life.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Half-life",
                statement: "Time for half nuclei to decay.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The time taken for half of the radioactive nuclei in a sample to decay.",
            commonErrors: [
              "Saying 'half the sample disappears' — nuclei remain, just decay.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample of 400 atoms has half-life 10 days. How many remain after 30 days?",
          figure: graphFigure({
            x: [0, 30],
            y: [0, 450],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 400],
                  [10, 200],
                  [20, 100],
                  [30, 50],
                ],
                color: "#dc2626",
                label: "atoms remaining",
              },
            ],
            caption: "Nuclei remaining falls by half every 10 days.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Half-life", statement: "N = N₀(½)ⁿ." },
            ],
            steps: [
              { reasoning: "30 days = 3 half-lives.", marks: 1, markCode: "M" },
              {
                reasoning: "400 × (½)³.",
                working: "400 \\times \\frac{1}{8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 50 atoms.", marks: 1, markCode: "A" },
              { reasoning: "State.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "50 atoms",
            commonErrors: [
              "Using 30/10=3 but forgetting to halve three times.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare alpha, beta and gamma radiation.",
          parts: [
            { label: "a", prompt: "Compare penetration.", marks: 3 },
            { label: "b", prompt: "Compare ionising power.", marks: 3 },
            { label: "c", prompt: "State one use of each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement:
                  "Alpha: strong ionise/weak pen; beta: medium; gamma: weak ionise/strong pen.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alpha stopped by paper.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Beta by aluminium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gamma needs lead/concrete.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alpha strongest ioniser.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Gamma weakest.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete comparison.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Alpha: smoke detector.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Beta: tracers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gamma: sterilisation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) α<paper<β<Al<γ<lead (b) α>β>γ ionisation (c) smoke/tracer/sterilise",
            commonErrors: [
              "Confusing penetration with ionisation — they're inverse.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is stopped by a sheet of paper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beta" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Alpha" },
              { id: "d", text: "All are stopped" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Penetration",
                statement: "Alpha is stopped by paper.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the stopping materials.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Alpha",
            commonErrors: ["Beta passes through paper and needs aluminium."],
          },
        },
        {
          id: "olphys-u7-decay-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An isotope has half-life 4 hours and initial activity 800 Bq. Calculate its activity after 12 hours.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 900],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 800],
                  [4, 400],
                  [8, 200],
                  [12, 100],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption: "Activity halves every 4 hours.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 100, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves every half-life.",
              },
            ],
            steps: [
              {
                reasoning: "12 hours is 3 half-lives.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "800 ÷ 2³ = 100 Bq.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "100 Bq",
            commonErrors: [
              "Using 12 ÷ 4 = 3 but forgetting to halve three times.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation carries a charge of +2?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Alpha" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Neutron" },
              { id: "d", text: "Beta" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Charge",
                statement: "Alpha has charge +2.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the charge of each radiation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Alpha",
            commonErrors: ["Beta has charge −1 and gamma is uncharged."],
          },
        },
        {
          id: "olphys-u7-decay-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why alpha radiation is hazardous if a source is inside the body but relatively safe outside.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alpha hazard",
                statement: "Alpha is strongly ionising but has short range.",
              },
            ],
            steps: [
              {
                reasoning: "Alpha is strongly ionising.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is stopped by skin or a few centimetres of air outside the body.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inside the body it can damage cells directly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alpha is strongly ionising, so it can damage living cells, but its short range means outside tissue it is stopped by skin or air; inside the body the same ionisation acts directly on cells.",
            commonErrors: [
              "Saying alpha is always safe because it is weakly penetrating.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample initially contains 640 unstable nuclei and has half-life 5 minutes. How many nuclei remain after 20 minutes?",
          figure: graphFigure({
            x: [0, 20],
            y: [0, 700],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 640],
                  [5, 320],
                  [10, 160],
                  [15, 80],
                  [20, 40],
                ],
                color: "#dc2626",
                label: "nuclei remaining",
              },
            ],
            caption: "Undecayed nuclei halve every 5 minutes.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "nuclei", answer: 40, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "N = N₀(1/2)ⁿ.",
              },
            ],
            steps: [
              {
                reasoning: "20 minutes is 4 half-lives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remaining fraction is (1/2)⁴ = 1/16.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "640 × 1/16 = 40.", marks: 1, markCode: "M" },
              { reasoning: "40 nuclei remain.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "40 nuclei",
            commonErrors: [
              "Miscounting half-lives or using the wrong fraction.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What fraction of a sample remains after two half-lives?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/4" },
              { id: "b", text: "1/16" },
              { id: "c", text: "1/2" },
              { id: "d", text: "1/8" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Each half-life halves the remaining amount.",
              },
            ],
            steps: [
              { reasoning: "Half of a half remains.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** 1/4",
            commonErrors: ["Using 1/2 instead of applying the halving twice."],
          },
        },
        {
          id: "olphys-u7-decay-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A source has activity 1200 Bq and half-life 6 hours. Find its activity after 18 hours.",
          figure: graphFigure({
            x: [0, 18],
            y: [0, 1300],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 1200],
                  [6, 600],
                  [12, 300],
                  [18, 150],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption: "Activity halves every 6 hours.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 150, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "18 hours is 3 half-lives.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "1200 ÷ 8 = 150 Bq.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "150 Bq",
            commonErrors: ["Dividing by 3 instead of halving three times."],
          },
        },
        {
          id: "olphys-u7-decay-q12",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain how the half-life of an isotope is matched to its use.",
          parts: [
            { label: "a", prompt: "Medical tracer.", marks: 2 },
            { label: "b", prompt: "Archaeological dating.", marks: 2 },
            { label: "c", prompt: "Smoke detector.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Half-life selection",
                statement:
                  "Tracers need short half-lives; dating needs a known long half-life; detectors need steady activity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Medical tracers need a short half-life to limit the patient's dose.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The activity falls quickly after the scan.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Dating needs a known long half-life.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A measurable fraction decays during the sample's age.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "A smoke detector needs steady ionisation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "A long-lived alpha source is suitable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Short half-life limits dose (b) known long half-life allows age calculation (c) long-lived source keeps ionisation steady",
            commonErrors: [
              "Choosing a long-lived isotope for a medical tracer.",
            ],
          },
        },
        {
          id: "olphys-u7-decay-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation has the weakest ionising power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "Alpha" },
              { id: "c", text: "All equal" },
              { id: "d", text: "Beta" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionisation",
                statement: "Gamma is weakly ionising.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the ionisation order.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gamma",
            commonErrors: ["Gamma is most penetrating but least ionising."],
          },
        },
        {
          id: "olphys-u7-decay-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A sample has 2000 nuclei and half-life 10 days. How many nuclei remain after 40 days?",
          figure: graphFigure({
            x: [0, 40],
            y: [0, 2100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 2000],
                  [10, 1000],
                  [20, 500],
                  [30, 250],
                  [40, 125],
                ],
                color: "#dc2626",
                label: "nuclei remaining",
              },
            ],
            caption: "Nuclei remaining halve every 10 days.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "nuclei", answer: 125, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "N = N₀(1/2)ⁿ.",
              },
            ],
            steps: [
              {
                reasoning: "40 days is 4 half-lives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fraction remaining is 1/16.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "2000 ÷ 16 = 125 nuclei.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "125 nuclei",
            commonErrors: ["Using 40 ÷ 10 = 4 as the number remaining."],
          },
        },
        {
          id: "olphys-u7-decay-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A beta particle is best described as",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "an electromagnetic wave" },
              { id: "b", text: "a helium nucleus" },
              { id: "c", text: "a fast electron" },
              { id: "d", text: "a neutron" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Beta",
                statement: "Beta is a fast electron.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the nature of beta radiation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A fast electron",
            commonErrors: ["Confusing beta with alpha or gamma."],
          },
        },
        {
          id: "olphys-u7-decay-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "An activity is 960 Bq and the half-life is 8 hours. Find the activity after 16 hours.",
          figure: graphFigure({
            x: [0, 16],
            y: [0, 1000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 960],
                  [8, 480],
                  [16, 240],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption: "Activity halves every 8 hours.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 240, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "16 hours is 2 half-lives.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "960 ÷ 4 = 240 Bq.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "240 Bq",
            commonErrors: ["Halving only once."],
          },
        },
      ],
    },
    {
      id: "olphys-u7-nuclear",
      title: "Nuclear fission and fusion",
      skill: "Describe fission and fusion and their energy release.",
      lesson: {
        sections: [
          {
            heading: "Fission",
            figure: nuclearProcessFigure({
              type: "fission",
              caption:
                "A neutron is absorbed by a heavy nucleus (e.g. U-235); it splits into lighter nuclei + neutrons + energy.",
            }),
            body: "Heavy nucleus (U-235) absorbs neutron → splits into lighter nuclei + neutrons + **huge energy**. Chain reaction in nuclear reactors; controlled by moderators/control rods. Used in power stations, atomic bombs.",
          },
          {
            heading: "Fusion",
            figure: nuclearProcessFigure({
              type: "fusion",
              caption:
                "Light nuclei (hydrogen isotopes) join to form a heavier nucleus, releasing energy — the power source of stars.",
            }),
            body: "Light nuclei (hydrogen isotopes) combine → heavier nucleus + energy. Powers the sun/stars. Requires extremely high temperature/pressure — not yet controlled on Earth.",
          },
          {
            heading: "Comparison",
            figure: compareTables(
              {
                title: "Fission",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Nuclei involved", "Heavy → lighter"],
                  ["Conditions", "Moderate temperature possible"],
                  ["Neutrons", "Released — chain reaction possible"],
                  ["Use", "Nuclear reactors, weapons"],
                ],
              },
              {
                title: "Fusion",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Nuclei involved", "Light → heavier"],
                  ["Conditions", "Millions of °C and huge pressure"],
                  ["Neutrons", "Not released in a chain"],
                  ["Use", "Stars; possible future power"],
                ],
              },
              {
                caption:
                  "Fission splits heavy nuclei; fusion joins light nuclei.",
              },
            ),
            body: "| | Fission | Fusion |\n|---|---|---|\n| Nuclei | heavy → light | light → heavy |\n| Conditions | room temp possible | millions of °C |\n| Waste | radioactive | less |\n| Use | reactors/bombs | stars (future power) |",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Which releases more energy per nucleon: fission or fusion?",
          figure: bindingEnergyFigure({
            caption:
              "Binding energy per nucleon peaks near iron-56; both fission (heavy nuclei) and fusion (light nuclei) move towards the peak, releasing energy.",
          }),
          solution:
            "Fusion — light nuclei have highest binding energy per nucleon; both release energy but fusion is more efficient per nucleon.",
        },
      },
      questions: [
        {
          id: "olphys-u7-nuclear-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nuclear fission?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Light nuclei combine" },
              { id: "b", text: "Chemical reaction" },
              { id: "c", text: "Electron emission" },
              { id: "d", text: "Heavy nucleus splits" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fission",
                statement: "Heavy nucleus splits.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{split}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Heavy nucleus splits",
            commonErrors: ["Confusing with fusion."],
          },
        },
        {
          id: "olphys-u7-nuclear-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State where fusion occurs naturally.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "property", name: "Fusion", statement: "Stars/sun." },
            ],
            steps: [
              { reasoning: "Location.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "In stars including the Sun, where extreme temperatures allow light nuclei to fuse.",
            commonErrors: ["Saying 'nuclear reactors' — those use fission."],
          },
        },
        {
          id: "olphys-u7-nuclear-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a nuclear reactor controls the fission chain reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactor",
                statement:
                  "Control rods absorb neutrons; moderator slows them.",
              },
            ],
            steps: [
              {
                reasoning: "Fission produces neutrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Control rods absorb excess neutrons.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Maintains steady rate.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Control rods absorb neutrons to keep the chain reaction at a steady controlled rate; moderators slow neutrons to sustain fission.",
            commonErrors: [
              "Saying 'stops all neutrons' — it's controlled, not stopped.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare fission and fusion.",
          parts: [
            { label: "a", prompt: "Define each process.", marks: 3 },
            { label: "b", prompt: "State conditions required.", marks: 3 },
            { label: "c", prompt: "State current uses.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fission vs fusion",
                statement: "Fission: split heavy; fusion: join light.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fission definition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fusion definition.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Fission: neutron+moderate conditions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Fusion: extreme heat/pressure.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Fission: reactors/bombs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fusion: stars/future power.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) split vs join (b) moderate vs extreme (c) reactors vs stars",
            commonErrors: [
              "In (b) saying fusion at room temp — needs millions of °C.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nuclear fusion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A chemical reaction between atoms" },
              { id: "b", text: "A heavy nucleus splits into lighter nuclei" },
              {
                id: "c",
                text: "Light nuclei combine to form a heavier nucleus",
              },
              { id: "d", text: "An electron is emitted from a nucleus" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fusion",
                statement: "Light nuclei join → heavier nucleus + energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{light} \\to \\text{heavy}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Light nuclei combine to form a heavier nucleus",
            commonErrors: [
              "Confusing fusion with fission — fusion joins, fission splits.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is released when nuclei undergo fission or fusion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only visible light" },
              { id: "b", text: "Nothing is released" },
              { id: "c", text: "Only heat" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Nuclear energy",
                statement: "Both processes release large amounts of energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E \\text{ released}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Energy",
            commonErrors: [
              "Thinking these are chemical reactions — the energy scale is nuclear.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which process is used in nuclear power stations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Photosynthesis" },
              { id: "b", text: "Evaporation" },
              { id: "c", text: "Fusion" },
              { id: "d", text: "Fission" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fission",
                statement: "Controlled fission used in reactors.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{reactor} \\to \\text{fission}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Fission",
            commonErrors: [
              "Fusion is used in stars, not current power stations.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe what happens in a fission chain reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement: "Fission neutrons cause further fissions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A neutron causes a heavy nucleus to split, releasing neutrons and energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The released neutrons cause further fissions — a self-sustaining chain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A neutron strikes a heavy nucleus (e.g. U-235), which splits into lighter nuclei releasing more neutrons and energy; those neutrons then cause further fissions, producing a chain reaction.",
            commonErrors: [
              "Forgetting that each fission releases neutrons which sustain the chain.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In a fission chain reaction, each fission releases 3 neutrons and each neutron causes one further fission. Starting with 1 fission, calculate the number of fissions in the second generation and in the third generation.",
          figure: nuclearProcessFigure({
            type: "fission",
            caption:
              "Each fission releases neutrons that trigger further fissions — generations multiply the count.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "second generation", answer: 3, unit: "fissions" },
              { label: "third generation", answer: 9, unit: "fissions" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement: "Each generation triples the fission count.",
              },
            ],
            steps: [
              {
                reasoning: "First fission releases 3 neutrons → 3 fissions.",
                working: "1 \\times 3 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Those release 9 neutrons → 9 fissions.",
                working: "3 \\times 3 = 9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both answers.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3 fissions and 9 fissions",
            commonErrors: ["Adding instead of multiplying the generations."],
          },
        },
        {
          id: "olphys-u7-nuclear-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why nuclear fusion requires extremely high temperature and pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fusion conditions",
                statement: "Nuclei repel — need high KE to overcome.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nuclei are positively charged and repel each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "High temperature gives nuclei enough kinetic energy to get close.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "High pressure keeps nuclei close enough to fuse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Light nuclei carry positive charge and strongly repel each other; extremely high temperature gives them enough kinetic energy to approach closely, and high pressure keeps them together long enough for the strong nuclear force to fuse them — conditions found in stars.",
            commonErrors: [
              "Saying fusion needs no special conditions — it needs millions of degrees.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is a disadvantage of using nuclear fission for power generation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It produces radioactive waste" },
              { id: "b", text: "It cannot generate electricity" },
              { id: "c", text: "It produces no waste" },
              { id: "d", text: "It only works in space" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fission waste",
                statement: "Fission leaves radioactive waste products.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radioactive waste}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It produces radioactive waste",
            commonErrors: [
              "Thinking fission is completely clean — waste remains for thousands of years.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A fusion reaction of hydrogen isotopes releases about $17.6\\ \\text{MeV}$ per fusion. Calculate the energy released by $4$ such fusions.",
          figure: nuclearProcessFigure({
            type: "fusion",
            caption:
              "Each fusion of hydrogen isotopes releases about 17.6 MeV.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "energy", answer: 70.4, tolerance: 0.1, unit: "MeV" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement:
                  "Total energy = energy per event × number of events.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply 17.6 by 4.",
                working: "17.6 \\times 4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 70.4 MeV.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "70.4 MeV",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u7-nuclear-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why controlled nuclear fusion power is difficult to achieve on Earth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fusion difficulty",
                statement: "Extreme conditions hard to sustain and contain.",
              },
            ],
            steps: [
              {
                reasoning: "Requires temperatures of millions of degrees.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No material can contain such hot plasma directly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Must sustain fusion long enough for net energy gain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Still under research — not yet a practical power source.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fusion needs temperatures of millions of degrees and enormous pressure, conditions that cannot be contained by any solid material; scientists must use magnetic fields to hold the plasma and sustain the reaction long enough to extract more energy than is put in — this has not yet been achieved for power generation.",
            commonErrors: [
              "Saying fusion is impossible — it is difficult, not impossible.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In nuclear fission, a heavy nucleus splits into",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "two lighter nuclei, neutrons and energy" },
              { id: "b", text: "gamma rays only" },
              { id: "c", text: "protons and electrons" },
              { id: "d", text: "lighter atoms only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fission",
                statement: "Heavy → lighter nuclei + neutrons + energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{heavy} \\to \\text{light} + n + E",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Two lighter nuclei, neutrons and energy",
            commonErrors: [
              "Forgetting the neutrons released that sustain the chain reaction.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Each fission of a U-235 nucleus releases about $200\\ \\text{MeV}$ of energy. Calculate the total energy released by $5$ fissions.",
          figure: nuclearProcessFigure({
            type: "fission",
            caption: "Each U-235 fission releases about 200 MeV.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 1000, unit: "MeV" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement:
                  "Total energy = energy per fission × number of fissions.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply 200 by 5.",
                working: "200 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1000 MeV.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1000 MeV",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u7-nuclear-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Discuss nuclear fission and fusion as sources of energy.",
          parts: [
            { label: "a", prompt: "Describe the fission process.", marks: 2 },
            { label: "b", prompt: "Describe the fusion process.", marks: 2 },
            {
              label: "c",
              prompt: "State one advantage and one disadvantage of each.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fission vs fusion",
                statement:
                  "Split heavy vs join light; different conditions and waste.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Heavy nucleus absorbs neutron and splits.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Releases neutrons and energy.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Light nuclei combine at extreme T/P.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Releases energy, powers stars.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Fission: usable now but radioactive waste.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fusion: clean fuel but needs extreme conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) heavy nucleus + neutron → lighter nuclei + neutrons + energy (b) light nuclei fuse at millions of °C → heavier nucleus + energy (c) fission used in reactors but leaves waste; fusion is clean but not yet controllable",
            commonErrors: [
              "In (c) claiming fusion produces no energy — it does, hugely.",
            ],
          },
        },
        {
          id: "cieolp-u7-nuclear-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows the number of fissions in successive generations of a chain reaction in which each fission releases 3 neutrons and each neutron causes one further fission. Use the graph to determine the number of fissions in the fifth generation.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 90],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 1],
                  [2, 3],
                  [3, 9],
                  [4, 27],
                ],
                color: "#dc2626",
                label: "fissions per generation",
              },
            ],
            points: [
              { at: [1, 1], label: "1" },
              { at: [4, 27], label: "27" },
            ],
            caption:
              "Fissions multiply by 3 each generation: 1 → 3 → 9 → 27 → ?",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "fissions", answer: 81, unit: "fissions" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement:
                  "Each generation has 3 times as many fissions as the previous one.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the trend from the graph: each generation triples the fission count.",
                working: "27 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fifth generation = fourth generation × 3.",
                working: "3^4 \\times 3 = 3^5 = 81",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the number of fissions in generation five.",
                working: "81 \\text{ fissions}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "81 fissions",
            commonErrors: [
              "Adding 3 instead of multiplying — the growth is exponential, not linear.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u7-radioactivity-notes",
      title: "Radioactivity — revision notes",
      summary: "α/β/γ properties, half-life, fission, fusion.",
      sections: [
        {
          heading: "Key facts",
          body: "Alpha: +2, paper stops, strong ionise. Beta: −1, aluminium stops. Gamma: 0, lead stops, weak ionise. Half-life: N=N₀(½)ⁿ. Fission: heavy→light+energy (reactors). Fusion: light→heavy+energy (stars).",
        },
        {
          heading: "Exam technique",
          body: "- Penetration ↑ = ionisation ↓ (inverse relationship).\n- Half-life constant per isotope.",
        },
      ],
    },
  ],
};
