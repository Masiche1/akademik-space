import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  blackbodySpectrumFigure,
  compareTables,
  galaxyFigure,
  hrDiagram,
  processFigure,
  starFigure,
} from "../figures.ts";

export const lesson53: Lesson = {
  id: "edialphys-u5-lesson-5-3",
  code: "5-3",
  title: "Astrophysics and Cosmology",
  goal: "I CAN use redshift and Hubble's law to describe the expanding Universe, and describe stellar properties and evolution.",
  standards: [
    "WPH15 Thermodynamics, Radiation, Oscillations and Cosmology",
    "Astrophysics and cosmology",
  ],
  vocabulary: [
    {
      term: "Redshift",
      definition: "Increase in wavelength of light from a receding source.",
    },
    {
      term: "Hubble's law",
      definition:
        "Recession velocity of a galaxy is proportional to its distance: v = H₀d.",
    },
    {
      term: "Cosmic microwave background",
      definition:
        "Remnant thermal radiation from the early Universe, arriving from all directions.",
    },
    {
      term: "Luminosity",
      definition: "Total power radiated by a star, measured in watts.",
    },
    {
      term: "Apparent brightness",
      definition:
        "Power received per unit area at the observer, measured in W/m².",
    },
  ],
  concepts: [
    {
      id: "edialphys-u5-cosmology",
      title: "Cosmology",
      skill:
        "Use redshift and Hubble's law to describe the expanding Universe and the cosmic microwave background.",
      lesson: {
        sections: [
          {
            heading: "The expanding Universe",
            figure: galaxyFigure({
              caption:
                "Spectral lines from distant galaxies are redshifted: $z = \\Delta\\lambda/\\lambda \\approx v/c$ and $v = H_0 d$.",
            }),
            body: "Spectral lines from distant galaxies are shifted to longer wavelengths (redshift). z = Δλ/λ ≈ v/c for speeds small compared with light. Hubble's law v = H₀d shows recession velocity proportional to distance, evidence that space itself is expanding — more distant galaxies recede faster.",
          },
          {
            heading: "The cosmic microwave background",
            figure: blackbodySpectrumFigure({
              caption:
                "The CMB is near-perfect black-body radiation peaked in the microwave (~2.7 K), redshifted from the hot early Universe.",
            }),
            body: "The cosmic microwave background radiation (CMBR) is microwave radiation arriving uniformly from all directions. It is redshifted thermal radiation emitted about 380 000 years after the Big Bang, when atoms first formed and the Universe became transparent. Its near-perfect uniformity, with tiny fluctuations, strongly supports the Big Bang model and seeded galaxy formation.",
          },
          {
            heading: "Evidence for the Big Bang",
            figure: compareTables(
              {
                title: "Expansion of the Universe",
                columns: ["Evidence", "What it shows"],
                rows: [
                  ["Redshift of galaxies", "Space is expanding"],
                  ["Hubble's law v = H₀d", "Recession velocity ∝ distance"],
                ],
              },
              {
                title: "Remnants and abundances",
                columns: ["Evidence", "What it shows"],
                rows: [
                  ["Cosmic microwave background", "Hot early Universe cooled and redshifted"],
                  ["Light element abundances", "Nucleosynthesis in the first minutes"],
                ],
              },
              {
                caption:
                  "Three independent lines of evidence support the Big Bang model.",
              },
            ),
            body: "Three main lines of evidence: the expansion of the Universe (redshift and Hubble's law), the CMBR, and the observed abundance of light elements such as hydrogen and helium formed in the early Universe.",
          },
        ],
        keyFormulas: [
          { name: "Redshift", statement: "z = Δλ/λ" },
          { name: "Hubble's law", statement: "v = H₀d" },
          { name: "Recession speed (low z)", statement: "v ≈ zc" },
        ],
        workedExample: {
          problem:
            "A spectral line normally at 656 nm is observed at 658 nm. Calculate the redshift.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Rest wavelength", "$\\lambda$", "$656\\ \\text{nm}$"],
              ["Observed wavelength", "$\\lambda + \\Delta\\lambda$", "$658\\ \\text{nm}$"],
            ],
            {
              caption: "$z = \\dfrac{\\Delta\\lambda}{\\lambda}$",
            },
          ),
          solution: "Δλ = 2 nm, so z = Δλ/λ = 2/656 ≈ 0.00305.",
        },
      },
      questions: [
        {
          id: "edialphys-u5-cosmology-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Light from a distant galaxy is observed at longer wavelengths than in the laboratory. This is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Scattering" },
              { id: "b", text: "Redshift" },
              { id: "c", text: "Doppler broadening" },
              { id: "d", text: "Blueshift" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Redshift",
                statement:
                  "Increase in wavelength of light from a receding source.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Longer wavelength = redshift, indicating the source is receding.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Redshift",
            commonErrors: ["Confusing redshift with blueshift."],
          },
        },
        {
          id: "edialphys-u5-cosmology-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A galaxy recedes at 2100 km/s. Taking H₀ = 70 km s⁻¹ Mpc⁻¹, calculate its distance using Hubble's law.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Recession velocity", "$v$", "$2100\\ \\text{km/s}$"],
              ["Hubble constant", "$H_0$", "$70\\ \\text{km s}^{-1}\\text{Mpc}^{-1}$"],
            ],
            {
              caption: "$v = H_0 d \\Rightarrow d = \\dfrac{v}{H_0}$",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 30, tolerance: 0.1, unit: "Mpc" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Hubble's law", statement: "v = H₀d." },
            ],
            steps: [
              { reasoning: "Rearrange: d = v/H₀.", marks: 1, markCode: "M" },
              { reasoning: "d = 2100/70.", marks: 1, markCode: "M" },
              { reasoning: "d = 30 Mpc.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30 Mpc",
            commonErrors: ["Multiplying v by H₀ instead of dividing."],
          },
        },
        {
          id: "edialphys-u5-cosmology-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how Hubble's law provides evidence that the Universe is expanding.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hubble's law",
                statement:
                  "v = H₀d — recession velocity proportional to distance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hubble's law: more distant galaxies have greater recession velocities.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Redshift of spectral lines shows galaxies are moving away from us.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If all galaxies recede from every observer, space itself must be expanding.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "This matches a Universe that was smaller and denser in the past — the Big Bang model.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "v = H₀d implies space expands; distant galaxies recede faster",
            commonErrors: [
              "Claiming galaxies move through static space away from a centre.",
            ],
          },
        },
        {
          id: "edialphys-u5-cosmology-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A spectral line normally at 656 nm is observed at 658 nm from a distant galaxy.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Rest wavelength", "$\\lambda$", "$656\\ \\text{nm}$"],
              ["Observed wavelength", "$\\lambda + \\Delta\\lambda$", "$658\\ \\text{nm}$"],
            ],
            {
              caption: "$z = \\dfrac{\\Delta\\lambda}{\\lambda}$",
            },
          ),
          parts: [
            { label: "a", prompt: "Calculate the redshift z.", marks: 3 },
            {
              label: "b",
              prompt:
                "State Hubble's law and explain what it implies about the Universe.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Describe the cosmic microwave background radiation and its significance.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cosmology",
                statement: "z = Δλ/λ; v = H₀d; CMBR is Big Bang remnant.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Δλ = 658 − 656 = 2 nm.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "z = Δλ/λ = 2/656 = 0.00305.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "z ≈ 3.0 × 10⁻³.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Hubble's law: recession velocity v = H₀d.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "More distant galaxies recede faster.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Implied: space itself is expanding.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "CMBR is microwave radiation arriving from all directions.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "It is redshifted thermal radiation from ~380 000 years after the Big Bang.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Its near-uniformity supports the Big Bang model.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Small fluctuations seeded galaxy formation.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "z ≈ 0.00305; v = H₀d implies expansion; CMBR is Big Bang remnant",
            commonErrors: ["Using λ_new instead of λ_original in z = Δλ/λ."],
          },
        },
      ],
    },
    {
      id: "edialphys-u5-astrophysics",
      title: "Stars and stellar evolution",
      skill:
        "Use luminosity and apparent brightness, describe the Hertzsprung–Russell diagram and stellar evolution.",
      lesson: {
        sections: [
          {
            heading: "Luminosity and apparent brightness",
            figure: starFigure({
              caption:
                "Luminosity $L$ is the total power radiated; apparent brightness $b = L/(4\\pi d^2)$ falls with the inverse square of distance.",
            }),
            body: "A star's luminosity L is its total power output in watts. The apparent brightness b at Earth follows the inverse-square law: b = L/(4πd²), where d is the distance. A star twice as far away appears one quarter as bright; ten times further, one hundredth as bright.",
          },
          {
            heading: "The Hertzsprung–Russell diagram",
            figure: hrDiagram({
              caption:
                "H–R diagram: luminosity against surface temperature — position reveals temperature, size and evolutionary stage.",
            }),
            body: "The H–R diagram plots luminosity (or absolute magnitude) against surface temperature. Most stars lie on the main sequence, where temperature increases with luminosity — these are hydrogen-burning stars like the Sun. Red giants are cool but very luminous; white dwarfs are hot but faint. A star's position reveals its evolutionary stage.",
          },
          {
            heading: "Stellar evolution",
            figure: processFigure(
              [
                {
                  title: "Nebula",
                  subtitle: "Gas and dust collapse under gravity",
                  icon: "droplets",
                },
                {
                  title: "Main sequence",
                  subtitle: "Core hydrogen fusion — longest phase",
                  icon: "zap",
                },
                {
                  title: "Red giant",
                  subtitle: "Hydrogen exhausted; star swells and cools",
                  icon: "thermometer",
                },
                {
                  title: "Remnant",
                  subtitle: "White dwarf, neutron star or black hole",
                  icon: "atom",
                },
              ],
              {
                caption:
                  "Low-mass stars shed their envelopes to leave white dwarfs; massive stars end in supernovae.",
              },
            ),
            body: "Stars are born in nebulae and spend most of their lives on the main sequence. When core hydrogen is exhausted, a star like the Sun swells into a red giant, then sheds its outer layers to leave a white dwarf. Massive stars (> about 8 solar masses) end in a supernova, leaving a neutron star or, for the most massive, a black hole.",
          },
        ],
        keyFormulas: [
          { name: "Apparent brightness", statement: "b = L/(4πd²)" },
        ],
        workedExample: {
          problem:
            "A star has luminosity 4.0 × 10²⁶ W and is 10 pc away (1 pc = 3.09 × 10¹⁶ m). Calculate its apparent brightness at Earth.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Luminosity", "$L$", "$4.0 \\times 10^{26}\\ \\text{W}$"],
              ["Distance", "$d$", "$10\\ \\text{pc} = 3.09 \\times 10^{17}\\ \\text{m}$"],
            ],
            {
              caption: "$b = \\dfrac{L}{4\\pi d^2}$",
            },
          ),
          solution:
            "d = 3.09 × 10¹⁷ m; b = 4.0 × 10²⁶/(4π × (3.09 × 10¹⁷)²) = 4.0 × 10²⁶/1.2 × 10³⁶ ≈ 3.3 × 10⁻¹⁰ W/m².",
        },
      },
      questions: [
        {
          id: "edialphys-u5-astrophysics-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A star's apparent brightness depends on its luminosity and on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The Moon's phase" },
              { id: "b", text: "Its colour only" },
              { id: "c", text: "Its distance (inverse square law)" },
              { id: "d", text: "The Earth's rotation" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Brightness",
                statement: "b = L/(4πd²).",
              },
            ],
            steps: [
              {
                reasoning: "Brightness falls with the square of distance.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Distance via inverse-square law",
            commonErrors: ["Thinking brightness falls linearly with distance."],
          },
        },
        {
          id: "edialphys-u5-astrophysics-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A star has apparent brightness 2.0 × 10⁻⁸ W/m² at Earth. Calculate its apparent brightness at half its current distance from Earth.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Apparent brightness", "$b$", "$2.0 \\times 10^{-8}\\ \\text{W/m}^2$"],
              ["New distance", "$d'$", "$d/2$"],
            ],
            {
              caption: "$b = \\dfrac{L}{4\\pi d^2}$ — brightness $\\propto 1/d^2$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Brightness",
                answer: 8.0e-8,
                tolerance: 1e-9,
                unit: "W/m²",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "b ∝ 1/d².",
              },
            ],
            steps: [
              {
                reasoning: "Halving d multiplies brightness by 2² = 4.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "b_new = 4 × 2.0 × 10⁻⁸.", marks: 1, markCode: "M" },
              { reasoning: "b = 8.0 × 10⁻⁸ W/m².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8.0 × 10⁻⁸ W/m²",
            commonErrors: [
              "Doubling the brightness instead of quadrupling it.",
            ],
          },
        },
        {
          id: "edialphys-u5-astrophysics-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the main regions of the Hertzsprung–Russell diagram and what each reveals about a star.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "H–R diagram",
                statement: "Luminosity vs surface temperature.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Axes: luminosity (vertical) against temperature (horizontal, decreasing to the right).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Main sequence: hydrogen-burning stars like the Sun; hotter means more luminous.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Red giants: cool surface but very high luminosity — large radius.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "White dwarfs: hot but faint — small, dense remnants.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Main sequence, red giants and white dwarfs reveal evolutionary stage",
            commonErrors: ["Plotting temperature increasing to the right."],
          },
        },
        {
          id: "edialphys-u5-astrophysics-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A star has luminosity L = 3.8 × 10²⁶ W and is 1.5 × 10¹¹ m from Earth.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Luminosity", "$L$", "$3.8 \\times 10^{26}\\ \\text{W}$"],
              ["Distance from Earth", "$d$", "$1.5 \\times 10^{11}\\ \\text{m}$"],
            ],
            {
              caption: "$b = \\dfrac{L}{4\\pi d^2}$",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Calculate the apparent brightness of the star at Earth.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "The star lies on the main sequence of the H–R diagram. State what this tells you about it.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Describe the likely end states of low-mass and high-mass stars.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Brightness and evolution",
                statement:
                  "b = L/(4πd²); main sequence = hydrogen burning; fate depends on mass.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "b = L/(4πd²) = 3.8 × 10²⁶/(4π × (1.5 × 10¹¹)²).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "d² = 2.25 × 10²²; 4πd² ≈ 2.83 × 10²³.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "b ≈ 1.34 × 10³ W/m².",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Main-sequence stars are fusing hydrogen into helium in their cores.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The star is in the stable, longest-lived phase of its life.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Its position on the sequence relates temperature to luminosity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Low-mass stars (like the Sun) become red giants then white dwarfs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Outer layers are shed as a planetary nebula.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "High-mass stars end in a supernova, leaving a neutron star.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "The most massive collapse to black holes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "b ≈ 1.3 × 10³ W/m²; main sequence = hydrogen burning; low mass → white dwarf, high mass → supernova remnant",
            commonErrors: [
              "Forgetting to square the distance in b = L/(4πd²).",
            ],
          },
        },
        {
          id: "edialphys-u5-astrophysics-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows data for a star observed from Earth. (a) Calculate the apparent brightness of the star at Earth. (b) Calculate the apparent brightness if the same star were observed from twice its current distance.",
          figure: acctTable(
            ["Quantity", "Symbol", "Value"],
            [
              ["Luminosity", "$L$", "$2.0 \\times 10^{27}\\ \\text{W}$"],
              ["Distance", "$d$", "$4.0 \\times 10^{17}\\ \\text{m}$"],
            ],
            {
              caption: "$b = \\dfrac{L}{4\\pi d^2}$; doubling $d$ divides $b$ by 4.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Brightness at Earth", answer: 9.9e-10, tolerance: 0.1e-10, unit: "W/m²" },
              { label: "(b) Brightness at 2d", answer: 2.5e-10, tolerance: 0.05e-10, unit: "W/m²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Apparent brightness",
                statement: "$b = L/(4\\pi d^2)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into $b = L/(4\\pi d^2)$.",
                working:
                  "b = \\frac{2.0 \\times 10^{27}}{4\\pi \\times (4.0 \\times 10^{17})^2} = \\frac{2.0 \\times 10^{27}}{2.01 \\times 10^{36}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Apparent brightness at Earth.",
                working: "b \\approx 9.9 \\times 10^{-10}\\ \\text{W/m}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Doubling the distance divides the brightness by $2^2 = 4$ (inverse-square law).",
                working: "b' = \\frac{9.9 \\times 10^{-10}}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Apparent brightness at twice the distance.",
                working: "b' \\approx 2.5 \\times 10^{-10}\\ \\text{W/m}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9.9 × 10⁻¹⁰ W/m² (b) 2.5 × 10⁻¹⁰ W/m²",
            commonErrors: [
              "Halving the brightness instead of dividing by 4.",
            ],
          },
        },
      ],
    },
  ],
};
