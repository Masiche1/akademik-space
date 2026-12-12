import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  apPEmWave,
  rcChargingGraph,
  rcCircuitFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "app2-u2-lesson-2-2",
  code: "2-2",
  title: "RC Circuits and Electromagnetic Waves",
  goal: "I CAN analyze RC circuits and describe EM wave properties.",
  standards: ["ELC-2"],
  vocabulary: [
    {
      term: "Capacitor in DC",
      definition: "Blocks steady current; charges to $Q = CV$ over time.",
    },
    {
      term: "RC time constant",
      definition:
        "$\\tau = RC$ — time to charge to $\\sim 63\\%$; $5\\tau$ for full charge.",
    },
    {
      term: "Charging curve",
      definition: "$Q(t) = Q_{max}(1 - e^{-t/RC})$ — exponential approach.",
    },
    {
      term: "EM wave",
      definition:
        "Oscillating $\\vec{E}$ and $\\vec{B}$ perpendicular to each other and propagation.",
    },
    {
      term: "EM spectrum",
      definition:
        "Radio $<$ microwave $<$ IR $<$ visible $<$ UV $<$ X-ray $<$ gamma — increasing frequency/energy.",
    },
    {
      term: "Speed of light",
      definition:
        "$c = \\frac{1}{\\sqrt{\\mu_0 \\epsilon_0}} \\approx 3 \\times 10^8$ m/s in vacuum.",
    },
  ],
  concepts: [
    {
      id: "app2-u2-rc-circuits-em",
      title: "RC circuits and EM waves",
      skill: "Analyze capacitor charging and describe EM radiation.",
      lesson: {
        sections: [
          {
            heading: "RC circuits",
            figure: rcChargingGraph({
              caption:
                "Charging curve $V_C = V_0(1 - e^{-t/RC})$: at $t = \\tau$ the capacitor reaches $63\\%$; $5\\tau$ is effectively full.",
            }),
            body: "A capacitor in series with resistor charges exponentially: $Q(t) = CV(1 - e^{-t/RC})$. The **time constant** $\\tau = RC$ sets the pace — after one $\\tau$, charge reaches $\\sim 63\\%$; after $5\\tau$, effectively full. Discharging follows the same exponential decay.",
          },
          {
            heading: "Electromagnetic waves",
            figure: apPEmWave({
              caption:
                "$\\vec{E}$ oscillates in the page plane while $\\vec{B}$ points into/out of the page — both perpendicular to propagation; all EM waves travel at $c \\approx 3 \\times 10^8$ m/s in vacuum.",
            }),
            body: "Changing electric fields induce magnetic fields and vice versa — self-propagating waves needing no medium. $\\vec{E}$, $\\vec{B}$, and propagation are mutually perpendicular. All EM waves travel at $c \\approx 3 \\times 10^8$ m/s in vacuum. The spectrum orders by wavelength/frequency: radio (longest) to gamma (shortest, most energetic).",
          },
        ],
        keyFormulas: [
          { name: "RC charging", statement: "$Q(t) = Q_{max}(1 - e^{-t/RC})$" },
          { name: "Time constant", statement: "$\\tau = RC$" },
          {
            name: "EM wave",
            statement: "$c = f\\lambda$; $E \\perp B \\perp$ propagation",
          },
        ],
        workedExample: {
          problem:
            "$R = 1000$ $\\Omega$, $C = 100$ $\\mu$F. Time constant? Time to $63\\%$ charge?",
          figure: rcCircuitFigure({
            caption:
              "Series RC: $R = 1000\\ \\Omega$, $C = 100\\ \\mu$F — charging current $I = I_0 e^{-t/RC}$.",
          }),
          solution:
            "$\\tau = RC = 1000 \\times 100 \\times 10^{-6} = 0.1$ s. After $\\tau = 0.1$ s, capacitor is $\\sim 63\\%$ charged; $5\\tau = 0.5$ s for full.",
        },
      },
      questions: [
        {
          id: "app2-u2-rc-circuits-em-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The time constant of an RC circuit is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$R + C$",
              },
              {
                id: "b",
                text: "$RC$",
              },
              {
                id: "c",
                text: "$R/C$",
              },
              {
                id: "d",
                text: "$1/RC$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "$\\tau = RC$",
                statement: "Product of resistance and capacitance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tau = RC$ sets the charging timescale — bigger R or C means slower.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$RC$",
            commonErrors: ["Adding instead of multiplying R and C."],
          },
        },
        {
          id: "app2-u2-rc-circuits-em-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "In an EM wave, the electric and magnetic fields are ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "parallel",
              },
              {
                id: "b",
                text: "perpendicular to each other and to propagation",
              },
              {
                id: "c",
                text: "antiparallel",
              },
              {
                id: "d",
                text: "random",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "EM wave",
                statement: "Transverse wave: $E \\perp B \\perp$ direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "EM waves are transverse — all three directions mutually perpendicular.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Perpendicular",
            commonErrors: ["Thinking EM waves are longitudinal like sound."],
          },
        },
        {
          id: "app2-u2-rc-circuits-em-q3",
          figure: rcCircuitFigure({
            caption:
              "Circuit values: $R = 470\\ \\Omega$, $C = 10\\ \\mu$F — find the time constant $\\tau = RC$.",
          }),
          difficulty: "core",
          totalMarks: 2,
          stem: "A $470$ $\\Omega$ resistor and $10$ $\\mu$F capacitor form an RC circuit. Find $\\tau$. Enter seconds.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\tau$",
                answer: 0.0047,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "$\\tau = RC$",
                statement: "$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tau = 470 \\times 10 \\times 10^{-6} = 0.0047$ s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\tau = 0.0047$ s.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.0047$ s",
            commonErrors: ["Using mF or forgetting micro conversion."],
          },
        },
        {
          id: "app2-u2-rc-circuits-em-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Order these by increasing frequency: radio waves, visible light, gamma rays, X-rays, microwaves. Then explain what determines an EM wave's energy.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "EM spectrum",
                statement:
                  "Radio $<$ microwave $<$ visible $<$ X-ray $<$ gamma.",
              },
              {
                kind: "theorem",
                name: "$E = hf$",
                statement: "Photon energy proportional to frequency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Order: radio $<$ microwaves $<$ visible light $<$ X-rays $<$ gamma rays.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Photon energy $E = hf$ — higher frequency means more energetic photons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gamma rays are most energetic (and dangerous); radio least. Wavelength and frequency are inversely related via $c = f\\lambda$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Radio < microwave < visible < X-ray < gamma; $E = hf$",
            commonErrors: [
              "Reversing the spectrum order or thinking wavelength determines energy.",
            ],
          },
        },
        {
          id: "app2-u2-rc-circuits-em-q5",
          figure: acctTable(
            ["Source", "Frequency $f$ / Hz"],
            [
              ["Radio station", "$1.0 \\times 10^8$"],
              ["Microwave oven", "$2.45 \\times 10^9$"],
              ["Red laser pointer", "$4.3 \\times 10^{14}$"],
              ["Medical X-ray", "$3.0 \\times 10^{18}$"],
            ],
            {
              title: "EM sources",
              caption:
                "All travel at $c = 3.0 \\times 10^8$ m/s in vacuum; photon energy $E = hf$ with $h = 6.63 \\times 10^{-34}$ J·s.",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table lists four EM sources with their frequencies. (a) Calculate the wavelength of the microwave oven radiation. (b) Calculate the energy of a single photon from the X-ray source. (c) Rank the four sources by increasing photon energy and explain what physical quantity determines that ranking.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "$c = f\\lambda$",
                statement: "Wavelength $\\lambda = c/f$.",
              },
              {
                kind: "theorem",
                name: "$E = hf$",
                statement: "Photon energy proportional to frequency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $\\lambda = \\frac{c}{f} = \\frac{3.0 \\times 10^8}{2.45 \\times 10^9} = 0.122$ m $\\approx 12$ cm.",
                working:
                  "\\lambda = \\frac{3.0 \\times 10^8}{2.45 \\times 10^9} = 0.122",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) $E = hf = 6.63 \\times 10^{-34} \\times 3.0 \\times 10^{18} = 1.99 \\times 10^{-15}$ J.",
                working:
                  "E = 6.63 \\times 10^{-34} \\times 3.0 \\times 10^{18} = 1.99 \\times 10^{-15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) Photon energy rises with frequency: radio $<$ microwave $<$ red laser $<$ X-ray. Frequency (equivalently photon energy) determines ranking — wavelength alone does not, since $E = hf = hc/\\lambda$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All four share $c$ in vacuum, so $\\lambda$ and $f$ are inversely linked — the X-ray's tiny wavelength corresponds to its huge photon energy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $0.122$ m (b) $1.99 \\times 10^{-15}$ J (c) radio < microwave < laser < X-ray",
            commonErrors: [
              "Confusing $\\lambda = c/f$ with $\\lambda = cf$; ranking by wavelength instead of frequency.",
            ],
          },
        },
      ],
    },
  ],
};
