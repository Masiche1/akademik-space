import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "ediasphys-u1-lesson-1-2",
  code: "1-2",
  title: "Particles and Quantum Phenomena",
  goal: "I CAN describe atomic and nuclear structure, radioactivity and photon energy.",
  standards: [
    "P1 Particles and radiation",
    "Atomic structure",
    "Radioactivity",
  ],
  vocabulary: [
    {
      term: "Photon",
      definition: "Quantum of electromagnetic radiation; energy E = hf.",
    },
    {
      term: "Alpha / beta / gamma",
      definition:
        "Helium nucleus / fast electron / high-energy EM wave emitted in decay.",
    },
    {
      term: "Half-life",
      definition: "Time for half the nuclei in a sample to decay.",
    },
    {
      term: "Photoelectric effect",
      definition:
        "Emission of electrons from metal when light above threshold frequency strikes it.",
    },
  ],
  concepts: [
    {
      id: "ediasphys-u1-atomic",
      title: "Atomic and nuclear structure",
      skill: "Describe atoms, nuclei, isotopes and photon energy.",
      lesson: {
        sections: [
          {
            heading: "Atomic structure",
            figure: labeledFigure({
              width: 440,
              height: 280,
              shapes: [
                { t: "circle", cx: 220, cy: 140, r: 26, fill: "#fecaca", stroke: "#b91c1c" },
                { t: "circle", cx: 220, cy: 140, r: 52, fill: "none", stroke: "#94a3b8", strokeDasharray: "4 4" },
                { t: "circle", cx: 272, cy: 140, r: 52, fill: "none", stroke: "#94a3b8", strokeDasharray: "4 4" },
                { t: "circle", cx: 196, cy: 192, r: 52, fill: "none", stroke: "#94a3b8", strokeDasharray: "4 4" },
                { t: "circle", cx: 220, cy: 88, r: 4, fill: "#2563eb" },
                { t: "circle", cx: 272, cy: 140, r: 4, fill: "#2563eb" },
                { t: "circle", cx: 196, cy: 192, r: 4, fill: "#2563eb" },
              ],
              labels: [
                { text: "nucleus (p⁺ + n⁰)", at: [220, 140] },
                { text: "electron shells", at: [330, 100], target: [272, 96] },
              ],
              caption: "Bohr model: $Z$ = protons, $A$ = protons + neutrons.",
            }),
            body: "Atom: nucleus (protons +, neutrons neutral) surrounded by electrons in shells. Atomic number Z = protons; mass number A = protons + neutrons. Isotopes: same Z, different A. Most atoms stable; some nuclei unstable → radioactivity.",
          },
          {
            heading: "Photon energy",
            figure: acctTable(
              ["Region", "Wavelength", "Photon energy"],
              [
                ["Radio", "> 1 m", "lowest"],
                ["Microwave", "mm–cm", "low"],
                ["Infrared", "700 nm–1 mm", "low"],
                ["Visible", "400–700 nm", "medium"],
                ["Ultraviolet", "10–400 nm", "high"],
                ["X-ray / gamma", "< 10 nm", "highest"],
              ],
              {
                caption:
                  "$E = hf = hc/\\lambda$ — shorter $\\lambda$ means higher energy.",
              },
            ),
            body: "Light comes in photons: E = hf = hc/λ. Planck constant h = 6.63×10⁻³⁴ J s; c = 3×10⁸ m/s. Higher frequency/shorter wavelength = higher energy. Visible light ~400–700 nm; UV more energetic; IR less.",
          },
          {
            heading: "Photoelectric effect",
            figure: processFigure(
              [
                { title: "UV light", subtitle: "frequency f > f₀", icon: "zap" },
                { title: "Metal surface", subtitle: "work function φ", icon: "magnet" },
                { title: "Electron emitted", subtitle: "KE_max = hf − φ", icon: "atom" },
              ],
              { layout: "row", caption: "Instantaneous emission — proves photon nature." },
            ),
            body: "Light ejects electrons from metal surface if frequency exceeds threshold f₀. KE_max = hf − φ (work function). Demonstrates light's particle nature; no time delay; instantaneous emission.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "E = hf = hc/λ" },
          { name: "Key formula", statement: "KE_max = hf − φ" },
        ],
        workedExample: {
          problem: "Calculate photon energy for λ = 500 nm.",
          figure: acctTable(
            ["Step", "Working"],
            [
              ["Formula", "$E = hc/\\lambda$"],
              ["Substitute", "$E = \\frac{(6.63\\times10^{-34})(3\\times10^{8})}{500\\times10^{-9}}$"],
              ["Result", "$E = 3.98\\times10^{-19}\\ \\text{J} \\approx 2.5\\ \\text{eV}$"],
            ],
          ),
          solution:
            "E = hc/λ = (6.63×10⁻³⁴ × 3×10⁸)/(500×10⁻⁹) = 3.98×10⁻¹⁹ J ≈ 2.5 eV.",
        },
      },
      questions: [
        {
          id: "ediasphys-atom-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What determines the identity of an element?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electron mass" },
              { id: "b", text: "Atomic (proton) number" },
              { id: "c", text: "Mass number" },
              { id: "d", text: "Neutron number" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Atomic number",
                statement: "Z = protons = element identity.",
              },
            ],
            steps: [
              {
                reasoning: "Proton number defines element.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Atomic number",
          },
        },
        {
          id: "ediasphys-atom-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State two differences between alpha and beta particles.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "α vs β",
                statement: "Charge, mass, penetration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alpha: He nucleus (2p+2n), charge +2, mass 4; beta: electron, charge −1, negligible mass.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Alpha: low penetration (stopped by paper/skin); beta: medium (stopped by aluminium).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Alpha: strong ionisation; beta: weaker.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "α: heavy + charged, weak penetration; β: light −, medium",
            commonErrors: ["Reversing penetration."],
          },
        },
        {
          id: "ediasphys-atom-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the energy of a photon with frequency 6×10¹⁴ Hz.",
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 3.98e-19, tolerance: 0.01, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Photon energy",
                statement: "E = hf.",
              },
            ],
            steps: [
              {
                reasoning: "E = 6.63×10⁻³⁴ × 6×10¹⁴.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3.978×10⁻¹⁹ J.", marks: 1, markCode: "M" },
              { reasoning: "≈ 3.98×10⁻¹⁹ J.", marks: 1, markCode: "A" },
              { reasoning: "Correct units.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3.98×10⁻¹⁹ J",
            commonErrors: ["Using λ instead of f."],
          },
        },
        {
          id: "ediasphys-atom-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Explain the photoelectric effect and what it demonstrates about light.",
          parts: [
            { label: "a", prompt: "Describe the phenomenon.", marks: 3 },
            { label: "b", prompt: "Explain threshold frequency.", marks: 3 },
            {
              label: "c",
              prompt: "State what it proves about light.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Photoelectric",
                statement: "E = hf − φ; particle nature.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Light ejects electrons from metal surface.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Only if frequency above threshold.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "KE of electrons depends on frequency, not intensity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Threshold f₀: minimum frequency to eject electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Below f₀ no emission regardless of intensity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "hf₀ = work function φ (energy to remove electron).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Proves light has particle nature (photons).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "E = hf quantisation; one photon ejects one electron.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Instantaneous emission → no time delay.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclusion.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "Photons eject e⁻ if f > f₀; particle nature",
            commonErrors: ["Saying intensity determines KE."],
          },
        },
      ],
    },
    {
      id: "ediasphys-u1-radioactivity",
      title: "Radioactivity and decay",
      skill:
        "Describe alpha/beta/gamma decay, half-life and uses of radioisotopes.",
      lesson: {
        sections: [
          {
            heading: "Decay types",
            figure: compareTables(
              {
                title: "Alpha",
                columns: ["Property", "Value"],
                rows: [
                  ["Emitted", "Helium nucleus $^{4}_{2}\\text{He}$"],
                  ["Change", "$A-4$, $Z-2$"],
                  ["Ionisation / penetration", "Strong / weak (stopped by paper)"],
                ],
              },
              {
                title: "Beta & gamma",
                columns: ["Property", "Value"],
                rows: [
                  ["Beta emitted", "Fast electron ($n \\to p + e^-$)"],
                  ["Beta change", "$A$ same, $Z+1$"],
                  ["Gamma", "EM wave; no $A$/$Z$ change; most penetrating"],
                ],
              },
              { caption: "Penetration: $\\alpha < \\beta <$ gamma." },
            ),
            body: "Alpha: nucleus emits He nucleus (²⁴He); A−4, Z−2; strong ionisation, weak penetration. Beta (β⁻): neutron → proton + electron; A same, Z+1; medium penetration. Gamma: high-energy EM wave; no mass/charge change; weak ionisation, strong penetration.",
          },
          {
            heading: "Half-life",
            figure: acctTable(
              ["Isotope", "Half-life", "Use"],
              [
                ["Carbon-14", "$\\approx 5700$ yr", "Archaeological dating"],
                ["Iodine-131", "$\\approx 8$ days", "Thyroid treatment"],
                ["Technetium-99m", "$\\approx 6$ hours", "Medical imaging"],
                ["Cobalt-60", "$\\approx 5.3$ yr", "Radiotherapy, sterilisation"],
              ],
              {
                caption:
                  "$N = N_0\\left(\\tfrac12\\right)^{t/T_{1/2}}$ — activity halves each half-life.",
              },
            ),
            body: "Time for half the undecayed nuclei to decay. N = N₀(½)^(t/T½). Constant for each isotope. Carbon-14: ~5700 years (dating); iodine-131: ~8 days (thyroid); technetium-99m: ~6 hours (imaging).",
          },
          {
            heading: "Uses and safety",
            figure: processFigure(
              [
                { title: "Shield", subtitle: "Lead/concrete absorbs radiation", icon: "check-circle" },
                { title: "Distance", subtitle: "Intensity falls with distance²", icon: "globe" },
                { title: "Time", subtitle: "Minimise exposure duration", icon: "clock" },
              ],
              { layout: "row", caption: "Protection: shield, distance, time." },
            ),
            body: "Uses: medical imaging/tracers, radiotherapy (Co-60), sterilisation, smoke detectors (Am-241), carbon dating. Hazards: ionising radiation damages cells/DNA → cancer; shield with lead, minimise exposure time, increase distance.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "N = N₀ × (1/2)^(t/T½)" },
        ],
        workedExample: {
          problem:
            "A sample has 800 Bq initially; after 3 half-lives what remains?",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 900],
            series: [
              {
                kind: "points",
                points: [
                  [0, 800],
                  [1, 400],
                  [2, 200],
                  [3, 100],
                  [4, 50],
                  [5, 25],
                  [6, 12.5],
                ],
                color: "#2563eb",
                label: "activity / Bq",
              },
            ],
            points: [
              { at: [0, 800], label: "$N_0$" },
              { at: [3, 100], label: "$800 \\times \\tfrac18$" },
            ],
            caption: "Activity halves each half-life.",
          }),
          solution: "800 × (1/2)³ = 800 × 1/8 = 100 Bq.",
        },
      },
      questions: [
        {
          id: "ediasphys-radio-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which radiation is most penetrating?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "All equal" },
              { id: "c", text: "Beta" },
              { id: "d", text: "Alpha" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gamma",
                statement: "EM wave, no charge → least interaction.",
              },
            ],
            steps: [
              {
                reasoning: "Gamma penetrates lead/concrete.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gamma",
          },
        },
        {
          id: "ediasphys-radio-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A radioactive sample has activity 400 Bq. What is the activity after 2 half-lives?",
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 100, tolerance: 0.1, unit: "Bq" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Half-life",
                statement: "Halves each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "After 1: 200 Bq; after 2: 100 Bq.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "400 × (1/2)² = 100.", marks: 1, markCode: "M" },
              { reasoning: "Answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "100 Bq",
            commonErrors: ["Halving once only."],
          },
        },
        {
          id: "ediasphys-radio-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alpha particles are dangerous if inhaled but gamma is more dangerous externally.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation hazard",
                statement:
                  "Alpha: high ionisation short range; gamma: penetrates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alpha: strongly ionising but stopped by skin/paper — dangerous only if inside body (lungs).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inhaled alpha irradiates living tissue directly → high dose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gamma penetrates body → affects internal organs even externally.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conclude hazard depends on exposure route.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "α internal hazard; γ penetrates externally",
            commonErrors: ["Saying alpha is most dangerous always."],
          },
        },
        {
          id: "ediasphys-radio-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the three types of radioactive decay and their effects on the nucleus.",
          parts: [
            { label: "a", prompt: "Alpha decay.", marks: 3 },
            { label: "b", prompt: "Beta decay.", marks: 3 },
            { label: "c", prompt: "Gamma decay.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Decay types",
                statement: "α: A−4,Z−2; β: Z+1; γ: no change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alpha: emits ⁴He nucleus (2p+2n).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "A decreases by 4, Z by 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Strongly ionising, weak penetration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Beta: neutron → proton + electron emitted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "A unchanged, Z increases by 1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Medium penetration/ionisation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Gamma: high-energy EM wave emitted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No change in A or Z.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Weakly ionising, most penetrating.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Often accompanies α/β to release excess energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "α: A−4,Z−2; β: Z+1; γ: EM wave",
            commonErrors: ["Wrong A/Z changes."],
          },
        },
        {
          id: "ediasphys-radio-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the activity of a radioactive source over time. Use it to find the half-life and the activity after 30 hours.",
          figure: graphFigure({
            x: [0, 60],
            y: [0, 1000],
            series: [
              {
                kind: "points",
                points: [
                  [0, 960],
                  [10, 480],
                  [20, 240],
                  [30, 120],
                  [40, 60],
                  [50, 30],
                  [60, 15],
                ],
                color: "#2563eb",
                label: "activity / Bq",
              },
            ],
            points: [
              { at: [0, 960], label: "start" },
              { at: [10, 480], label: "half" },
            ],
            caption: "Activity in Bq against time in hours.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Half-life",
                statement: "Time for activity to halve.",
              },
            ],
            steps: [
              {
                reasoning: "Activity halves from 960 to 480 Bq in 10 h, so T½ = 10 h.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "30 h = 3 half-lives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "960 × (1/2)³ = 960/8 = 120 Bq.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State half-life and final activity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "T½ = 10 h; activity after 30 h = 120 Bq",
            commonErrors: ["Reading the graph at the wrong time."],
          },
        },
      ],
    },
  ],
};
