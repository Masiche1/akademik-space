import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  galaxyFigure,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lessonp103: Lesson = {
  id: "olphys-u10-lesson-10-3",
  code: "10-3",
  title: "Stars and Galaxies",
  goal: "I CAN describe stars, stellar evolution and galaxies.",
  standards: ["5054 10.3"],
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
      id: "olphys-u10-stars",
      title: "Stars and stellar evolution",
      skill: "Describe star formation, life cycle and stellar types.",
      lesson: {
        sections: [
          {
            heading: "Star formation",
            figure: processFigure(
              [
                {
                  title: "Nebula",
                  subtitle: "gas and dust cloud",
                  icon: "atom",
                },
                {
                  title: "Collapse",
                  subtitle: "gravity pulls matter inward",
                  icon: "arrow-right",
                },
                {
                  title: "Protostar",
                  subtitle: "hot core forming",
                  icon: "circle-dot",
                },
                {
                  title: "Main sequence",
                  subtitle: "fusion begins — star shines",
                  icon: "zap",
                },
              ],
              {
                layout: "row",
                caption:
                  "A nebula collapses under gravity into a protostar, then fusion starts a main-sequence star.",
              },
            ),
            body: "Nebula (gas/dust cloud) collapses under gravity → protostar → fusion begins → main sequence star.\n\nOur Sun: main sequence, ~4.6 billion years old.",
          },
          {
            heading: "Life cycle",
            figure: compareTables(
              {
                title: "Low-mass star (like the Sun)",
                columns: ["Stage", "Outcome"],
                rows: [
                  ["Main sequence", "fusion of hydrogen"],
                  ["Red giant", "hydrogen fuel exhausted"],
                  ["Planetary nebula", "outer layers shed"],
                  ["White dwarf", "hot, dense remnant"],
                ],
              },
              {
                title: "High-mass star",
                columns: ["Stage", "Outcome"],
                rows: [
                  ["Main sequence", "fusion of heavier elements"],
                  ["Red supergiant", "core collapses"],
                  ["Supernova", "massive explosion"],
                  ["Neutron star / black hole", "dense remnant"],
                ],
              },
              {
                caption:
                  "Fate depends on mass: low-mass stars end as white dwarfs; high-mass stars end in supernovae.",
              },
            ),
            body: "- **Low mass** (like Sun): main sequence → red giant → white dwarf\n- **High mass**: main sequence → red supergiant → supernova → neutron star/black hole",
          },
          {
            heading: "Stellar properties",
            figure: acctTable(
              ["Property", "How it is measured"],
              [
                ["Temperature", "Colour — red = cool, blue = hot"],
                ["Brightness", "Apparent vs absolute magnitude"],
                ["Distance", "Light years, stellar parallax"],
              ],
              {
                title: "Reading a star",
                caption:
                  "A star's colour gives its temperature; its brightness and parallax give distance and luminosity.",
              },
            ),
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
              { title: "Main sequence", subtitle: "Sun-like, low mass" },
              { title: "Red giant", subtitle: "hydrogen exhausted" },
              { title: "White dwarf", subtitle: "hot dense remnant" },
            ],
            {
              layout: "row",
              caption: "A low-mass star like the Sun ends as a white dwarf.",
            },
          ),
          solution:
            "Low mass → red giant → sheds outer layers → white dwarf remnant.",
        },
      },
      questions: [
        {
          id: "olphys-u10-stars-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What powers a star?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity alone" },
              { id: "b", text: "Chemical" },
              { id: "c", text: "Fusion" },
              { id: "d", text: "Fission" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Fusion",
            commonErrors: ["Not fission."],
          },
        },
        {
          id: "olphys-u10-stars-q2",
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
          id: "olphys-u10-stars-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the fate of low-mass and high-mass stars.",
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
          id: "olphys-u10-stars-q4",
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
          id: "olphys-u10-stars-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A main sequence star produces its energy by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "burning like a fire" },
              { id: "b", text: "fusion of hydrogen nuclei" },
              { id: "c", text: "nuclear fission of uranium" },
              { id: "d", text: "gravitational collapse only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stars",
                statement: "Main sequence: hydrogen fusion to helium.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "H \\to He\\ \\text{fusion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** fusion of hydrogen nuclei",
            commonErrors: ["Not chemical burning or fission."],
          },
        },
        {
          id: "olphys-u10-stars-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A star leaves the main sequence when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "its hydrogen fuel is depleted" },
              { id: "b", text: "it reaches absolute zero" },
              { id: "c", text: "it becomes a black hole" },
              { id: "d", text: "it enters a galaxy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "Hydrogen exhausted → leaves main sequence.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H depleted}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** its hydrogen fuel is depleted",
            commonErrors: [
              "Leaving main sequence is about fuel, not distance.",
            ],
          },
        },
        {
          id: "olphys-u10-stars-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The likely end state of a star like the Sun is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a white dwarf" },
              { id: "b", text: "a black hole" },
              { id: "c", text: "a neutron star" },
              { id: "d", text: "a red supergiant" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "Low-mass star → red giant → white dwarf.",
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
            finalAnswer: "**(a)** a white dwarf",
            commonErrors: ["Sun-mass stars are low mass — not supernovae."],
          },
        },
        {
          id: "olphys-u10-stars-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A very massive star ends its life as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a red giant that cools slowly" },
              { id: "b", text: "a white dwarf" },
              {
                id: "c",
                text: "a supernova leaving a neutron star or black hole",
              },
              { id: "d", text: "a main sequence star forever" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement:
                  "High-mass → red supergiant → supernova → compact remnant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{supernova}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** a supernova leaving a neutron star or black hole",
            commonErrors: ["Massive stars do not end as white dwarfs."],
          },
        },
        {
          id: "olphys-u10-stars-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The colour of a star mainly indicates its...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "age" },
              { id: "b", text: "distance from Earth" },
              { id: "c", text: "surface temperature" },
              { id: "d", text: "size" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stellar properties",
                statement: "Red = cool, blue = hot.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{red=cool, blue=hot}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** surface temperature",
            commonErrors: ["Colour-temperature link is key."],
          },
        },
        {
          id: "olphys-u10-stars-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the distance light travels in 5 years. (1 ly = 9.5 × 10¹⁵ m)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["time", "5 years"],
              ["1 ly", "9.5 × 10¹⁵ m"],
              ["distance", "5 × 9.5 × 10¹⁵"],
            ],
            {
              title: "Light travel distance",
              caption: "Distance (m) $= $ years $\\times 9.5 \\times 10^{15}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 4.75e16, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "d = years x 9.5e15.",
                working: "5 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 4.75 \\times 10^{16}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.75 × 10¹⁶ m (5 light years)",
            commonErrors: ["Exponent errors."],
          },
        },
        {
          id: "olphys-u10-stars-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Express 2.85 × 10¹⁶ m in light years. (1 ly = 9.5 × 10¹⁵ m)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["distance d", "$2.85 \\times 10^{16}$ m"],
              ["1 ly", "$9.5 \\times 10^{15}$ m"],
              ["ly", "$\\frac{2.85 \\times 10^{16}}{9.5 \\times 10^{15}}$"],
            ],
            {
              title: "Converting metres to light years",
              caption:
                "ly $= \\frac{\\text{distance (m)}}{9.5 \\times 10^{15}}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 3.0, unit: "ly" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "Divide by 9.5e15.",
                working: "\\frac{2.85 \\times 10^{16}}{9.5 \\times 10^{15}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 3.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.0 ly",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u10-stars-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A star is 8 light years away. How long does its light take to reach Earth?",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1],
                  [5, 5],
                  [8, 8],
                ],
                color: "#2563eb",
                label: "light travel time (years)",
              },
            ],
            points: [{ at: [8, 8], label: "8 ly" }],
            caption: "Light takes 1 year to travel 1 light year.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "time", answer: 8.0, unit: "years" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light year",
                statement: "1 ly = distance light travels in 1 year.",
              },
            ],
            steps: [
              {
                reasoning: "Light travels 1 ly per year.",
                working: "t = 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer.", working: "= 8", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8 years",
            commonErrors: ["Confusing distance with time units."],
          },
        },
        {
          id: "olphys-u10-stars-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 4.2 light years to metres. (1 ly = 9.5 × 10¹⁵ m)",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 50],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 9.5],
                  [2, 19],
                  [3, 28.5],
                  [4, 38],
                  [5, 47.5],
                ],
                color: "#2563eb",
                label: "d (×10¹⁵ m)",
              },
            ],
            points: [{ at: [4.2, 39.9], label: "4.2 ly" }],
            caption: "Distance (m) $= $ ly $\\times 9.5 \\times 10^{15}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 3.99e16, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "d = 4.2 x 9.5e15.",
                working: "4.2 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 3.99 \\times 10^{16}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.99 × 10¹⁶ m",
            commonErrors: ["Wrong exponent."],
          },
        },
        {
          id: "olphys-u10-stars-q14",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe the stages in the formation of a star from a nebula.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Star formation",
                statement:
                  "Nebula → collapse → protostar → fusion → main sequence.",
              },
            ],
            steps: [
              {
                reasoning: "A nebula (gas/dust cloud) collapses under gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravitational collapse heats the material → protostar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature and pressure rise until fusion begins.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Star enters main sequence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A nebula collapses under gravity, heating up into a protostar; when temperature and pressure are high enough, hydrogen fusion begins and the star joins the main sequence.",
            commonErrors: ["Skipping the protostar stage."],
          },
        },
        {
          id: "olphys-u10-stars-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a red giant and a red supergiant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "Mass determines giant vs supergiant and fate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both are expanded, relatively cool (red) stars after hydrogen depletion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Red giants come from low-mass stars like the Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Red supergiants come from massive stars.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Supergiants end in supernovae; giants shed layers to white dwarfs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both are cool expanded stars, but red giants form from low-mass stars (ending as white dwarfs) while red supergiants form from massive stars (ending in supernovae).",
            commonErrors: ["Saying they are the same stage."],
          },
        },
        {
          id: "olphys-u10-stars-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe star formation and stellar evolution.",
          parts: [
            { label: "a", prompt: "Describe how a star forms.", marks: 2 },
            {
              label: "b",
              prompt: "Describe the main sequence stage.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Compare the end stages of low- and high-mass stars.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "Formation → main sequence → mass-dependent fate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Nebula collapses under gravity → protostar → fusion begins.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Main sequence: stable hydrogen fusion phase.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Main sequence burns hydrogen steadily for billions of years.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Our Sun is a main sequence star.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Low mass → red giant → white dwarf; high mass → supernova → neutron star/black hole.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fate depends on initial mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) nebula collapse → protostar → fusion (b) stable H-fusion phase, e.g. Sun (c) low mass→white dwarf; high mass→supernova→compact remnant",
            commonErrors: ["Swapping low/high mass fates."],
          },
        },
      ],
    },
    {
      id: "olphys-u10-galaxies",
      title: "Galaxies and the universe",
      skill: "Describe galaxies, the Milky Way and expanding universe.",
      lesson: {
        sections: [
          {
            heading: "Galaxies",
            figure: galaxyFigure({
              caption:
                "The Milky Way is a spiral galaxy containing ~100 billion stars; billions of galaxies fill the observable universe.",
            }),
            body: "Huge collections of stars, gas, dust held by gravity.\n\n- **Milky Way**: our galaxy, ~100 billion stars\n- Types: spiral, elliptical, irregular\n- Billions of galaxies in observable universe",
          },
          {
            heading: "Expanding universe",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 700],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 140],
                    [4, 280],
                    [6, 420],
                    [8, 560],
                    [10, 700],
                  ],
                  color: "#dc2626",
                  label: "observed λ (nm)",
                },
              ],
              caption:
                "Galaxies moving away from each other — universe expanding. Evidence: redshift (light stretched to red), cosmic microwave background.",
            }),
            body: "Galaxies moving away from each other — universe expanding.\n\nEvidence: redshift (light stretched to red), cosmic microwave background.",
          },
          {
            heading: "Scale",
            figure: acctTable(
              ["Distance", "Value"],
              [
                ["Proxima Centauri", "4.2 ly"],
                ["1 light year", "$9.5 \\times 10^{15}$ m"],
                ["4.2 ly in metres", "$4.0 \\times 10^{16}$ m"],
              ],
              {
                title: "Cosmic distances",
                caption:
                  "Light year = distance light travels in 1 year = 9.5×10¹⁵ m.",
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
          figure: graphFigure({
            x: [0, 10],
            y: [0, 700],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 500],
                  [10, 700],
                ],
                color: "#dc2626",
                label: "observed λ",
              },
            ],
            caption:
              "Redshift — light stretched as universe expands, shifting to longer (red) wavelengths.",
          }),
          solution:
            "Redshift — light stretched as universe expands, shifting to longer (red) wavelengths.",
        },
      },
      questions: [
        {
          id: "olphys-u10-galaxies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is our galaxy called?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Whirlpool" },
              { id: "b", text: "Sombrero" },
              { id: "c", text: "Milky Way" },
              { id: "d", text: "Andromeda" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Milky Way",
            commonErrors: ["Andromeda is separate galaxy."],
          },
        },
        {
          id: "olphys-u10-galaxies-q2",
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
          id: "olphys-u10-galaxies-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate distance light travels in 2 years. (1 ly = 9.5×10¹⁵ m)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["time", "2 years"],
              ["1 ly", "9.5 × 10¹⁵ m"],
              ["distance", "2 × 9.5 × 10¹⁵"],
            ],
            {
              title: "Light travel distance",
              caption: "Distance (m) $= $ years $\\times 9.5 \\times 10^{15}$.",
            },
          ),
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
          id: "olphys-u10-galaxies-q4",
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
          id: "olphys-u10-galaxies-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A galaxy is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the whole universe" },
              { id: "b", text: "a cloud of gas where stars form" },
              {
                id: "c",
                text: "a huge group of stars, gas and dust held together by gravity",
              },
              { id: "d", text: "a single star with planets" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galaxy",
                statement:
                  "Vast gravitationally bound collection of stars, gas, dust.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{stars+gas+dust}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** a huge group of stars, gas and dust held together by gravity",
            commonErrors: ["Nebula is a star-forming cloud, not a galaxy."],
          },
        },
        {
          id: "olphys-u10-galaxies-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The three main types of galaxy are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "spiral, elliptical and irregular" },
              { id: "b", text: "near, far and distant" },
              { id: "c", text: "red, blue and white" },
              { id: "d", text: "hot, warm and cold" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Galaxy types",
                statement: "Spiral, elliptical, irregular.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{spiral, elliptical, irregular}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** spiral, elliptical and irregular",
            commonErrors: ["Types describe shape, not colour."],
          },
        },
        {
          id: "olphys-u10-galaxies-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Redshift of light from distant galaxies indicates that...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "light is being absorbed" },
              { id: "b", text: "galaxies are moving towards us" },
              {
                id: "c",
                text: "the universe is expanding and galaxies are moving away",
              },
              { id: "d", text: "stars are cooling down" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redshift",
                statement: "Light stretched to longer wavelengths = recession.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{redshift} \\to \\text{recession}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** the universe is expanding and galaxies are moving away",
            commonErrors: ["Redshift means moving away, not towards."],
          },
        },
        {
          id: "olphys-u10-galaxies-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Our galaxy is called...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Andromeda" },
              { id: "b", text: "the Milky Way" },
              { id: "c", text: "the Sombrero Galaxy" },
              { id: "d", text: "the Whirlpool Galaxy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Milky Way",
                statement: "Our galaxy: ~100 billion stars.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Milky Way}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** the Milky Way",
            commonErrors: ["Andromeda is a separate nearby galaxy."],
          },
        },
        {
          id: "olphys-u10-galaxies-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is evidence for the expanding universe?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "ocean tides" },
              { id: "b", text: "the colour of stars" },
              {
                id: "c",
                text: "redshift of distant galaxies and the cosmic microwave background",
              },
              { id: "d", text: "the phases of the Moon" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion evidence",
                statement: "Redshift + cosmic microwave background.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{redshift + CMB}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** redshift of distant galaxies and the cosmic microwave background",
            commonErrors: ["Only one piece of evidence is not enough."],
          },
        },
        {
          id: "olphys-u10-galaxies-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the distance corresponding to 6 light years in metres. (1 ly = 9.5 × 10¹⁵ m)",
          figure: graphFigure({
            x: [0, 7],
            y: [0, 65],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 9.5],
                  [2, 19],
                  [3, 28.5],
                  [4, 38],
                  [5, 47.5],
                  [6, 57],
                ],
                color: "#2563eb",
                label: "d (×10¹⁵ m)",
              },
            ],
            points: [{ at: [6, 57], label: "6 ly" }],
            caption: "Distance (m) $= $ ly $\\times 9.5 \\times 10^{15}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 5.7e16, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "d = 6 x 9.5e15.",
                working: "6 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 5.7 \\times 10^{16}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.7 × 10¹⁶ m",
            commonErrors: ["Exponent mistakes."],
          },
        },
        {
          id: "olphys-u10-galaxies-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Express 1.9 × 10¹⁶ m in light years. (1 ly = 9.5 × 10¹⁵ m)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["distance d", "$1.9 \\times 10^{16}$ m"],
              ["1 ly", "$9.5 \\times 10^{15}$ m"],
              ["ly", "$\\frac{1.9 \\times 10^{16}}{9.5 \\times 10^{15}}$"],
            ],
            {
              title: "Converting metres to light years",
              caption:
                "ly $= \\frac{\\text{distance (m)}}{9.5 \\times 10^{15}}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 2.0, unit: "ly" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "Divide by 9.5e15.",
                working: "\\frac{1.9 \\times 10^{16}}{9.5 \\times 10^{15}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 2.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.0 ly",
            commonErrors: ["Wrong direction of conversion."],
          },
        },
        {
          id: "olphys-u10-galaxies-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Light from a galaxy takes 25 years to reach Earth. How far away is the galaxy in light years?",
          figure: graphFigure({
            x: [0, 30],
            y: [0, 30],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 5],
                  [10, 10],
                  [20, 20],
                  [25, 25],
                ],
                color: "#2563eb",
                label: "distance (ly)",
              },
            ],
            points: [{ at: [25, 25], label: "25 ly" }],
            caption:
              "Distance in light years equals the light travel time in years.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 25, unit: "ly" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light year",
                statement: "Distance in ly equals light travel time in years.",
              },
            ],
            steps: [
              {
                reasoning: "Light year = distance light travels in 1 year.",
                working: "d = 25 \\times 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 ly",
            commonErrors: ["Confusing with metres."],
          },
        },
        {
          id: "olphys-u10-galaxies-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Proxima Centauri is about 4.2 light years away. Convert this to metres. (1 ly = 9.5 × 10¹⁵ m)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["distance", "4.2 ly"],
              ["1 ly", "9.5 × 10¹⁵ m"],
              ["metres", "4.2 × 9.5 × 10¹⁵"],
            ],
            {
              title: "Light years to metres",
              caption: "Distance (m) $= $ ly $\\times 9.5 \\times 10^{15}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 3.99e16, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "1 ly = 9.5 × 10^15 m.",
              },
            ],
            steps: [
              {
                reasoning: "d = 4.2 x 9.5e15.",
                working: "4.2 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 3.99 \\times 10^{16}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.99 × 10¹⁶ m",
            commonErrors: ["Exponent error."],
          },
        },
        {
          id: "olphys-u10-galaxies-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what a galaxy contains and how it is held together.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Galaxy",
                statement: "Stars+gas+dust bound by gravity; billions exist.",
              },
            ],
            steps: [
              {
                reasoning: "Contains huge numbers of stars plus gas and dust.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Components are held together by gravitational attraction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Billions of galaxies exist in the observable universe.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A galaxy is a vast collection of stars, gas and dust held together by gravity; billions of galaxies fill the observable universe.",
            commonErrors: ["Omitting gas and dust."],
          },
        },
        {
          id: "olphys-u10-galaxies-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what redshift is and what it tells us about the universe.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redshift",
                statement: "Wavelength stretching = recession = expansion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Redshift = light stretched to longer (redder) wavelengths.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It occurs because the source is moving away from us.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Distant galaxies show redshift → universe is expanding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More distant galaxies show greater redshift (Hubble's law idea).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Redshift is the stretching of light to longer wavelengths from receding sources; distant galaxies are redshifted, showing the universe is expanding.",
            commonErrors: ["Saying redshift means galaxies are cooling."],
          },
        },
        {
          id: "olphys-u10-galaxies-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe galaxies and the expanding universe.",
          parts: [
            {
              label: "a",
              prompt: "Define a galaxy and name its types.",
              marks: 2,
            },
            { label: "b", prompt: "Describe the Milky Way.", marks: 2 },
            {
              label: "c",
              prompt: "Explain the evidence for an expanding universe.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galaxies",
                statement: "Galaxy types; Milky Way; redshift → expansion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Galaxy = huge group of stars, gas and dust bound by gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Types: spiral, elliptical, irregular.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Milky Way = our galaxy, ~100 billion stars.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sun is one star in the Milky Way.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Redshift shows galaxies moving apart → expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "CMB is further evidence for expansion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) star groups with gas/dust, types spiral/elliptical/irregular (b) Milky Way ~100 billion stars (c) redshift = moving apart = expanding universe",
            commonErrors: ["In (c) not explaining what redshift means."],
          },
        },
        {
          id: "olphys-u10-galaxies-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A spectral line normally at 486 nm from a distant galaxy is observed at 500 nm. (a) Calculate the percentage increase in wavelength. (b) State what this tells us about the galaxy and the universe.",
          figure: graphFigure({
            x: [0, 2],
            y: [0, 1100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 486],
                  [1.03, 500],
                  [2, 972],
                ],
                color: "#dc2626",
                label: "observed λ (nm)",
              },
            ],
            points: [
              { at: [1, 486], label: "normal 486 nm" },
              { at: [1.03, 500], label: "observed 500 nm" },
            ],
            caption: "Red shift: wavelength stretched to longer values.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Red shift",
                statement: "Longer observed λ → galaxy receding.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "% increase = (500 − 486)/486 × 100 = 2.9%.",
                working: "\\frac{500 - 486}{486} \\times 100",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The line is red shifted, so the galaxy is moving away from us — evidence that the universe is expanding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State conclusion clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2.9% (b) red shift → galaxy moving away → expanding universe",
            commonErrors: [
              "Dividing by the observed wavelength instead of the normal one.",
              "Saying the galaxy 'turned red'.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u10-stars-notes",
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
