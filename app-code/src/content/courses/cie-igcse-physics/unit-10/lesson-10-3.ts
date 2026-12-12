import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  galaxyFigure,
  graphFigure,
  hrDiagram,
  labeledFigure,
  processFigure,
} from "../figures.ts";

/** Redshift spectrum schematic — emitted vs observed absorption lines. */
const redshiftFig = labeledFigure({
  width: 520,
  height: 170,
  shapes: [
    {
      t: "line",
      x1: 40,
      y1: 50,
      x2: 480,
      y2: 50,
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 40,
      y1: 120,
      x2: 480,
      y2: 120,
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 120,
      y1: 38,
      x2: 120,
      y2: 62,
      stroke: "#2563eb",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 300,
      y1: 38,
      x2: 300,
      y2: 62,
      stroke: "#2563eb",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 170,
      y1: 108,
      x2: 170,
      y2: 132,
      stroke: "#dc2626",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 360,
      y1: 108,
      x2: 360,
      y2: 132,
      stroke: "#dc2626",
      strokeWidth: 4,
    },
    { t: "path", d: "M 480 50 L 466 45 L 466 55 Z", fill: "#2563eb" },
    { t: "path", d: "M 480 120 L 466 115 L 466 125 Z", fill: "#dc2626" },
  ],
  labels: [
    {
      text: "emitted spectrum — lines at short wavelength",
      at: [40, 25],
      target: [210, 50],
    },
    {
      text: "observed spectrum — lines shifted to longer wavelength (red)",
      at: [40, 152],
      target: [265, 120],
    },
    { text: "light from a receding galaxy", at: [500, 85], target: [478, 60] },
  ],
  caption:
    "Redshift: spectral lines move to longer (redder) wavelengths as the source moves away.",
});

/** Fate of low-mass vs high-mass stars — comparison table figure. */
const stellarFateFig = acctTable(
  ["Stage", "Low-mass star (like the Sun)", "High-mass star"],
  [
    [
      "Main sequence",
      "Stable H → He fusion for billions of years",
      "H → He fusion; burns fuel fast",
    ],
    [
      "After hydrogen runs low",
      "Expands into a red giant",
      "Expands into a red supergiant",
    ],
    ["Final stages", "Sheds outer layers → white dwarf", "Supernova explosion"],
    ["Remnant", "White dwarf (cools slowly)", "Neutron star or black hole"],
  ],
  { caption: "A star's fate depends on its mass." },
);

export const lessonp103: Lesson = {
  id: "ciep-u10-lesson-10-3",
  code: "10-3",
  title: "Stars and Galaxies",
  goal: "I CAN describe stars, stellar evolution and galaxies.",
  standards: ["0655 10.3"],
  vocabulary: [
    {
      term: "Star",
      definition: "Huge ball of hot gas producing energy by fusion.",
    },
    {
      term: "Galaxy",
      definition: "Huge group of stars, gas and dust (e.g., Milky Way).",
    },
    { term: "Nebula", definition: "Cloud of gas/dust where stars form." },
    {
      term: "Main sequence",
      definition: "Stable star phase burning hydrogen.",
    },
    {
      term: "Red giant",
      definition: "Expanded cool star after hydrogen depleted.",
    },
    {
      term: "White dwarf",
      definition: "Small dense hot remnant of low-mass star.",
    },
    { term: "Supernova", definition: "Explosive death of massive star." },
    {
      term: "Black hole",
      definition: "Collapsed massive star — gravity prevents escape.",
    },
  ],
  concepts: [
    {
      id: "ciep-u10-stars",
      title: "Stars and stellar evolution",
      skill: "Describe star formation, life cycle and stellar types.",
      lesson: {
        sections: [
          {
            heading: "Star formation",
            figure: processFigure(
              [
                { title: "Nebula", subtitle: "cloud of gas and dust" },
                {
                  title: "Collapse",
                  subtitle: "gravity pulls matter inward; protostar heats up",
                },
                {
                  title: "Fusion begins",
                  subtitle: "core hot enough for H → He",
                },
                {
                  title: "Main sequence",
                  subtitle: "stable star — our Sun is here",
                },
              ],
              {
                layout: "row",
                caption: "Stars form when a nebula collapses under gravity.",
              },
            ),
            body: "Nebula (gas/dust cloud) collapses under gravity → protostar → fusion begins → main sequence star.\n\nOur Sun: main sequence, ~4.6 billion years old.",
          },
          {
            heading: "Life cycle",
            figure: stellarFateFig,
            body: "- **Low mass** (like Sun): main sequence → red giant → white dwarf\n- **High mass**: main sequence → red supergiant → supernova → neutron star/black hole",
          },
          {
            heading: "Stellar properties",
            figure: hrDiagram({
              caption:
                "Position on the H–R diagram shows surface temperature and luminosity; colour tracks temperature.",
            }),
            body: "- Temperature: colour (red=cool, blue=hot)\n- Brightness: apparent vs absolute magnitude\n- Distance: light years, parallax",
          },
        ],
        keyFormulas: [
          {
            name: "Light year",
            statement: "$1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$",
          },
        ],
        workedExample: {
          problem: "What is the fate of a star like our Sun?",
          figure: processFigure(
            [
              {
                title: "Main sequence",
                subtitle: "H → He fusion, stable for ~10 billion years",
              },
              {
                title: "Red giant",
                subtitle: "hydrogen depleted; outer layers expand and cool",
              },
              {
                title: "White dwarf",
                subtitle: "outer layers shed; hot dense core remains",
              },
            ],
            {
              layout: "row",
              caption:
                "Sun-like (low-mass) stars end as white dwarfs — no supernova.",
            },
          ),
          solution:
            "Low mass → red giant → sheds outer layers → white dwarf remnant.",
        },
      },
      questions: [
        {
          id: "ciep-u10-stars-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What powers a star?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chemical" },
              { id: "b", text: "Fusion" },
              { id: "c", text: "Gravity alone" },
              { id: "d", text: "Fission" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stars",
                statement: "Fusion powers stars.",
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
            finalAnswer: "**(b)** Fusion",
            commonErrors: ["Not fission."],
          },
        },
        {
          id: "ciep-u10-stars-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a nebula?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nebula",
                statement: "Gas/dust cloud → stars.",
              },
            ],
            steps: [
              { reasoning: "Cloud of gas/dust.", marks: 1, markCode: "M" },
              { reasoning: "Star formation site.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A cloud of gas and dust where stars form through gravitational collapse.",
            commonErrors: ["Not linking to star formation."],
          },
        },
        {
          id: "ciep-u10-stars-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the fate of low-mass and high-mass stars.",
          figure: stellarFateFig,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evolution",
                statement: "Low→white dwarf; high→supernova.",
              },
            ],
            steps: [
              {
                reasoning: "Low: red giant→white dwarf.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "High: red supergiant→supernova.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Remnants differ.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Low-mass stars end as white dwarfs; high-mass stars explode as supernovae leaving neutron stars or black holes.",
            commonErrors: ["Swapping fates."],
          },
        },
        {
          id: "ciep-u10-stars-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe star formation and evolution.",
          parts: [
            { label: "a", prompt: "How stars form.", marks: 3 },
            { label: "b", prompt: "Main sequence.", marks: 3 },
            { label: "c", prompt: "End stages.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stars",
                statement: "Nebula→protostar→main sequence→remnant.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Nebula collapses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gravity→heat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fusion begins.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "H→He fusion.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Stable phase.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Red giant/supergiant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "White dwarf/neutron/black hole.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) nebula collapse (b) H fusion stable (c) giant→remnant",
            commonErrors: ["In (a) not mentioning gravity."],
          },
        },
        {
          id: "ciep-u10-stars-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A star on the main sequence is powered by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fusion of hydrogen into helium" },
              { id: "b", text: "Chemical burning" },
              { id: "c", text: "Gravitational collapse" },
              { id: "d", text: "Nuclear fission" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Main sequence",
                statement: "Stable phase burning hydrogen by fusion.",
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
            finalAnswer: "**(a)** Fusion of hydrogen into helium",
            commonErrors: ["Fission is for nuclear reactors, not stars."],
          },
        },
        {
          id: "ciep-u10-stars-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the distance travelled by light in 3 years. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 28500000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement:
                  "$d = \\text{years} \\times 9.5 \\times 10^{15}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "3 × 9.5×10¹⁵.",
                working: "3 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.85×10¹⁶ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2.85 \\times 10^{16}$ m (3 light years)",
            commonErrors: ["Wrong power of ten."],
          },
        },
        {
          id: "ciep-u10-stars-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a protostar?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Protostar",
                statement: "Collapsing gas cloud before fusion begins.",
              },
            ],
            steps: [
              {
                reasoning: "Mass of gas/dust collapsing under gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heating up, fusion not yet started.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A protostar is a collapsing cloud of gas and dust that is heating up but has not yet started nuclear fusion.",
            commonErrors: ["Calling it a star already — fusion hasn't begun."],
          },
        },
        {
          id: "ciep-u10-stars-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A star of similar mass to the Sun will eventually end its life as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A supernova only" },
              { id: "b", text: "A black hole" },
              { id: "c", text: "A white dwarf" },
              { id: "d", text: "A neutron star" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "White dwarf",
                statement: "Remnant of low-mass star.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{white dwarf}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A white dwarf",
            commonErrors: [
              "Black holes/neutron stars come from massive stars.",
            ],
          },
        },
        {
          id: "ciep-u10-stars-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Proxima Centauri is 4.2 light years away. Calculate this distance in metres. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 39900000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d = 4.2 \\times 9.5 \\times 10^{15}$",
              },
            ],
            steps: [
              {
                reasoning: "4.2 × 9.5×10¹⁵.",
                working: "4.2 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3.99×10¹⁶ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3.99 \\times 10^{16}$ m",
            commonErrors: ["Exponent error."],
          },
        },
        {
          id: "ciep-u10-stars-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the complete life cycle of a star similar in mass to the Sun.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "Nebula → main sequence → red giant → white dwarf.",
              },
            ],
            steps: [
              {
                reasoning: "Forms from collapsing nebula.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Main sequence: hydrogen fusion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hydrogen depleted → red giant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sheds outer layers → white dwarf.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A Sun-like star forms from a nebula, spends most of its life on the main sequence fusing hydrogen, expands into a red giant when hydrogen runs out, then sheds its outer layers leaving a white dwarf remnant.",
            commonErrors: [
              "Including a supernova — only massive stars do that.",
            ],
          },
        },
        {
          id: "ciep-u10-stars-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "After a supernova, a massive star's core may become...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A nebula only" },
              { id: "b", text: "A neutron star or black hole" },
              { id: "c", text: "A white dwarf" },
              { id: "d", text: "A planet" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stellar remnants",
                statement: "Neutron star or black hole.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{neutron star/black hole}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A neutron star or black hole",
            commonErrors: ["White dwarfs come from low-mass stars."],
          },
        },
        {
          id: "ciep-u10-stars-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A red star has a surface temperature of 3000 K. A blue star is 3 times hotter. Calculate the blue star's temperature.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 9000, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stellar colour",
                statement: "Blue stars are hotter than red stars.",
              },
            ],
            steps: [
              {
                reasoning: "3 × 3000.",
                working: "3 \\times 3000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 9000 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "9000 K",
            commonErrors: ["Adding instead of multiplying."],
          },
        },
        {
          id: "ciep-u10-stars-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "The apparent brightness of a star depends on...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The season" },
              { id: "b", text: "Only its colour" },
              { id: "c", text: "Only its mass" },
              { id: "d", text: "Its luminosity and distance from Earth" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Brightness",
                statement: "Depends on luminosity and distance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{luminosity + distance}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Its luminosity and distance from Earth",
            commonErrors: ["Confusing apparent with absolute brightness."],
          },
        },
        {
          id: "ciep-u10-stars-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light travels at $3.0 \\times 10^{8}\\ \\text{m/s}$. Calculate the distance light travels in one year (365 days).",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Distance",
                answer: 9460000000000000,
                tolerance: 100000000000000,
                unit: "m",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d = vt$ with $t = 365 \\times 24 \\times 3600$ s.",
              },
            ],
            steps: [
              {
                reasoning: "Time = 365 × 24 × 3600 = 3.15×10⁷ s.",
                working:
                  "t = 365 \\times 24 \\times 3600 = 3.15 \\times 10^7\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$d = 3.0 \\times 10^8 \\times 3.15 \\times 10^7$.",
                working: "d = 3.0 \\times 10^8 \\times 3.15 \\times 10^7",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 9.46×10¹⁵ m (≈ 1 ly).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$9.46 \\times 10^{15}$ m (≈ 1 light year)",
            commonErrors: ["Using 360 days or forgetting seconds conversion."],
          },
        },
        {
          id: "ciep-u10-stars-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Nuclear fusion in stars converts...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon into iron only" },
              { id: "b", text: "Hydrogen into helium" },
              { id: "c", text: "Helium into hydrogen" },
              { id: "d", text: "Oxygen into nitrogen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fusion",
                statement: "H → He releases energy.",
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
            finalAnswer: "**(b)** Hydrogen into helium",
            commonErrors: ["Direction of conversion reversed."],
          },
        },
        {
          id: "ciep-u10-stars-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the formation and evolution of stars.",
          parts: [
            {
              label: "a",
              prompt: "Describe how stars form from a nebula.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the main sequence stage.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Compare the end stages of low-mass and high-mass stars.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement:
                  "Nebula→protostar→main sequence→remnant; fate depends on mass.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Nebula collapses under gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Heats to protostar then fusion begins.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Hydrogen → helium fusion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Stable, longest-lived stage.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Low mass → white dwarf.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "High mass → supernova → neutron star/black hole.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) nebula collapse→fusion (b) H fusion stable (c) low→white dwarf; high→supernova remnant",
            commonErrors: ["Swapping low/high mass fates."],
          },
        },
      ],
    },
    {
      id: "ciep-u10-galaxies",
      title: "Galaxies and the universe",
      skill: "Describe galaxies, the Milky Way and expanding universe.",
      lesson: {
        sections: [
          {
            heading: "Galaxies",
            figure: galaxyFigure({
              caption:
                "Our galaxy, the Milky Way, is a spiral containing ~100 billion stars.",
            }),
            body: "Huge collections of stars, gas, dust held by gravity.\n\n- **Milky Way**: our galaxy, ~100 billion stars\n- Types: spiral, elliptical, irregular\n- Billions of galaxies in observable universe",
          },
          {
            heading: "Expanding universe",
            figure: processFigure(
              [
                { title: "Big Bang", subtitle: "hot dense early universe" },
                {
                  title: "Expansion",
                  subtitle: "space stretches; galaxies move apart",
                },
                {
                  title: "Redshift",
                  subtitle: "light stretched to longer wavelengths",
                },
                {
                  title: "Evidence today",
                  subtitle:
                    "redshift of galaxies + cosmic microwave background",
                },
              ],
              {
                layout: "row",
                caption: "The expanding universe leaves observable signatures.",
              },
            ),
            body: "Galaxies moving away from each other — universe expanding.\n\nEvidence: redshift (light stretched to red), cosmic microwave background.",
          },
          {
            heading: "Scale",
            figure: acctTable(
              ["Object", "Approximate distance", "Unit used"],
              [
                ["Sun to Earth", "150 million km", "1 AU = 1.5 × 10¹¹ m"],
                ["Proxima Centauri (nearest star)", "4.2 ly", "light years"],
                ["Andromeda galaxy", "2.5 million ly", "light years"],
                ["Observable universe", "~93 billion ly", "light years"],
              ],
              {
                caption:
                  "Cosmic distances are measured in astronomical units and light years.",
              },
            ),
            body: "Distances vast: nearest star Proxima Centauri 4.2 light years.\n\nLight year = distance light travels in 1 year = 9.5×10¹⁵ m.",
          },
        ],
        keyFormulas: [
          {
            name: "Light year",
            statement: "$1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$",
          },
        ],
        workedExample: {
          problem: "Why do distant galaxies appear red?",
          figure: redshiftFig,
          solution:
            "Redshift — light stretched as universe expands, shifting to longer (red) wavelengths.",
        },
      },
      questions: [
        {
          id: "ciep-u10-galaxies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is our galaxy called?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sombrero" },
              { id: "b", text: "Milky Way" },
              { id: "c", text: "Whirlpool" },
              { id: "d", text: "Andromeda" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Galaxy", statement: "Milky Way." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Milky Way}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Milky Way",
            commonErrors: ["Andromeda is separate galaxy."],
          },
        },
        {
          id: "ciep-u10-galaxies-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What evidence shows universe is expanding?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "definition", name: "Expansion", statement: "Redshift." },
            ],
            steps: [
              { reasoning: "Redshift of galaxies.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Redshift — light from distant galaxies shifted to longer wavelengths, indicating they are moving away.",
            commonErrors: ["Not mentioning redshift."],
          },
        },
        {
          id: "ciep-u10-galaxies-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate distance light travels in 2 years. (1 ly = 9.5×10¹⁵ m)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "d = years × 9.5×10¹⁵ m.",
              },
            ],
            steps: [
              { reasoning: "2 × 9.5×10¹⁵.", marks: 1, markCode: "M" },
              { reasoning: "= 1.9×10¹⁶ m.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "1.9×10¹⁶ m (2 light years)",
            commonErrors: ["Wrong exponent."],
          },
        },
        {
          id: "ciep-u10-galaxies-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe galaxies and expanding universe.",
          parts: [
            { label: "a", prompt: "Galaxy definition.", marks: 3 },
            { label: "b", prompt: "Our galaxy.", marks: 3 },
            { label: "c", prompt: "Expansion evidence.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galaxies",
                statement: "Star groups; Milky Way; redshift.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Stars+gas+dust.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gravity bound.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Milky Way.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "~100 billion stars.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Redshift.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Moving apart.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) star groups (b) Milky Way (c) redshift=expanding",
            commonErrors: ["In (c) not explaining redshift."],
          },
        },
        {
          id: "ciep-u10-galaxies-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The three main types of galaxy are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Round, square, triangular" },
              { id: "b", text: "Big, medium, small" },
              { id: "c", text: "Red, blue, green" },
              { id: "d", text: "Spiral, elliptical, irregular" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galaxy types",
                statement: "Spiral, elliptical, irregular.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{spiral/elliptical/irregular}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Spiral, elliptical, irregular",
            commonErrors: ["Colour is not a galaxy classification."],
          },
        },
        {
          id: "ciep-u10-galaxies-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the distance light travels in 5 years. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 47500000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d = 5 \\times 9.5 \\times 10^{15}$",
              },
            ],
            steps: [
              {
                reasoning: "5 × 9.5×10¹⁵.",
                working: "5 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4.75×10¹⁶ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4.75 \\times 10^{16}$ m (5 light years)",
            commonErrors: ["Exponent error."],
          },
        },
        {
          id: "ciep-u10-galaxies-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is redshift?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Redshift",
                statement: "Light stretched to longer/red wavelengths.",
              },
            ],
            steps: [
              {
                reasoning: "Wavelengths shift towards red.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Caused by source moving away / expanding universe.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Redshift is the shift of light from distant galaxies towards longer (red) wavelengths, caused by the expansion of the universe.",
            commonErrors: ["Not linking to moving away."],
          },
        },
        {
          id: "ciep-u10-galaxies-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is evidence for the Big Bang / expanding universe?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Volcanoes" },
              { id: "b", text: "Ocean tides" },
              { id: "c", text: "Cosmic microwave background radiation" },
              { id: "d", text: "Moon phases" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CMB",
                statement: "Remnant radiation from early universe.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CMB}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Cosmic microwave background radiation",
            commonErrors: [
              "Redshift is also evidence — but CMB is the listed option.",
            ],
          },
        },
        {
          id: "ciep-u10-galaxies-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A galaxy is $1.9 \\times 10^{16}\\ \\text{m}$ away. Express this distance in light years. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 2, unit: "ly" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d_{ly} = d_m / 9.5 \\times 10^{15}$",
              },
            ],
            steps: [
              {
                reasoning: "1.9×10¹⁶ ÷ 9.5×10¹⁵.",
                working: "\\frac{1.9 \\times 10^{16}}{9.5 \\times 10^{15}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 ly.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 light years",
            commonErrors: ["Dividing in wrong direction."],
          },
        },
        {
          id: "ciep-u10-galaxies-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how redshift provides evidence that the universe is expanding.",
          figure: redshiftFig,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Redshift → galaxies receding → space expanding.",
              },
            ],
            steps: [
              {
                reasoning: "Light from distant galaxies is redshifted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Redshift means wavelengths stretched longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interpreted as galaxies moving away.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All galaxies receding → universe expanding.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Distant galaxies show redshift — their light is stretched to longer wavelengths — which indicates they are moving away from us; since all galaxies recede, the universe itself is expanding.",
            commonErrors: ["Saying redshift means galaxies move towards us."],
          },
        },
        {
          id: "ciep-u10-galaxies-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Our galaxy, the Milky Way, contains approximately...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "100 million stars" },
              { id: "b", text: "100 thousand stars" },
              { id: "c", text: "100 billion stars" },
              { id: "d", text: "1 million stars" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Milky Way",
                statement: "~100 billion stars.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "10^{11}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 100 billion stars",
            commonErrors: ["Underestimating by orders of magnitude."],
          },
        },
        {
          id: "ciep-u10-galaxies-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The Andromeda galaxy is about $2.5 \\times 10^{6}$ light years away. Calculate its distance in metres. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 23750000000000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d = 2.5 \\times 10^6 \\times 9.5 \\times 10^{15}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply coefficients and powers.",
                working:
                  "2.5 \\times 9.5 = 23.75;\\ 10^6 \\times 10^{15} = 10^{21}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.375×10²².", marks: 1, markCode: "M" },
              { reasoning: "Unit m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2.375 \\times 10^{22}$ m",
            commonErrors: ["Adding exponents wrongly."],
          },
        },
        {
          id: "ciep-u10-galaxies-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A light year is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The brightness of a star" },
              { id: "b", text: "A unit of time" },
              { id: "c", text: "The time light takes to reach Earth" },
              { id: "d", text: "The distance light travels in one year" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light year",
                statement: "Distance unit = 9.5×10¹⁵ m.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{distance}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The distance light travels in one year",
            commonErrors: ["It is a distance, not a time."],
          },
        },
        {
          id: "ciep-u10-galaxies-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert $9.5 \\times 10^{15}\\ \\text{m}$ to light years.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 1, unit: "ly" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide by 9.5×10¹⁵.",
                working: "\\frac{9.5 \\times 10^{15}}{9.5 \\times 10^{15}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1 ly.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1 light year",
            commonErrors: ["Confusing metres with light years."],
          },
        },
        {
          id: "ciep-u10-galaxies-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Irregular galaxies are characterised by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No defined shape" },
              { id: "b", text: "Perfect spiral arms" },
              { id: "c", text: "Being the largest galaxies" },
              { id: "d", text: "Having no stars" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Irregular galaxy",
                statement: "No defined shape.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{no shape}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** No defined shape",
            commonErrors: [
              "Confusing with elliptical which has a smooth oval shape.",
            ],
          },
        },
        {
          id: "ciep-u10-galaxies-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe galaxies and the expanding universe.",
          parts: [
            {
              label: "a",
              prompt: "Define a galaxy and name its main types.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe our galaxy, the Milky Way.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the evidence for an expanding universe.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galaxies",
                statement: "Star groups; Milky Way; redshift evidence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Huge group of stars, gas, dust bound by gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Types: spiral, elliptical, irregular.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Our galaxy; ~100 billion stars.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Contains Sun and solar system.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Redshift of distant galaxies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "All galaxies moving apart → expansion.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) star groups, 3 types (b) Milky Way ~100 billion stars (c) redshift→expansion",
            commonErrors: ["In (c) not explaining what redshift means."],
          },
        },
        {
          id: "ciep-u10-galaxies-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows recession speed against distance for galaxies — Hubble's law, with a gradient of about 70 (km/s) per million light-years. Galaxy X is marked on the graph. (a) State what the gradient of the line represents. (b) Use the graph to find Galaxy X's recession speed. (c) Explain what this pattern tells us about the universe.",
          figure: graphFigure({
            x: [0, 300],
            y: [0, 21000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 70, b: 0, c: 0 },
                color: "#7c3aed",
                label: "recession speed vs distance",
              },
            ],
            points: [{ at: [150, 10500], label: "Galaxy X" }],
            caption:
              "Read Galaxy X's recession speed from the graph at 150 million ly.",
          }),
          parts: [
            {
              label: "a",
              prompt: "State what the gradient represents.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find Galaxy X's recession speed.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Explain what the pattern shows about the universe.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hubble's law",
                statement:
                  "Recession speed v is proportional to distance d; v = Hd.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gradient = Hubble constant — the rate at which the universe expands.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "At 150 million ly: v = 70 × 150 ≈ 10 500 km/s (read from graph).",
                working: "70 \\times 150 = 10500",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Farther galaxies recede faster — space itself is expanding.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Supports the Big Bang picture: all galaxies were once close together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Hubble constant / expansion rate (b) ≈ 10 500 km/s (c) galaxies recede faster with distance — the universe is expanding",
            commonErrors: ["Reading distance instead of speed in part (b)."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u10-stars-notes",
      title: "Stars, galaxies and universe — revision notes",
      summary: "Star formation/evolution, galaxies, expanding universe.",
      sections: [
        {
          heading: "Key facts",
          body: "Stars: fusion-powered. Low mass→white dwarf; high→supernova. Milky Way=our galaxy. Redshift=expansion. 1 ly=9.5×10¹⁵m.",
        },
        {
          heading: "Exam technique",
          body: "- Star colour=temperature.\n- Fate depends on mass.\n- Redshift means moving away.",
        },
      ],
    },
  ],
};
