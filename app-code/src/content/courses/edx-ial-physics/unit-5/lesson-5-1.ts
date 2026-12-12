import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  annihilationFigure,
  compareTables,
  gasContainerFigure,
  heatEngineFigure,
  pvDiagram,
} from "../figures.ts";

export const lesson51: Lesson = {
  id: "edialphys-u5-lesson-5-1",
  code: "5-1",
  title: "Thermodynamics and Radiation",
  goal: "I CAN apply the gas laws and first law of thermodynamics, and explain the photoelectric effect, wave–particle duality and pair production.",
  standards: ["WPH15 Thermodynamics, Radiation, Oscillations and Cosmology"],
  vocabulary: [
    {
      term: "Absolute zero",
      definition:
        "0 K, the temperature at which the kinetic energy of particles is minimum.",
    },
    {
      term: "Isothermal process",
      definition:
        "Change at constant temperature; heat exchanged equals work done.",
    },
    {
      term: "Adiabatic process",
      definition:
        "Change with no heat transfer between system and surroundings.",
    },
    {
      term: "Work function",
      definition:
        "Minimum energy needed to remove an electron from a metal surface.",
    },
    {
      term: "Photon",
      definition: "Quantum of electromagnetic radiation with energy E = hf.",
    },
    {
      term: "Pair production",
      definition:
        "Creation of a particle–antiparticle pair from photon energy.",
    },
  ],
  concepts: [
    {
      id: "edialphys-u5-thermo",
      title: "Thermodynamics and the gas laws",
      skill:
        "Apply pV = nRT, describe thermodynamic processes and use the first law of thermodynamics.",
      lesson: {
        sections: [
          {
            heading: "Ideal gas and gas laws",
            figure: gasContainerFigure({
              caption:
                "Gas particles collide elastically with the walls; $p$ is the force per unit area they exert.",
            }),
            body: "For an ideal gas, pV = nRT where p is pressure, V is volume, n is amount of substance, T is absolute temperature and R = 8.31 J K⁻¹ mol⁻¹. At constant temperature pV is constant (Boyle's law); at constant pressure V/T is constant; at constant volume p/T is constant. Temperature must be in kelvin.",
          },
          {
            heading: "First law of thermodynamics",
            figure: pvDiagram({
              caption:
                "On a p–V diagram the area under the curve is the work done by the gas; $\\Delta U = Q - W$.",
            }),
            body: "ΔU = Q − W, where ΔU is change in internal energy, Q is heat supplied to the system and W is work done by the system. In an isothermal process ΔU = 0 so Q = W. In an adiabatic process Q = 0 so ΔU = −W. On a p–V diagram the area under the curve gives work done.",
          },
          {
            heading: "Heat engines and entropy",
            figure: heatEngineFigure({
              caption:
                "A heat engine takes heat $Q_H$ from a hot reservoir, does work $W$ and rejects heat $Q_C$ to a cold reservoir.",
            }),
            body: "A heat engine converts internal energy into mechanical work but cannot be 100% efficient; some heat is always rejected to a cold reservoir. Entropy is a measure of disorder: processes that spread energy are irreversible.",
          },
        ],
        keyFormulas: [
          { name: "Ideal gas law", statement: "pV = nRT" },
          { name: "First law", statement: "ΔU = Q − W" },
          { name: "Adiabatic relation", statement: "pV^γ = constant" },
        ],
        workedExample: {
          problem:
            "Calculate the pressure of 2.0 mol of ideal gas at 300 K occupying 0.050 m³.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Amount of gas", "$n$", "$2.0\\ \\text{mol}$"],
              ["Temperature", "$T$", "$300\\ \\text{K}$"],
              ["Volume", "$V$", "$0.050\\ \\text{m}^3$"],
              ["Gas constant", "$R$", "$8.31\\ \\text{J K}^{-1}\\text{mol}^{-1}$"],
            ],
            {
              caption: "$p = \\dfrac{nRT}{V}$",
            },
          ),
          solution:
            "p = nRT/V = (2.0 × 8.31 × 300)/0.050 = 99720 Pa ≈ 1.0 × 10⁵ Pa.",
        },
      },
      questions: [
        {
          id: "edialphys-u5-thermo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process occurs with no heat transfer between the system and its surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Isothermal" },
              { id: "b", text: "Isochoric" },
              { id: "c", text: "Isobaric" },
              { id: "d", text: "Adiabatic" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adiabatic",
                statement: "No heat transfer: Q = 0.",
              },
            ],
            steps: [
              { reasoning: "Adiabatic means Q = 0.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** Adiabatic",
            commonErrors: ["Confusing isothermal with adiabatic."],
          },
        },
        {
          id: "edialphys-u5-thermo-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the pressure exerted by 0.50 mol of ideal gas at 288 K in a volume of 0.020 m³.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Amount of gas", "$n$", "$0.50\\ \\text{mol}$"],
              ["Temperature", "$T$", "$288\\ \\text{K}$"],
              ["Volume", "$V$", "$0.020\\ \\text{m}^3$"],
              ["Gas constant", "$R$", "$8.31\\ \\text{J K}^{-1}\\text{mol}^{-1}$"],
            ],
            {
              caption: "$p = \\dfrac{nRT}{V}$",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 59832, tolerance: 50, unit: "Pa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ideal gas law",
                statement: "p = nRT/V.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values: p = (0.50 × 8.31 × 288)/0.020.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Numerator = 0.50 × 8.31 × 288 = 1196.6.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "p = 1196.6/0.020 = 59832 Pa ≈ 5.98 × 10⁴ Pa.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.98 × 10⁴ Pa",
            commonErrors: ["Using Celsius temperature instead of kelvin."],
          },
        },
        {
          id: "edialphys-u5-thermo-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the first law of thermodynamics applies to an isothermal expansion of an ideal gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "First law",
                statement: "ΔU = Q − W.",
              },
            ],
            steps: [
              {
                reasoning: "In an isothermal process temperature is constant.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "For an ideal gas internal energy depends only on temperature, so ΔU = 0.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Substituting ΔU = 0 gives Q = W: heat supplied equals work done.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The gas does work on the surroundings by expanding.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "ΔU = 0, so Q = W",
            commonErrors: [
              "Claiming internal energy changes at constant temperature.",
            ],
          },
        },
        {
          id: "edialphys-u5-thermo-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A fixed mass of ideal gas is compressed quickly and then allowed to expand slowly.",
          parts: [
            {
              label: "a",
              prompt: "State what is meant by an adiabatic process.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain why the quick compression is approximately adiabatic.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Describe how entropy changes during the expansion and justify your answer.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermodynamic processes",
                statement: "Adiabatic: Q = 0; entropy measures disorder.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adiabatic = no heat transfer between system and surroundings.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Q = 0 for the process.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Work and internal energy change instead.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning:
                  "Quick compression leaves too little time for heat exchange.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "Therefore Q ≈ 0 and the process is approximately adiabatic.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning:
                  "Temperature rises because work done increases internal energy.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Expansion spreads the gas and increases disorder.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning: "Entropy therefore increases.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning:
                  "The process is irreversible because heat cannot fully return the system.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning:
                  "Second law: entropy of an isolated system does not decrease.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer:
              "Adiabatic: Q = 0; quick compression ~ adiabatic; entropy increases",
            commonErrors: ["Saying entropy decreases when a gas expands."],
          },
        },
      ],
    },
    {
      id: "edialphys-u5-radiation",
      title: "Quantum radiation and particles",
      skill:
        "Use photon energy, the photoelectric effect, pair production and the de Broglie wavelength.",
      lesson: {
        sections: [
          {
            heading: "Photons and the photoelectric effect",
            figure: acctTable(
              ["Quantity", "Relation"],
              [
                ["Photon energy", "$E = hf = hc/\\lambda$"],
                ["Work function", "$\\phi$ — minimum energy to release an electron"],
                ["Maximum KE", "$KE_{max} = hf - \\phi$"],
                ["Threshold", "$hf = \\phi$ at the threshold frequency"],
              ],
              {
                caption:
                  "One photon ejects at most one electron; intensity changes photon count, not energy.",
              },
            ),
            body: "Light behaves as photons of energy E = hf = hc/λ. In the photoelectric effect a photon ejects an electron only if its energy exceeds the work function φ; the maximum kinetic energy is KE_max = hf − φ. Increasing intensity adds more photons but does not change the maximum KE or the threshold frequency.",
          },
          {
            heading: "Wave–particle duality",
            figure: annihilationFigure({
              caption:
                "Pair production: a photon of at least 1.02 MeV creates an electron–positron pair; they later annihilate into photons.",
            }),
            body: "Electrons and other particles have wavelength λ = h/mv (de Broglie). Pair production creates an electron–positron pair from a photon of at least 1.02 MeV; annihilation produces two photons.",
          },
          {
            heading: "Evidence for the photon model",
            figure: compareTables(
              {
                title: "Wave evidence",
                columns: ["Phenomenon", "Shows"],
                rows: [
                  ["Interference", "Light combines like waves"],
                  ["Diffraction", "Light spreads around edges"],
                ],
              },
              {
                title: "Particle evidence",
                columns: ["Phenomenon", "Shows"],
                rows: [
                  ["Photoelectric effect", "Energy arrives in quanta $hf$"],
                  ["Pair production", "Photon converts to $e^- + e^+$"],
                  ["Compton scattering", "Photon scatters like a particle"],
                ],
              },
              {
                caption:
                  "Light shows both wave and particle behaviour — wave–particle duality.",
              },
            ),
            body: "The photoelectric effect, Compton scattering and pair production support the particle nature of light, while interference and diffraction support its wave nature.",
          },
        ],
        keyFormulas: [
          { name: "Photon energy", statement: "E = hf = hc/λ" },
          { name: "Photoelectric equation", statement: "KE_max = hf − φ" },
          { name: "de Broglie wavelength", statement: "λ = h/mv" },
        ],
        workedExample: {
          problem: "Calculate the energy of a photon of wavelength 500 nm.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Wavelength", "$\\lambda$", "$500\\ \\text{nm} = 5.00 \\times 10^{-7}\\ \\text{m}$"],
              ["Planck constant", "$h$", "$6.63 \\times 10^{-34}\\ \\text{J s}$"],
              ["Speed of light", "$c$", "$3.00 \\times 10^{8}\\ \\text{m/s}$"],
            ],
            {
              caption: "$E = \\dfrac{hc}{\\lambda}$",
            },
          ),
          solution:
            "E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(500 × 10⁻⁹) = 3.98 × 10⁻¹⁹ J.",
        },
      },
      questions: [
        {
          id: "edialphys-u5-radiation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the photoelectric effect, the threshold frequency depends on which quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Area of the surface" },
              { id: "b", text: "Intensity of the light" },
              { id: "c", text: "Number of photons" },
              { id: "d", text: "Work function of the metal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Threshold frequency",
                statement: "hf = φ at threshold.",
              },
            ],
            steps: [
              {
                reasoning: "Threshold frequency is set by the work function.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Work function",
            commonErrors: ["Thinking intensity sets the threshold."],
          },
        },
        {
          id: "edialphys-u5-radiation-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy of a photon of wavelength 400 nm.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Wavelength", "$\\lambda$", "$400\\ \\text{nm} = 4.00 \\times 10^{-7}\\ \\text{m}$"],
              ["Planck constant", "$h$", "$6.63 \\times 10^{-34}\\ \\text{J s}$"],
              ["Speed of light", "$c$", "$3.00 \\times 10^{8}\\ \\text{m/s}$"],
            ],
            {
              caption: "$E = \\dfrac{hc}{\\lambda}$",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 4.97e-19,
                tolerance: 1e-20,
                unit: "J",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Photon energy",
                statement: "E = hc/λ.",
              },
            ],
            steps: [
              {
                reasoning: "Convert wavelength: λ = 400 nm = 4.00 × 10⁻⁷ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(4.00 × 10⁻⁷).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "E = 4.97 × 10⁻¹⁹ J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.97 × 10⁻¹⁹ J",
            commonErrors: ["Forgetting to convert nm to m."],
          },
        },
        {
          id: "edialphys-u5-radiation-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why increasing the intensity of light below the threshold frequency does not cause photoelectrons to be emitted.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Photoelectric effect",
                statement: "Emission requires hf ≥ φ.",
              },
            ],
            steps: [
              {
                reasoning: "Each photon has energy E = hf set by frequency.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Below threshold frequency, hf < φ for every photon.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Intensity only increases the number of photons per second.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "No single photon has enough energy to overcome the work function.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Photon energy depends on frequency, not intensity",
            commonErrors: ["Claiming more photons each gain energy."],
          },
        },
        {
          id: "edialphys-u5-radiation-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A gamma-ray photon interacts with matter near a heavy nucleus.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Photon energy", "$E$", "$1.5\\ \\text{MeV}$"],
              ["Electron rest energy", "$m_ec^2$", "$0.511\\ \\text{MeV}$"],
              ["Planck constant", "$h$", "$6.63 \\times 10^{-34}\\ \\text{J s}$"],
              ["Speed of light", "$c$", "$3.00 \\times 10^{8}\\ \\text{m/s}$"],
            ],
            {
              caption: "Pair production needs $E \\geq 2m_ec^2 \\approx 1.02\\ \\text{MeV}$.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt:
                "State the minimum photon energy required for electron–positron pair production.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Calculate the wavelength of a photon with energy 1.5 MeV.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how the de Broglie hypothesis applies to electrons and give one piece of evidence.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Quantum radiation",
                statement: "Pair production needs ≥ 1.02 MeV; λ = h/mv.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pair production creates an electron and a positron.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning:
                  "Rest energies total about 2 × 0.511 MeV = 1.02 MeV.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Minimum photon energy ≈ 1.02 MeV.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning:
                  "E = 1.5 MeV = 1.5 × 10⁶ × 1.60 × 10⁻¹⁹ J = 2.40 × 10⁻¹³ J.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "λ = hc/E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(2.40 × 10⁻¹³).",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "λ = 8.29 × 10⁻¹³ m.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "de Broglie: particles have wavelength λ = h/mv.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning:
                  "Faster or lighter particles have shorter wavelength.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning:
                  "Evidence: electron diffraction from crystals shows wave behaviour.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Links wave–particle duality to quantum theory.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer:
              "1.02 MeV; λ ≈ 8.3 × 10⁻¹³ m; λ = h/mv with diffraction evidence",
            commonErrors: ["Using 0.511 MeV as the pair-production threshold."],
          },
        },
        {
          id: "edialphys-u5-radiation-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows data for a metal surface in the photoelectric effect. (a) Calculate the maximum kinetic energy of the emitted electrons when light of wavelength $250\\ \\text{nm}$ is incident on the metal. (b) Calculate the threshold frequency of the metal.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Work function", "$\\phi$", "$2.30\\ \\text{eV}$"],
              ["Incident wavelength", "$\\lambda$", "$250\\ \\text{nm}$"],
              ["Planck constant", "$h$", "$6.63 \\times 10^{-34}\\ \\text{J s}$"],
              ["Speed of light", "$c$", "$3.00 \\times 10^{8}\\ \\text{m/s}$"],
              ["Electron charge", "$e$", "$1.60 \\times 10^{-19}\\ \\text{C}$"],
            ],
            {
              caption:
                "$KE_{max} = hf - \\phi$ and threshold frequency $f_0 = \\phi/h$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Maximum KE", answer: 2.67, tolerance: 0.05, unit: "eV" },
              { label: "(b) Threshold frequency", answer: 5.55e14, tolerance: 0.05e14, unit: "Hz" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Photoelectric equation",
                statement: "$KE_{max} = hf - \\phi$; $f_0 = \\phi/h$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Photon energy: $E = hc/\\lambda = 6.63\\times10^{-34} \\times 3.00\\times10^{8} / 2.50\\times10^{-7} = 7.96\\times10^{-19}$ J $= 4.97$ eV.",
                working:
                  "E = \\frac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{2.50 \\times 10^{-7}} = 7.96 \\times 10^{-19}\\ \\text{J} = 4.97\\ \\text{eV}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Maximum kinetic energy = photon energy − work function.",
                working: "KE_{max} = 4.97 - 2.30 = 2.67\\ \\text{eV}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "At threshold $hf_0 = \\phi$, so $f_0 = \\phi/h$ with $\\phi = 2.30 \\times 1.60 \\times 10^{-19}$ J.",
                working:
                  "f_0 = \\frac{2.30 \\times 1.60 \\times 10^{-19}}{6.63 \\times 10^{-34}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Threshold frequency.",
                working: "f_0 = 5.55 \\times 10^{14}\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.67 eV (b) 5.55 × 10¹⁴ Hz",
            commonErrors: [
              "Adding the work function instead of subtracting it.",
            ],
          },
        },
      ],
    },
  ],
};
