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

export const lessonp72: Lesson = {
  id: "olphys-u7-lesson-7-2",
  code: "7-2",
  title: "Radioactivity and Nuclear Energy",
  goal: "I CAN describe radioactive decay, half-life and nuclear energy.",
  standards: ["5054 7.2"],
  vocabulary: [
    {
      term: "Radioactivity",
      definition: "Spontaneous emission of radiation from unstable nuclei.",
    },
    {
      term: "Alpha (α)",
      definition:
        "Helium nucleus — 2 protons+2 neutrons, +2 charge, low penetration.",
    },
    {
      term: "Beta (β)",
      definition: "Fast electron, -1 charge, medium penetration.",
    },
    {
      term: "Gamma (γ)",
      definition: "EM wave, no charge, highest penetration.",
    },
    {
      term: "Half-life",
      definition: "Time for half the radioactive nuclei to decay.",
    },
    {
      term: "Nuclear fission",
      definition: "Heavy nucleus splits → energy + neutrons.",
    },
    { term: "Nuclear fusion", definition: "Light nuclei join → energy (Sun)." },
    { term: "Isotope", definition: "Same element, different neutron number." },
  ],
  concepts: [
    {
      id: "olphys-u7-radioactive-decay",
      title: "Radioactive decay and half-life",
      skill: "Describe decay types and calculate half-life.",
      lesson: {
        sections: [
          {
            heading: "Decay types",
            figure: decayFigure({
              caption:
                "Alpha (He nucleus), beta (fast electron) and gamma (EM wave) differ in charge, penetration and ionisation.",
            }),
            body: "- **Alpha**: loses 2p+2n → new element, heavy, stopped by paper\n- **Beta**: neutron→proton+electron, medium penetration\n- **Gamma**: EM radiation only, needs thick lead/concrete",
          },
          {
            heading: "Half-life",
            figure: halfLifeGraph(
              4,
              100,
              "Activity halves every half-life — decay is random, so only the fraction is predictable.",
            ),
            body: "Time for half the unstable nuclei to decay.\n\n- Constant for each isotope (e.g., C-14: 5700 years)\n- After each half-life: activity halves\n- Cannot predict individual decay — only probability",
          },
          {
            heading: "Uses and hazards",
            figure: acctTable(
              ["Aspect", "Detail"],
              [
                [
                  "Uses",
                  "Carbon dating, medical tracers, smoke detectors, sterilisation",
                ],
                [
                  "Hazard",
                  "Ionising radiation damages living cells and can cause cancer",
                ],
                ["Protection 1 — time", "Reduce exposure time"],
                [
                  "Protection 2 — distance",
                  "Intensity falls with distance from source",
                ],
                [
                  "Protection 3 — shielding",
                  "Use absorbing material (paper, Al, lead)",
                ],
              ],
              {
                title: "Uses, hazards and protection",
                caption:
                  "Match the isotope's half-life and penetration to the job; protect workers by time, distance and shielding.",
              },
            ),
            body: "Uses: carbon dating, medical tracers, smoke detectors, sterilisation.\n\nHazards: ionising radiation damages cells → cancer. Protection: time, distance, shielding.",
          },
        ],
        keyFormulas: [
          {
            name: "Half-life",
            statement:
              "$N = N_0 \\times \\left(\\dfrac{1}{2}\\right)^{t/T}\\\\ \\text{or}\\ \\text{activity halves per } T$",
          },
        ],
        workedExample: {
          problem:
            "Sample has 800 Bq activity, half-life 5 days. Activity after 15 days?",
          figure: halfLifeGraph(
            3,
            800,
            "Activity 800 Bq; 15 days = 3 half-lives → 800 → 400 → 200 → 100 Bq.",
          ),
          solution: "15/5 = 3 half-lives → 800 → 400 → 200 → 100 Bq.",
        },
      },
      questions: [
        {
          id: "olphys-u7-radioactive-decay-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is most penetrating?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beta" },
              { id: "b", text: "Alpha" },
              { id: "c", text: "Gamma" },
              { id: "d", text: "All same" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Gamma most penetrating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma \\text{ most}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Gamma",
            commonErrors: ["Alpha least penetrating."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q2",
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
              { reasoning: "State definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Time taken for half of the radioactive nuclei in a sample to decay (activity halves).",
            commonErrors: ["Saying 'half the sample disappears'."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An isotope has half-life 10 hours. Starting activity 1600 Bq, find activity after 30 hours.",
          figure: graphFigure({
            x: [0, 30],
            y: [0, 1700],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 1600],
                  [10, 800],
                  [20, 400],
                  [30, 200],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption: "Activity halves every 10 hours.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Halves each half-life.",
              },
            ],
            steps: [
              { reasoning: "30/10 = 3 half-lives.", marks: 1, markCode: "M" },
              { reasoning: "1600→800→400→200.", marks: 1, markCode: "M" },
              { reasoning: "= 200 Bq.", marks: 1, markCode: "A" },
              { reasoning: "Unit Bq.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "200 Bq",
            commonErrors: ["Wrong number of half-lives."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe radioactive decay and half-life.",
          parts: [
            { label: "a", prompt: "Three decay types.", marks: 3 },
            { label: "b", prompt: "Half-life definition.", marks: 3 },
            { label: "c", prompt: "Two uses of radioactivity.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radioactivity",
                statement: "α/β/γ; half-life; uses.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alpha/beta/gamma described.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Penetration order.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Time for half decay.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Activity halves.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any two uses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct applications.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) αβγ (b) half decay time (c) dating/tracers",
            commonErrors: ["In (a) wrong order."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Alpha radiation is stopped by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "thick concrete" },
              { id: "b", text: "nothing — it passes through all materials" },
              { id: "c", text: "a sheet of paper" },
              { id: "d", text: "only air" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alpha",
                statement: "Least penetrating — stopped by paper/skin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\alpha \\text{ stopped by paper}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A sheet of paper",
            commonErrors: ["Confusing alpha with gamma penetration."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A radioactive sample has an activity of 640 Bq. Calculate its activity after 3 half-lives.",
          figure: halfLifeGraph(
            3,
            640,
            "Activity 640 Bq falling over 3 half-lives.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 80, unit: "Bq" }],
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
                reasoning: "640 → 320 → 160 → 80.",
                working:
                  "640 \\rightarrow 320 \\rightarrow 160 \\rightarrow 80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 80 Bq.",
                working: "A = 80 \\text{ Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 Bq",
            commonErrors: ["Dividing by 3 instead of halving three times."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Beta radiation consists of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "neutrons only" },
              { id: "b", text: "helium nuclei" },
              { id: "c", text: "fast-moving electrons" },
              { id: "d", text: "electromagnetic waves" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Beta",
                statement: "Beta = fast electron.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\beta = e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Fast-moving electrons",
            commonErrors: ["Confusing beta with alpha particles."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what is meant by an isotope.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isotope",
                statement: "Same element, different number of neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Same number of protons (same element).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different number of neutrons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Atoms of the same element with the same number of protons but different numbers of neutrons.",
            commonErrors: [
              "Saying different number of protons — that would be a different element.",
            ],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Carbon-14 has a half-life of 5700 years. A sample of wood has an activity of 4000 Bq today. Calculate its activity 11 400 years ago.",
          figure: graphFigure({
            x: [0, 12000],
            y: [0, 4500],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 4000],
                  [5700, 2000],
                  [11400, 1000],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption:
              "Activity today is 4000 Bq; it halves every 5700 years, so it was higher in the past.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 16000, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement:
                  "Activity halves per half-life going forward; doubles going back.",
              },
            ],
            steps: [
              {
                reasoning: "11400 / 5700 = 2 half-lives.",
                working: "\\frac{11400}{5700} = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Going back doubles activity each half-life: 4000 → 8000 → 16000.",
                working: "4000 \\times 2 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 16000 Bq.",
                working: "A = 16000 \\text{ Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16000 Bq",
            commonErrors: [
              "Halving instead of doubling when going back in time.",
            ],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why it is impossible to predict exactly when a particular radioactive nucleus will decay.",
          parts: [
            {
              label: "a",
              prompt: "Describe the nature of radioactive decay.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain what can be predicted instead.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decay",
                statement:
                  "Decay is random/probabilistic; only average behaviour predictable.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Decay is spontaneous and random for each nucleus.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No way to know which nucleus decays next or when.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "We can predict the average — half-life and activity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For a large sample the fraction decaying per unit time is constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) decay is random for each nucleus (b) only average behaviour/half-life is predictable",
            commonErrors: ["Saying all nuclei decay at once after half-life."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A sample has an initial activity of 800 Bq. Calculate its activity after 4 half-lives.",
          figure: halfLifeGraph(4, 800, "Activity 800 Bq over 4 half-lives."),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 50, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "A = A0 / 2^n.",
              },
            ],
            steps: [
              {
                reasoning: "800 / 2⁴ = 800/16.",
                working: "\\frac{800}{2^4} = \\frac{800}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 50 Bq.",
                working: "A = 50 \\text{ Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 Bq",
            commonErrors: ["Dividing by 4 instead of 2⁴."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Gamma radiation is most effectively shielded by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a thin plastic sheet" },
              { id: "b", text: "paper" },
              { id: "c", text: "thick lead or concrete" },
              { id: "d", text: "aluminium foil" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gamma",
                statement: "Needs thick lead/concrete shielding.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma \\rightarrow \\text{lead/concrete}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Thick lead or concrete",
            commonErrors: ["Choosing paper — that stops alpha only."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The activity of a sample halves every 2 hours. The initial activity is 96 Bq. Calculate the activity after 8 hours.",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 110],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 96],
                  [2, 48],
                  [4, 24],
                  [6, 12],
                  [8, 6],
                ],
                color: "#dc2626",
                label: "activity / Bq",
              },
            ],
            caption: "Activity halves every 2 hours.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 6, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "8 h = 4 half-lives → divide by 16.",
              },
            ],
            steps: [
              {
                reasoning: "8/2 = 4 half-lives; 96/2⁴.",
                working: "\\frac{96}{2^4} = \\frac{96}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 6 Bq.",
                working: "A = 6 \\text{ Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 Bq",
            commonErrors: ["Counting only 2 half-lives instead of 4."],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Radiation workers are protected by three principles. Explain how time, distance and shielding each reduce exposure.",
          parts: [
            {
              label: "a",
              prompt: "Explain the roles of time and distance.",
              marks: 2,
            },
            { label: "b", prompt: "Explain the role of shielding.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation protection",
                statement:
                  "Less time, more distance, appropriate shielding reduce dose.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Shorter exposure time → less dose received.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Greater distance → radiation spreads out → lower intensity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Shielding (lead, concrete, gloves) absorbs radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Choose absorber matched to radiation type (e.g. lead for gamma).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) less time and more distance reduce dose (b) shielding absorbs radiation",
            commonErrors: [
              "Thinking shielding works equally for all radiation types.",
            ],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Carbon dating is used to estimate the age of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metal objects" },
              { id: "b", text: "organic materials such as wood and bones" },
              { id: "c", text: "the Earth itself" },
              { id: "d", text: "rocks and minerals" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Carbon dating",
                statement: "Uses C-14 half-life on organic material.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{C-14 dating organic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Organic materials such as wood and bones",
            commonErrors: [
              "Applying it to non-living materials that never had C-14.",
            ],
          },
        },
        {
          id: "olphys-u7-radioactive-decay-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why a radioactive sample's activity never actually reaches zero.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decay",
                statement:
                  "Random decay — always some nuclei remain undecayed.",
              },
            ],
            steps: [
              {
                reasoning: "Decay of each nucleus is random/probabilistic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "There is always a non-zero chance a nucleus remains undecayed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Decay is random, so there is always a chance some nuclei have not yet decayed — activity approaches zero but never reaches it.",
            commonErrors: [
              "Saying activity reaches exactly zero after enough half-lives.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u7-nuclear-energy",
      title: "Nuclear fission and fusion",
      skill: "Compare fission and fusion and their energy release.",
      lesson: {
        sections: [
          {
            heading: "Fission",
            figure: nuclearProcessFigure({
              type: "fission",
              caption:
                "U-235 absorbs a neutron and splits into lighter nuclei + neutrons + energy; neutrons sustain a chain reaction.",
            }),
            body: "Heavy nucleus (U-235) splits into lighter nuclei + neutrons + energy.\n\n- Chain reaction: neutrons cause more fissions\n- Used in nuclear power stations\n- Produces radioactive waste",
          },
          {
            heading: "Fusion",
            figure: nuclearProcessFigure({
              type: "fusion",
              caption:
                "Light nuclei fuse into a heavier nucleus, releasing energy — powers the Sun and stars.",
            }),
            body: "Light nuclei join to form heavier + energy.\n\n- Powers the Sun and stars\n- Needs extreme temperature/pressure\n- No long-lived radioactive waste",
          },
          {
            heading: "Energy comparison",
            figure: compareTables(
              {
                title: "Fission",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Process", "Heavy nucleus splits"],
                  ["Trigger", "Neutron absorption"],
                  ["Conditions", "Achievable on Earth"],
                  ["Use", "Nuclear power stations"],
                  ["Waste", "Long-lived radioactive products"],
                ],
              },
              {
                title: "Fusion",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Process", "Light nuclei join"],
                  ["Trigger", "Extreme heat and pressure"],
                  ["Conditions", "Millions of °C (stars)"],
                  ["Use", "Natural in stars; research on Earth"],
                  ["Waste", "Little long-lived waste"],
                ],
              },
              {
                caption:
                  "$E = mc^2$: both convert a small mass defect into energy.",
              },
            ),
            body: "Both release energy because mass converts to energy (E=mc²).\n\nFission: controlled in reactors; Fusion: research stage (ITER).",
          },
        ],
        keyFormulas: [{ name: "Mass-energy", statement: "$E = mc^2$" }],
        workedExample: {
          problem: "Which releases more energy per nucleon: fission or fusion?",
          figure: bindingEnergyFigure({
            caption:
              "Binding energy per nucleon is greatest near iron-56; fusion of light nuclei and fission of heavy nuclei both move towards the peak.",
          }),
          solution:
            "Both release energy; fusion releases more per nucleon but harder to achieve.",
        },
      },
      questions: [
        {
          id: "olphys-u7-nuclear-energy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nuclear fission?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Heavy nucleus splits" },
              { id: "b", text: "Nuclei join" },
              { id: "c", text: "Electron moves" },
              { id: "d", text: "Atom ionises" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Heavy nucleus splits",
            commonErrors: ["Confusing with fusion."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Where does nuclear fusion occur naturally?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "property", name: "Fusion", statement: "Sun/stars." },
            ],
            steps: [
              { reasoning: "Sun/stars.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "In the Sun and other stars.",
            commonErrors: ["Saying nuclear reactors."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the chain reaction in nuclear fission.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fission",
                statement: "Neutrons trigger more fissions.",
              },
            ],
            steps: [
              { reasoning: "Neutron hits U-235.", marks: 1, markCode: "M" },
              {
                reasoning: "Fission releases more neutrons.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Chain continues.", marks: 1, markCode: "M" },
              { reasoning: "Energy released.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A neutron causes U-235 to fission, releasing energy and more neutrons — these trigger further fissions in a chain reaction.",
            commonErrors: ["Not mentioning neutron multiplication."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare nuclear fission and fusion.",
          parts: [
            { label: "a", prompt: "Process description.", marks: 3 },
            { label: "b", prompt: "Where each occurs.", marks: 3 },
            { label: "c", prompt: "Advantages/disadvantages.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fission/Fusion",
                statement: "Split vs join; reactor vs Sun.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fission: split heavy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fusion: join light.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Fission: reactors.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Fusion: Sun.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Waste vs clean.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conditions needed.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) split vs join (b) reactor vs Sun (c) waste vs clean",
            commonErrors: ["Swapping processes."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Nuclear fusion is the process that powers...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "petrol engines" },
              { id: "b", text: "nuclear power stations" },
              { id: "c", text: "coal-fired power stations" },
              { id: "d", text: "the Sun and other stars" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Fusion", statement: "Powers stars." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fusion} \\rightarrow \\text{stars}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The Sun and other stars",
            commonErrors: ["Confusing fusion with fission in reactors."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A nuclear chain reaction is sustained because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "each fission releases neutrons that cause further fissions",
              },
              { id: "b", text: "protons are released" },
              { id: "c", text: "the nucleus splits into two equal halves" },
              { id: "d", text: "the fuel gets hotter" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement: "Released neutrons trigger more fissions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{neutrons} \\rightarrow \\text{more fissions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Each fission releases neutrons that cause further fissions",
            commonErrors: ["Saying the reaction is sustained by heat alone."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what happens during nuclear fission.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fission",
                statement:
                  "Heavy nucleus splits into lighter nuclei + neutrons + energy.",
              },
            ],
            steps: [
              {
                reasoning: "Heavy nucleus (e.g. U-235) splits.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products: lighter nuclei, neutrons and energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A heavy nucleus splits into two lighter nuclei, releasing neutrons and energy.",
            commonErrors: ["Describing fusion instead — nuclei joining."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State one advantage of nuclear fusion over nuclear fission as an energy source.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fusion",
                statement:
                  "No long-lived radioactive waste; more energy per nucleon.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fusion produces little/no long-lived radioactive waste.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Or: releases more energy per nucleon / fuel is abundant (hydrogen).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fusion produces no significant long-lived radioactive waste (and releases more energy per nucleon).",
            commonErrors: [
              "Claiming fusion is already used in power stations.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Nuclear fission is used to generate electricity in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the Sun" },
              { id: "b", text: "batteries" },
              { id: "c", text: "hydroelectric dams" },
              { id: "d", text: "nuclear power stations" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Fission",
                statement: "Used in nuclear reactors.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fission} \\rightarrow \\text{reactors}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Nuclear power stations",
            commonErrors: ["Confusing with fusion which powers stars."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a chain reaction proceeds in a nuclear reactor.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe what happens when a neutron hits a uranium nucleus.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how the reaction is sustained.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement:
                  "Neutron → fission → more neutrons → sustained reaction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A neutron is absorbed by U-235 causing it to split.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Energy and two or three more neutrons are released.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Released neutrons strike other U-235 nuclei.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each fission produces more neutrons → self-sustaining chain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) neutron absorbed → fission + energy + more neutrons (b) neutrons trigger further fissions → chain continues",
            commonErrors: [
              "Forgetting that neutrons are released in each fission.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A small mass of $2.0 \\times 10^{-27}$ kg is converted into energy in a nuclear reaction. Calculate the energy released. ($E = mc^2$, $c = 3.0 \\times 10^{8}$ m/s)",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 4e-10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 9e-11],
                  [2, 1.8e-10],
                  [3, 2.7e-10],
                  [4, 3.6e-10],
                ],
                color: "#2563eb",
                label: "$E$ / J",
              },
            ],
            caption:
              "Mass converted (in units of $10^{-27}$ kg) vs energy released — $E = mc^2$ is a straight line through the origin.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 1.8e-10, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass-energy", statement: "E = mc²." },
            ],
            steps: [
              {
                reasoning: "E = 2.0 × 10⁻²⁷ × (3.0 × 10⁸)².",
                working: "E = 2.0 \\times 10^{-27} \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1.8 × 10⁻¹⁰ J.",
                working: "E = 1.8 \\times 10^{-10} \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.8 \\times 10^{-10}$ J",
            commonErrors: ["Forgetting to square c."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Nuclear fusion is difficult to achieve on Earth because it requires...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "very low temperatures" },
              { id: "b", text: "a strong magnetic field only" },
              { id: "c", text: "no energy input" },
              { id: "d", text: "extremely high temperature and pressure" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fusion",
                statement: "Needs extreme T and P to overcome repulsion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{high } T, P",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Extremely high temperature and pressure",
            commonErrors: ["Thinking fusion needs low temperature."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why nuclear fission produces radioactive waste while nuclear fusion does not produce significant long-lived waste.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Waste",
                statement:
                  "Fission products are unstable radioactive nuclei; fusion products (e.g. helium) are stable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fission of heavy nuclei produces a range of unstable fragments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These fragments are radioactive and remain hazardous for long periods.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fusion of light nuclei produces stable products like helium — little long-lived waste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fission fragments are unstable and stay radioactive for long periods; fusion products are stable nuclei with little long-lived waste.",
            commonErrors: [
              "Saying fusion produces no waste at all — it produces little long-lived waste.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A mass of $1.0 \\times 10^{-26}$ kg is converted into energy. Calculate the energy released. ($E = mc^2$, $c = 3.0 \\times 10^{8}$ m/s)",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 1.1e-9],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 4.5e-10],
                  [10, 9e-10],
                  [12, 1.08e-9],
                ],
                color: "#2563eb",
                label: "$E$ / J",
              },
            ],
            caption:
              "Mass converted (in units of $10^{-27}$ kg) vs energy released — $E = mc^2$ with $c = 3.0 \\times 10^{8}$ m/s.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 9e-10, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass-energy", statement: "E = mc²." },
            ],
            steps: [
              {
                reasoning: "E = 1.0 × 10⁻²⁶ × (3.0 × 10⁸)².",
                working: "E = 1.0 \\times 10^{-26} \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 9.0 × 10⁻¹⁰ J.",
                working: "E = 9.0 \\times 10^{-10} \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9.0 \\times 10^{-10}$ J",
            commonErrors: ["Multiplying by c instead of c²."],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a disadvantage of using nuclear fission for electricity generation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It produces no energy" },
              { id: "b", text: "It cannot be controlled" },
              { id: "c", text: "It produces long-lived radioactive waste" },
              { id: "d", text: "It requires no fuel" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fission",
                statement: "Produces radioactive waste.",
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
            finalAnswer: "**(c)** It produces long-lived radioactive waste",
            commonErrors: [
              "Choosing 'cannot be controlled' — reactors are controlled.",
            ],
          },
        },
        {
          id: "olphys-u7-nuclear-energy-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how a nuclear reactor controls the chain reaction to produce a steady supply of energy.",
          parts: [
            {
              label: "a",
              prompt: "Describe the role of control rods.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how the heat produced is used.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactor",
                statement:
                  "Control rods absorb neutrons; heat → steam → turbine.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Control rods absorb neutrons, reducing the number available for fission.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Raising/lowering rods controls the reaction rate — critical steady state.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Fission heat boils water to make steam.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Steam drives a turbine/generator producing electricity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) control rods absorb neutrons to keep reaction steady (b) heat boils water → steam → turbine → electricity",
            commonErrors: [
              "Saying control rods add fuel — they absorb neutrons.",
            ],
          },
        },
        {
          id: "cieolp-u7-nuclear-energy-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows the energy released, $E$, when different masses $m$ are converted in a nuclear reaction ($c = 3.0 \\times 10^{8}$ m/s). Use the graph to determine the energy released when a mass of $6.0 \\times 10^{-27}$ kg is converted.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 5.5e-10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 1.8e-10],
                  [4, 3.6e-10],
                  [6, 5.4e-10],
                  [8, 7.2e-10],
                  [10, 9.0e-10],
                ],
                color: "#2563eb",
                label: "$E$ / J",
              },
            ],
            points: [{ at: [6, 5.4e-10], label: "$5.4 \\times 10^{-10}$ J" }],
            caption:
              "Mass converted (in units of $10^{-27}$ kg) against energy released — a straight line through the origin ($E = mc^2$).",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "energy",
                answer: 5.4e-10,
                tolerance: 0.05e-10,
                unit: "J",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass-energy equivalence",
                statement: "$E = mc^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the energy corresponding to $6.0 \\times 10^{-27}$ kg on the line.",
                working:
                  "E = mc^2 = 6.0 \\times 10^{-27} \\times (3.0 \\times 10^{8})^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute $c^2 = 9.0 \\times 10^{16}$ and multiply.",
                working: "E = 6.0 \\times 10^{-27} \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy released.",
                working: "E = 5.4 \\times 10^{-10}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5.4 \\times 10^{-10}$ J",
            commonErrors: [
              "Using $c$ instead of $c^2$, or misplacing the powers of ten.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u7-nuclear-notes",
      title: "Radioactivity and nuclear energy — revision notes",
      summary: "α/β/γ, half-life, fission, fusion.",
      sections: [
        {
          heading: "Key facts",
          body: "α stopped by paper, β by aluminium, γ needs lead. Half-life halves activity. Fission=split (reactors); fusion=join (Sun).",
        },
        {
          heading: "Exam technique",
          body: "- Penetration: α<β<γ.\n- Half-life: activity halves each T.\n- Chain reaction needs neutrons.",
        },
      ],
    },
  ],
};
