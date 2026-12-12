import type { Lesson } from "../../../types.ts";
import {
  bindingEnergyFigure,
  decayFigure,
  graphFigure,
  halfLifeGraph,
  nuclearProcessFigure,
} from "../figures.ts";

export const lessonp71: Lesson = {
  id: "ciep-u7-lesson-7-1",
  code: "7-1",
  title: "Radioactivity",
  goal: "I CAN describe radioactive decay, half-life and nuclear processes.",
  standards: ["0655 7.1", "0655 7.2", "0655 7.3"],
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
      id: "ciep-u7-decay",
      title: "Types of decay and half-life",
      skill: "Compare alpha, beta and gamma and calculate half-life.",
      lesson: {
        sections: [
          {
            heading: "Radiation types",
            figure: decayFigure({
              caption:
                "Alpha (He nucleus, +2), beta (fast electron, −1), gamma (EM wave, 0).",
            }),
            body: "| | Alpha | Beta | Gamma |\n|---|---|---|---|\n| Nature | He nucleus | electron | EM wave |\n| Charge | +2 | −1 | 0 |\n| Penetration | paper stops | aluminium stops | lead/concrete needed |\n| Ionisation | strong | medium | weak |",
          },
          {
            heading: "Half-life",
            figure: halfLifeGraph(
              4,
              100,
              "Activity falls by half every half-life — the decay is exponential.",
            ),
            body: "Time for half the unstable nuclei to decay — constant for each isotope. After n half-lives: remaining = initial × (½)ⁿ.",
          },
          {
            heading: "Uses",
            figure: decayFigure({
              caption:
                "Uses: alpha in smoke detectors, beta in medical tracers, gamma for sterilisation.",
            }),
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
          solution: "15 days = 3 half-lives → 800 × (½)³ = 800/8 = 100 nuclei.",
        },
      },
      questions: [
        {
          id: "ciep-u7-decay-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is most penetrating?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beta" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Alpha" },
              { id: "d", text: "All equal" },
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
          id: "ciep-u7-decay-q2",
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
          id: "ciep-u7-decay-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample of 400 atoms has half-life 10 days. How many remain after 30 days?",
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
          id: "ciep-u7-decay-q4",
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
          id: "ciep-u7-decay-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of radiation is stopped by a sheet of paper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All equally" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Alpha" },
              { id: "d", text: "Beta" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Penetration",
                statement:
                  "Paper stops alpha; aluminium stops beta; lead stops gamma.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\alpha",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Alpha",
            commonErrors: ["Beta needs aluminium, gamma needs thick lead."],
          },
        },
        {
          id: "ciep-u7-decay-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Beta radiation consists of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fast electrons" },
              { id: "b", text: "Electromagnetic waves" },
              { id: "c", text: "Helium nuclei" },
              { id: "d", text: "Neutrons" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Beta",
                statement: "Fast electron, charge −1.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "e^-", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Fast electrons",
            commonErrors: ["Confusing beta with alpha (helium nucleus)."],
          },
        },
        {
          id: "ciep-u7-decay-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A radioactive sample has a half-life of 8 hours. What fraction of the original nuclei remain undecayed after 24 hours?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/16" },
              { id: "c", text: "1/4" },
              { id: "d", text: "1/8" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0 \\times (\\tfrac{1}{2})^n$",
              },
            ],
            steps: [
              {
                reasoning: "24 h = 3 half-lives.",
                working: "\\left(\\tfrac{1}{2}\\right)^3 = \\tfrac{1}{8}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 1/8",
            commonErrors: [
              "Using 24/8 = 3 but forgetting to halve three times.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a use of gamma radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dating" },
              { id: "b", text: "Sterilising medical equipment" },
              { id: "c", text: "Smoke detector" },
              { id: "d", text: "Paper thickness gauging" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gamma uses",
                statement: "Penetrating — sterilisation, radiotherapy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma \\text{ sterilise}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Sterilising medical equipment",
            commonErrors: [
              "Smoke detectors use alpha; dating uses beta emitters.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is gamma radiation used in radiotherapy rather than alpha radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma is cheaper to produce" },
              { id: "b", text: "Alpha cannot be produced artificially" },
              {
                id: "c",
                text: "Gamma penetrates deep into the body to reach the tumour",
              },
              { id: "d", text: "Gamma is more ionising so kills cells faster" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Penetration",
                statement: "Only gamma reaches deep tissue.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma \\text{ penetrates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Gamma penetrates deep into the body to reach the tumour",
            commonErrors: [
              "Alpha is more ionising but cannot reach deep tumours.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "During alpha decay, the unstable nucleus loses...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 neutron only" },
              { id: "b", text: "1 proton only" },
              { id: "c", text: "1 electron" },
              { id: "d", text: "2 protons and 2 neutrons" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alpha decay",
                statement: "Emits a helium nucleus: 2p + 2n.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "{}^4_2\\text{He}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 2 protons and 2 neutrons",
            commonErrors: [
              "Beta decay involves a neutron changing to a proton + electron.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An isotope has a half-life of 5 days. A sample initially contains 640 undecayed nuclei. How many undecayed nuclei remain after 20 days?",
          response: {
            type: "numeric",
            parts: [{ label: "Nuclei remaining", answer: 40, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0 \\times (\\tfrac{1}{2})^n$",
              },
            ],
            steps: [
              {
                reasoning: "20 days = 4 half-lives.",
                working: "\\frac{20}{5} = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "640 × (1/2)⁴ = 640/16 = 40.",
                working: "640 \\times \\left(\\tfrac{1}{2}\\right)^4 = 40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 nuclei",
            commonErrors: ["Halving only three times instead of four."],
          },
        },
        {
          id: "ciep-u7-decay-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A sample has an initial activity of 320 Bq and the isotope has a half-life of 6 hours. Calculate the activity of the sample after 18 hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 40, unit: "Bq" }],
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
                reasoning: "18/6 = 3 half-lives.",
                working: "\\frac{18}{6} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "320 × (1/2)³ = 320/8 = 40.",
                working: "320 \\times \\left(\\tfrac{1}{2}\\right)^3 = 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Activity after 18 h is 40 Bq.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 Bq",
            commonErrors: [
              "Using 18/6 = 3 but applying it to nuclei instead of activity — result is the same halving.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Carbon-14 has a half-life of 5700 years. A sample had an initial activity of 120 Bq when the organism died. What is its activity after 11 400 years?",
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 30, unit: "Bq" }],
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
                reasoning: "11 400/5700 = 2 half-lives.",
                working: "\\frac{11400}{5700} = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "120 → 60 → 30 Bq.",
                working: "120 \\times \\left(\\tfrac{1}{2}\\right)^2 = 30",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Activity is 30 Bq.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30 Bq",
            commonErrors: [
              "Using 5700/11400 instead of 11400/5700 for the number of half-lives.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample initially contains 8000 radioactive nuclei and has a half-life of 3 days. Determine the time taken for the number of undecayed nuclei to fall to 500.",
          response: {
            type: "numeric",
            parts: [{ label: "Time", answer: 12, unit: "days" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0 \\times (\\tfrac{1}{2})^n$",
              },
            ],
            steps: [
              {
                reasoning: "8000/500 = 16 = 2⁴, so 4 half-lives.",
                working: "\\frac{8000}{500} = 16 = 2^4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "4 half-lives needed.", marks: 1, markCode: "M" },
              {
                reasoning: "4 × 3 = 12 days.",
                working: "4 \\times 3 = 12",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "State the time in days.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "12 days",
            commonErrors: [
              "Finding 16 as the answer instead of using it as 2⁴.",
            ],
          },
        },
        {
          id: "ciep-u7-decay-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State two differences between alpha and beta radiation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Alpha vs beta",
                statement:
                  "Alpha: He nucleus, +2, strong ionisation, weak penetration. Beta: electron, −1, medium both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nature/charge: alpha is a helium nucleus (+2); beta is a fast electron (−1).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Penetration/ionisation: alpha is stopped by paper and ionises strongly; beta is stopped by aluminium and ionises less.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alpha is a helium nucleus of charge +2 with strong ionisation and weak penetration; beta is a fast electron of charge −1 with medium ionisation and penetration.",
            commonErrors: ["Giving only charge without comparing penetration."],
          },
        },
        {
          id: "ciep-u7-decay-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how carbon-14 dating is used to estimate the age of an archaeological artefact.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carbon dating",
                statement:
                  "Living matter absorbs C-14 at a steady rate; after death it decays with a 5700-year half-life.",
              },
            ],
            steps: [
              {
                reasoning:
                  "While alive the organism absorbs carbon-14 at a constant rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After death, absorption stops and C-14 decays.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The remaining fraction of C-14 is measured.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Comparison with the known half-life gives the age of the artefact.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Living material absorbs carbon-14 at a steady rate; after death the carbon-14 decays with a half-life of 5700 years. Measuring the fraction of C-14 remaining and comparing it with the initial living level allows the age to be estimated.",
            commonErrors: [
              "Ignoring that the measured fraction must be compared with the level in living matter.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u7-nuclear",
      title: "Nuclear fission and fusion",
      skill: "Describe fission and fusion and their energy release.",
      lesson: {
        sections: [
          {
            heading: "Fission",
            body: "Heavy nucleus (U-235) absorbs neutron → splits into lighter nuclei + neutrons + **huge energy**. Chain reaction in nuclear reactors; controlled by moderators/control rods. Used in power stations, atomic bombs.",
          },
          {
            heading: "Fusion",
            body: "Light nuclei (hydrogen isotopes) combine → heavier nucleus + energy. Powers the sun/stars. Requires extremely high temperature/pressure — not yet controlled on Earth.",
          },
          {
            heading: "Comparison",
            body: "| | Fission | Fusion |\n|---|---|---|\n| Nuclei | heavy → light | light → heavy |\n| Conditions | room temp possible | millions of °C |\n| Waste | radioactive | less |\n| Use | reactors/bombs | stars (future power) |",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Which releases more energy per nucleon: fission or fusion?",
          solution:
            "Fusion — light nuclei have highest binding energy per nucleon; both release energy but fusion is more efficient per nucleon.",
        },
      },
      questions: [
        {
          id: "ciep-u7-nuclear-q1",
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
          id: "ciep-u7-nuclear-q2",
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
          id: "ciep-u7-nuclear-q3",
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
          id: "ciep-u7-nuclear-q4",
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
          id: "ciep-u7-nuclear-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process provides the energy of the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chemical reactions" },
              { id: "b", text: "Nuclear fission" },
              { id: "c", text: "Nuclear fusion" },
              { id: "d", text: "Radioactive decay" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fusion",
                statement: "Stars powered by fusion of light nuclei.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fusion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Nuclear fusion",
            commonErrors: ["Fission powers reactors, not the Sun."],
          },
        },
        {
          id: "ciep-u7-nuclear-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the function of the control rods in a nuclear reactor?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Absorb neutrons to control the chain reaction",
              },
              { id: "b", text: "Cool the fuel rods" },
              { id: "c", text: "Reflect gamma rays" },
              { id: "d", text: "Slow down neutrons" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactor",
                statement: "Control rods absorb neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{absorb } n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Absorb neutrons to control the chain reaction",
            commonErrors: ["Slowing neutrons is the moderator's role."],
          },
        },
        {
          id: "ciep-u7-nuclear-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which particle is released in each fission of a uranium nucleus and can trigger further fissions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electron" },
              { id: "b", text: "Neutron" },
              { id: "c", text: "Alpha particle" },
              { id: "d", text: "Proton" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fission",
                statement: "Fission releases neutrons.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "n", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** Neutron",
            commonErrors: [
              "Alpha and beta are decay products, not fission products.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why must the fuel in a fusion reactor be at extremely high temperature?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To make the nuclei radioactive" },
              {
                id: "b",
                text: "To give nuclei enough kinetic energy to overcome electrostatic repulsion",
              },
              { id: "c", text: "To ionise the hydrogen gas" },
              { id: "d", text: "To melt the containment vessel" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fusion",
                statement: "Nuclei must get close enough to fuse.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{high } T \\Rightarrow \\text{close approach}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To give nuclei enough kinetic energy to overcome electrostatic repulsion",
            commonErrors: ["Fusion needs heat, not radioactivity."],
          },
        },
        {
          id: "ciep-u7-nuclear-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Compared with fission, a major advantage of fusion is that it...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is easy to control at room temperature" },
              { id: "b", text: "Produces little long-lived radioactive waste" },
              { id: "c", text: "Uses heavy nuclei as fuel" },
              { id: "d", text: "Produces long-lived radioactive waste" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Fusion vs fission",
                statement: "Fusion: less waste, harder conditions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{less waste}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Produces little long-lived radioactive waste",
            commonErrors: ["Fusion is harder to achieve, not easier."],
          },
        },
        {
          id: "ciep-u7-nuclear-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is a chain reaction in nuclear fission?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Heat builds up in the reactor" },
              { id: "b", text: "Protons decay into neutrons" },
              { id: "c", text: "Atoms combine in sequence" },
              {
                id: "d",
                text: "Neutrons released in one fission trigger further fissions",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement:
                  "Each fission releases neutrons causing more fissions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "n \\rightarrow \\text{fission} \\rightarrow n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Neutrons released in one fission trigger further fissions",
            commonErrors: ["A chain reaction is about neutrons, not heat."],
          },
        },
        {
          id: "ciep-u7-nuclear-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In a fission chain reaction each fission releases 3 neutrons and each neutron causes one further fission. Starting with one fission, how many fissions occur in the second generation?",
          response: {
            type: "numeric",
            parts: [{ label: "Fissions", answer: 9, unit: "fissions" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement:
                  "3 neutrons per fission → 3× multiplication each generation.",
              },
            ],
            steps: [
              {
                reasoning: "First fission releases 3 neutrons → 3 fissions.",
                working: "3 \\times 1 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each of those releases 3 more → 9 fissions.",
                working: "3 \\times 3 = 9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9 fissions",
            commonErrors: ["Stopping after one generation and answering 3."],
          },
        },
        {
          id: "ciep-u7-nuclear-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Each fission releases 3 neutrons and each neutron causes one further fission. Starting with one fission, how many fissions occur in the fourth generation?",
          response: {
            type: "numeric",
            parts: [{ label: "Fissions", answer: 27, unit: "fissions" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement: "Number triples each generation.",
              },
            ],
            steps: [
              {
                reasoning: "Generations multiply by 3: 1 → 3 → 9 → 27.",
                working: "3^3 = 27",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fourth generation = 27 fissions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "27 fissions",
            commonErrors: [
              "Counting the initial fission as generation zero gives the wrong power of 3.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Each fission of uranium-235 releases about $3.2 \\times 10^{-11}$ J of energy. Calculate the energy released by $1.0 \\times 10^{15}$ fissions.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 32000, unit: "J" }],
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
                reasoning:
                  "$E = 3.2 \\times 10^{-11} \\times 1.0 \\times 10^{15}$.",
                working: "3.2 \\times 10^{-11} \\times 1.0 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$= 3.2 \\times 10^{4}$ J.",
                working: "= 3.2 \\times 10^{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy released is $3.2 \\times 10^{4}$ J (32 kJ).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.2 \\times 10^{4}$ J",
            commonErrors: [
              "Adding exponents incorrectly — $10^{-11} \\times 10^{15} = 10^{4}$.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In a nuclear reaction mass is converted to energy according to $E = mc^2$. Calculate the energy released when $0.002$ kg of mass is converted, taking $c = 3.0 \\times 10^{8}$ m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 180000000000000, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass-energy", statement: "$E = mc^2$" },
            ],
            steps: [
              {
                reasoning: "Use $E = mc^2$.",
                working: "E = mc^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute values: $E = 0.002 \\times (3.0 \\times 10^{8})^2$.",
                working: "E = 0.002 \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E = 1.8 \\times 10^{14}$ J.",
                working: "= 1.8 \\times 10^{14}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the energy in joules.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$1.8 \\times 10^{14}$ J",
            commonErrors: [
              "Squaring only part of $c$ or forgetting to square $c$ at all.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State the role of the moderator in a nuclear reactor.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Moderator",
                statement: "Slows neutrons so they can cause further fission.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Neutrons from fission move too fast to cause further fission efficiently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moderator (e.g. water/graphite) slows them to the right speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The moderator slows the fast neutrons released in fission so they have the right energy to cause further fissions.",
            commonErrors: [
              "Confusing the moderator with control rods — moderator slows, rods absorb.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a nuclear power station produces electricity from controlled fission.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Power station",
                statement:
                  "Controlled chain reaction → heat → steam → turbine → generator.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fuel (U-235) undergoes a controlled chain reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Control rods and moderator keep the reaction steady and safe.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Heat from fission boils water to steam which drives a turbine.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Turbine spins a generator to produce electricity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Controlled fission of uranium releases heat; the heat boils water to steam which drives a turbine connected to a generator, producing electricity.",
            commonErrors: [
              "Saying fission 'makes electricity directly' — it makes heat first.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the activity of a radioactive source plotted against time. Use the graph to determine the half-life of the isotope and predict the activity of the source after 50 days.",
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
              },
            ],
            points: [
              { at: [0, 400], label: "400 Bq" },
              { at: [10, 200], label: "200 Bq" },
              { at: [30, 50], label: "50 Bq" },
            ],
            caption:
              "Activity falls by half every 10 days — the half-life is constant for this isotope.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Half-life", answer: 10, unit: "days" },
              { label: "Activity after 50 days", answer: 12.5, unit: "Bq" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement:
                  "Activity halves every half-life: $A = A_0 \\times (\\tfrac{1}{2})^n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read from the graph: activity falls from 400 Bq to 200 Bq between t = 0 and t = 10 days, so one half-life is 10 days.",
                working:
                  "\\frac{400}{200} = 2 \\Rightarrow 1\\text{ half-life} = 10\\ \\text{days}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "50 days = 5 half-lives.",
                working: "\\frac{50}{10} = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Apply five halvings to 400 Bq: 400 → 200 → 100 → 50 → 25 → 12.5 Bq.",
                working: "400 \\times \\left(\\tfrac{1}{2}\\right)^5 = 12.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the half-life and the predicted activity with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Half-life = 10 days; activity after 50 days = 12.5 Bq",
            commonErrors: [
              "Counting only three half-lives for 50 days instead of five.",
              "Reading the graph at t = 30 and stopping instead of extrapolating to 50 days.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u7-radioactivity-notes",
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
