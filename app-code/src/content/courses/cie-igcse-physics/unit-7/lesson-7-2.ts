import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  bindingEnergyFigure,
  decayFigure,
  graphFigure,
  halfLifeGraph,
  nuclearProcessFigure,
} from "../figures.ts";

export const lessonp72: Lesson = {
  id: "ciep-u7-lesson-7-2",
  code: "7-2",
  title: "Radioactivity and Nuclear Energy",
  goal: "I CAN describe radioactive decay, half-life and nuclear energy.",
  standards: ["0655 7.2"],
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
      id: "ciep-u7-radioactive-decay",
      title: "Radioactive decay and half-life",
      skill: "Describe decay types and calculate half-life.",
      lesson: {
        sections: [
          {
            heading: "Decay types",
            figure: decayFigure({
              caption:
                "Alpha: helium nucleus (+2), stopped by paper. Beta: fast electron (−1), stopped by aluminium. Gamma: EM wave, needs lead or concrete.",
            }),
            body: "- **Alpha**: loses 2p+2n → new element, heavy, stopped by paper\n- **Beta**: neutron→proton+electron, medium penetration\n- **Gamma**: EM radiation only, needs thick lead/concrete",
          },
          {
            heading: "Half-life",
            figure: halfLifeGraph(
              4,
              100,
              "Activity falls by half each half-life — the isotope's half-life is constant.",
            ),
            body: "Time for half the unstable nuclei to decay.\n\n- Constant for each isotope (e.g., C-14: 5700 years)\n- After each half-life: activity halves\n- Cannot predict individual decay — only probability",
          },
          {
            heading: "Uses and hazards",
            figure: decayFigure({
              caption:
                "Uses: carbon dating, medical tracers, smoke detectors, sterilisation. Hazard: ionising radiation damages cells → cancer.",
            }),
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
            "800 → 400 → 200 → 100 Bq over three half-lives of 5 days each.",
          ),
          solution: "15/5 = 3 half-lives → 800 → 400 → 200 → 100 Bq.",
        },
      },
      questions: [
        {
          id: "ciep-u7-radioactive-decay-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is most penetrating?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "Beta" },
              { id: "c", text: "All same" },
              { id: "d", text: "Alpha" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Gamma",
            commonErrors: ["Alpha least penetrating."],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q2",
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
          id: "ciep-u7-radioactive-decay-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An isotope has half-life 10 hours. Starting activity 1600 Bq, find activity after 30 hours.",
          figure: halfLifeGraph(
            3,
            1600,
            "1600 Bq halves every 10 hours — read off 30 hours.",
          ),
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
          id: "ciep-u7-radioactive-decay-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe radioactive decay and half-life.",
          figure: decayFigure({
            caption:
              "α, β and γ emissions from an unstable nucleus; activity halves each half-life.",
          }),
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
          id: "ciep-u7-radioactive-decay-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In alpha decay, the mass number of the nucleus decreases by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2" },
              { id: "b", text: "0" },
              { id: "c", text: "1" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alpha decay",
                statement:
                  "Alpha particle = 2 protons + 2 neutrons, mass number 4.",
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
            finalAnswer: "**(d)** 4",
            commonErrors: [
              "Confusing mass number decrease (4) with charge decrease (2).",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In beta-minus decay, a neutron changes into...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An alpha particle" },
              { id: "b", text: "A proton only" },
              { id: "c", text: "A photon" },
              { id: "d", text: "A proton and an electron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Beta decay",
                statement: "Neutron → proton + electron.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "n \\rightarrow p + e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A proton and an electron",
            commonErrors: [
              "The electron is emitted; the neutron becomes a proton.",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which type of radiation is used in smoke detectors?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beta" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Alpha" },
              { id: "d", text: "X-rays" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Smoke detector",
                statement: "Alpha ionises air between plates.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\alpha \\text{ ionises air}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Alpha",
            commonErrors: ["Gamma is too penetrating to be stopped by smoke."],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The activity of a radioactive source is measured in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bequerels" },
              { id: "b", text: "Grays" },
              { id: "c", text: "Joules" },
              { id: "d", text: "Watts" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activity",
                statement: "Decays per second; unit becquerel (Bq).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Bq} = \\text{decays/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Bequerels",
            commonErrors: ["Grays measure absorbed dose, not activity."],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why can we not predict exactly when a single unstable nucleus will decay?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The nucleus is too small to observe" },
              { id: "b", text: "Decay depends on temperature" },
              {
                id: "c",
                text: "Decay is a random process — only the probability can be predicted",
              },
              { id: "d", text: "All nuclei decay at the same time" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decay",
                statement: "Radioactive decay is random.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{random}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Decay is a random process — only the probability can be predicted",
            commonErrors: [
              "Half-life describes the average behaviour of many nuclei.",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is gamma radiation often emitted together with alpha or beta particles?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To slow the decay down" },
              {
                id: "b",
                text: "To release excess energy when the daughter nucleus is left in an excited state",
              },
              { id: "c", text: "To increase the charge of the nucleus" },
              { id: "d", text: "To make the decay reversible" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gamma emission",
                statement: "Excited nucleus emits gamma to reach ground state.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E^* \\rightarrow E_0 + \\gamma",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To release excess energy when the daughter nucleus is left in an excited state",
            commonErrors: [
              "Gamma does not change the nucleus — it only carries away energy.",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An isotope has a half-life of 4 hours. A sample initially contains 960 undecayed nuclei. How many undecayed nuclei remain after 20 hours?",
          figure: halfLifeGraph(
            5,
            960,
            "Undecayed nuclei fall by half every 4 hours.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Nuclei remaining", answer: 30, unit: "nuclei" }],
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
                reasoning: "20/4 = 5 half-lives.",
                working: "\\frac{20}{4} = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "960 × (1/2)⁵ = 960/32 = 30.",
                working: "960 \\times \\left(\\tfrac{1}{2}\\right)^5 = 30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 nuclei",
            commonErrors: ["Counting only four half-lives instead of five."],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A sample has an initial activity of 640 Bq and a half-life of 8 hours. Calculate its activity after 24 hours.",
          figure: halfLifeGraph(
            3,
            640,
            "Activity halves every 8 hours — three halvings by 24 hours.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 80, unit: "Bq" }],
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
                reasoning: "24/8 = 3 half-lives.",
                working: "\\frac{24}{8} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "640 → 320 → 160 → 80 Bq.",
                working: "640 \\times \\left(\\tfrac{1}{2}\\right)^3 = 80",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Activity is 80 Bq.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "80 Bq",
            commonErrors: ["Using 24/8 = 3 but halving only twice."],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "An isotope has a half-life of 3 days. A sample initially contains 2000 undecayed nuclei. How many remain undecayed after 15 days?",
          figure: halfLifeGraph(
            5,
            2000,
            "Undecayed nuclei fall by half every 3 days.",
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Nuclei remaining", answer: 62.5, unit: "nuclei" },
            ],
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
                reasoning: "15/3 = 5 half-lives.",
                working: "\\frac{15}{3} = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2000 × (1/2)⁵ = 2000/32.",
                working: "2000 \\times \\left(\\tfrac{1}{2}\\right)^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 62.5 nuclei (about 63).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "62.5 nuclei",
            commonErrors: [
              "Rounding to a whole number too early and losing accuracy.",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample's activity falls from 400 Bq to 50 Bq in 12 days. Assuming the activity halves every half-life, determine the half-life of the isotope.",
          figure: graphFigure({
            x: [0, 14],
            y: [0, 450],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 400],
                  [4, 200],
                  [8, 100],
                  [12, 50],
                ],
                color: "#dc2626",
              },
            ],
            points: [
              { at: [0, 400], label: "400 Bq" },
              { at: [4, 200], label: "200 Bq" },
              { at: [12, 50], label: "50 Bq" },
            ],
            caption:
              "Activity plotted against time — count the halvings between 400 Bq and 50 Bq.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Half-life", answer: 4, unit: "days" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Halving each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "400 → 200 → 100 → 50, so 3 half-lives.",
                working: "\\frac{400}{50} = 8 = 2^3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "3 half-lives = 12 days.", marks: 1, markCode: "M" },
              {
                reasoning: "T = 12/3 = 4 days.",
                working: "\\frac{12}{3} = 4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the half-life in days.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4 days",
            commonErrors: [
              "Dividing 12 by 8 instead of by 3 (the number of halvings).",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State one difference between the activity of a sample and the number of undecayed nuclei in it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activity",
                statement:
                  "Activity = decays per second; nuclei = count of remaining unstable nuclei.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Activity is a rate (decays per second, Bq); the number of nuclei is a count.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both decrease with the same half-life but are different quantities.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Activity is the rate of decay (decays per second in becquerels), while the number of undecayed nuclei is a count of the remaining unstable nuclei — both halve every half-life.",
            commonErrors: [
              "Saying they are the same thing — one is a rate, one is a count.",
            ],
          },
        },
        {
          id: "ciep-u7-radioactive-decay-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a radioisotope with a very long half-life is unsuitable as a medical tracer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tracer choice",
                statement:
                  "Tracers should decay quickly to limit patient dose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A tracer is introduced into the body and must be tracked.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A long half-life means it stays radioactive in the body for a long time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This delivers a larger radiation dose to the patient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So a short half-life is preferred — it decays away quickly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A long half-life tracer would remain radioactive inside the patient for a long time, giving a much larger radiation dose; a short half-life lets it decay away soon after the scan.",
            commonErrors: ["Ignoring the dose to the patient."],
          },
        },
      ],
    },
    {
      id: "ciep-u7-nuclear-energy",
      title: "Nuclear fission and fusion",
      skill: "Compare fission and fusion and their energy release.",
      lesson: {
        sections: [
          {
            heading: "Fission",
            figure: nuclearProcessFigure({
              type: "fission",
              caption:
                "U-235 absorbs a neutron and splits into two lighter nuclei + neutrons + energy — a chain reaction is possible.",
            }),
            body: "Heavy nucleus (U-235) splits into lighter nuclei + neutrons + energy.\n\n- Chain reaction: neutrons cause more fissions\n- Used in nuclear power stations\n- Produces radioactive waste",
          },
          {
            heading: "Fusion",
            figure: nuclearProcessFigure({
              type: "fusion",
              caption:
                "Light nuclei (hydrogen isotopes) join to form a heavier nucleus — powers the Sun.",
            }),
            body: "Light nuclei join to form heavier + energy.\n\n- Powers the Sun and stars\n- Needs extreme temperature/pressure\n- No long-lived radioactive waste",
          },
          {
            heading: "Energy comparison",
            figure: bindingEnergyFigure({
              caption:
                "Binding energy per nucleon peaks near iron — both fission and fusion move nuclei toward the peak, releasing energy.",
            }),
            body: "Both release energy because mass converts to energy (E=mc²).\n\nFission: controlled in reactors; Fusion: research stage (ITER).",
          },
        ],
        keyFormulas: [{ name: "Mass-energy", statement: "$E = mc^2$" }],
        workedExample: {
          problem: "Which releases more energy per nucleon: fission or fusion?",
          figure: bindingEnergyFigure({
            caption:
              "Light nuclei gain the most binding energy per nucleon by fusing; heavy nuclei gain by splitting — both release energy.",
          }),
          solution:
            "Both release energy; fusion releases more per nucleon but harder to achieve.",
        },
      },
      questions: [
        {
          id: "ciep-u7-nuclear-energy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nuclear fission?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Atom ionises" },
              { id: "b", text: "Electron moves" },
              { id: "c", text: "Nuclei join" },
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
          id: "ciep-u7-nuclear-energy-q2",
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
          id: "ciep-u7-nuclear-energy-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the chain reaction in nuclear fission.",
          figure: nuclearProcessFigure({
            type: "fission",
            caption:
              "Each fission releases neutrons that trigger further fissions.",
          }),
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
          id: "ciep-u7-nuclear-energy-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare nuclear fission and fusion.",
          figure: bindingEnergyFigure({
            caption:
              "Both fission and fusion move nuclei toward the peak of binding energy per nucleon — the direction of the move tells you the process.",
          }),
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
          id: "ciep-u7-nuclear-energy-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the role of the moderator in a nuclear fission reactor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Enriches the uranium fuel" },
              { id: "b", text: "Cools the reactor core" },
              { id: "c", text: "Absorbs all the neutrons" },
              { id: "d", text: "Slows down the neutrons" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Moderator",
                statement: "Slows neutrons to fission-friendly speeds.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{slow neutrons}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Slows down the neutrons",
            commonErrors: ["Absorbing neutrons is the control rods' job."],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is used as the fuel in most nuclear fission reactors?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plutonium-239 only" },
              { id: "b", text: "Hydrogen-2" },
              { id: "c", text: "Carbon-14" },
              { id: "d", text: "Uranium-235" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fuel",
                statement: "U-235 undergoes fission.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "{}^{235}\\text{U}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Uranium-235",
            commonErrors: ["Hydrogen isotopes are fusion fuels."],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which nuclei are fused together in the Sun to release energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neutrons and protons only" },
              { id: "b", text: "Light nuclei such as hydrogen isotopes" },
              { id: "c", text: "Heavy nuclei like uranium" },
              { id: "d", text: "Any two identical atoms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fusion",
                statement: "Light nuclei join → heavier nucleus.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "H \\rightarrow He",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Light nuclei such as hydrogen isotopes",
            commonErrors: [
              "Fission uses heavy nuclei; fusion uses light nuclei.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is controlled fusion not yet used to generate electricity on Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It cannot be detected" },
              { id: "b", text: "Fusion produces no energy" },
              {
                id: "c",
                text: "The required temperature and pressure are extremely difficult to achieve and contain",
              },
              { id: "d", text: "Fusion fuel is too rare" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fusion",
                statement: "Needs millions of °C — hard to contain.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\sim 10^7 \\ ^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The required temperature and pressure are extremely difficult to achieve and contain",
            commonErrors: [
              "It is an engineering difficulty, not an energy problem.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the ultimate source of the Sun's energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chemical burning of hydrogen" },
              { id: "b", text: "Radioactive decay of uranium" },
              { id: "c", text: "Gravitational collapse only" },
              { id: "d", text: "Nuclear fusion of light nuclei" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sun",
                statement: "Fusion of hydrogen → helium releases energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "4p \\rightarrow \\alpha + 2e^+ + 2\\nu",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Nuclear fusion of light nuclei",
            commonErrors: [
              "The Sun is not burning chemically — it is fusing nuclei.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about nuclear waste is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fission produces long-lived radioactive waste that must be stored safely",
              },
              {
                id: "b",
                text: "Fusion produces more long-lived radioactive waste than fission",
              },
              { id: "c", text: "Neither process produces any waste" },
              { id: "d", text: "Waste from fission is completely harmless" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Waste",
                statement: "Fission → radioactive waste; fusion → much less.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fission waste}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Fission produces long-lived radioactive waste that must be stored safely",
            commonErrors: [
              "Fusion still produces some waste but far less than fission.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Each fission of uranium-235 releases 3 neutrons and each neutron can cause one further fission. Starting with a single fission, how many neutrons are released in the first generation of fissions?",
          response: {
            type: "numeric",
            parts: [{ label: "Neutrons", answer: 3, unit: "neutrons" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chain reaction",
                statement: "3 neutrons released per fission.",
              },
            ],
            steps: [
              {
                reasoning: "One fission releases 3 neutrons.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer is 3 neutrons.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3 neutrons",
            commonErrors: ["Confusing neutrons released with fissions caused."],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "The mass-energy equation is $E = mc^2$. Calculate the energy released when $0.001$ kg of mass is converted to energy, taking $c = 3.0 \\times 10^{8}$ m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 90000000000000, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass-energy", statement: "$E = mc^2$" },
            ],
            steps: [
              {
                reasoning:
                  "Substitute: $E = 0.001 \\times (3.0 \\times 10^{8})^2$.",
                working: "E = 0.001 \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E = 9.0 \\times 10^{13}$ J.",
                working: "= 9.0 \\times 10^{13}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy in joules.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9.0 \\times 10^{13}$ J",
            commonErrors: ["Forgetting to square the speed of light."],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Each fission of uranium-235 releases about $200$ MeV of energy, where $1\\ \\text{MeV} = 1.6 \\times 10^{-13}$ J. Calculate the energy released by $2.0 \\times 10^{15}$ fissions.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 64000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy per fission",
                statement:
                  "Convert MeV to J then multiply by number of fissions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy per fission: $200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}$ J.",
                working:
                  "200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total: $3.2 \\times 10^{-11} \\times 2.0 \\times 10^{15}$.",
                working:
                  "3.2 \\times 10^{-11} \\times 2.0 \\times 10^{15} = 6.4 \\times 10^{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy released is $6.4 \\times 10^{4}$ J.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.4 \\times 10^{4}$ J",
            commonErrors: [
              "Multiplying by the number of fissions before converting units.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fission reaction converts a mass of $3.0 \\times 10^{-26}$ kg into energy. Calculate the energy released, taking $c = 3.0 \\times 10^{8}$ m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 2.7e-9, unit: "J" }],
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
                  "Substitute: $E = 3.0 \\times 10^{-26} \\times (3.0 \\times 10^{8})^2$.",
                working: "E = 3.0 \\times 10^{-26} \\times 9.0 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E = 2.7 \\times 10^{-9}$ J.",
                working: "= 2.7 \\times 10^{-9}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the energy in joules.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$2.7 \\times 10^{-9}$ J",
            commonErrors: ["Mishandling the powers of ten when multiplying."],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State what the equation $E = mc^2$ tells us about nuclear energy release.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass-energy",
                statement: "Mass converts to energy; small mass → huge energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A small amount of mass is converted to a very large amount of energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is why nuclear reactions release so much energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A tiny mass defect is converted into a very large amount of energy — this is the source of the huge energy released in fission and fusion.",
            commonErrors: [
              "Saying mass is 'destroyed' — it is converted to energy.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Discuss the advantages and disadvantages of using nuclear fission to generate electricity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Nuclear power",
                statement:
                  "Pros: high energy density, low CO₂. Cons: radioactive waste, accidents, fuel cost.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Advantage: very large energy from small fuel mass; no CO₂ emitted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Disadvantage: produces long-lived radioactive waste needing safe storage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Disadvantage: risk of accidents releasing radiation; fuel is expensive/limited.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced conclusion on use.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fission gives huge energy from little fuel with no carbon dioxide, but it produces long-lived radioactive waste and carries accident risk — a trade-off weighed in policy decisions.",
            commonErrors: [
              "Listing only advantages or only disadvantages — question asks for both.",
            ],
          },
        },
        {
          id: "ciep-u7-nuclear-energy-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives data for radioisotopes used as medical tracers in a hospital. Isotope R is injected into a patient and its activity is measured immediately after injection as 1600 Bq. Calculate the activity remaining after 10 hours.",
          figure: acctTable(
            ["Isotope", "Half-life", "Typical use"],
            [
              ["P", "4 h", "lung scan"],
              ["Q", "6 h", "bone scan"],
              ["R", "2 h", "thyroid scan"],
            ],
            {
              caption:
                "Medical tracers are chosen for their short half-lives so the dose to the patient is limited.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 50, unit: "Bq" }],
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
                  "From the table, isotope R has a half-life of 2 hours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "10 hours = 5 half-lives.",
                working: "\\frac{10}{2} = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Halve five times: 1600 → 800 → 400 → 200 → 100 → 50 Bq.",
                working: "1600 \\times \\left(\\tfrac{1}{2}\\right)^5 = 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the activity in becquerels.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 Bq",
            commonErrors: [
              "Using the half-life of a different isotope from the table.",
              "Counting only four half-lives instead of five.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u7-nuclear-notes",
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
