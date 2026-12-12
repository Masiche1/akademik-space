import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  labeledFigure,
  solarSystemFigure,
} from "../figures.ts";

export const lessonp102: Lesson = {
  id: "olphys-u10-lesson-10-2",
  code: "10-2",
  title: "The Solar System",
  goal: "I CAN describe planets, orbits and solar system structure.",
  standards: ["5054 10.2"],
  vocabulary: [
    {
      term: "Solar system",
      definition: "Sun + planets + moons + asteroids + comets.",
    },
    {
      term: "Planet",
      definition: "Large body orbiting star, cleared its orbit.",
    },
    {
      term: "Terrestrial planets",
      definition: "Rocky inner planets: Mercury, Venus, Earth, Mars.",
    },
    {
      term: "Gas giants",
      definition: "Jovian outer planets: Jupiter, Saturn, Uranus, Neptune.",
    },
    {
      term: "Asteroid belt",
      definition: "Rocky objects between Mars and Jupiter.",
    },
    { term: "Comet", definition: "Icy body with tail when near Sun." },
    { term: "Moon", definition: "Natural satellite orbiting planet." },
    {
      term: "Orbit",
      definition: "Path of object around another due to gravity.",
    },
  ],
  concepts: [
    {
      id: "olphys-u10-planets",
      title: "Planets and solar system",
      skill: "Describe planets, their characteristics and orbital properties.",
      lesson: {
        sections: [
          {
            heading: "Planet types",
            figure: acctTable(
              ["Type", "Planets", "Composition"],
              [
                [
                  "Terrestrial (inner)",
                  "Mercury, Venus, Earth, Mars",
                  "Rocky, small, dense",
                ],
                ["Gas giants", "Jupiter, Saturn", "Hydrogen/helium, large"],
                ["Ice giants", "Uranus, Neptune", "Water/ammonia ices"],
              ],
              {
                title: "Three types of planet",
                caption:
                  "Terrestrial planets are rocky and dense; gas and ice giants are large and mostly gaseous or icy.",
              },
            ),
            body: "- **Terrestrial** (inner): Mercury, Venus, Earth, Mars — rocky, small, dense\n- **Gas giants** (outer): Jupiter, Saturn — hydrogen/helium, large\n- **Ice giants**: Uranus, Neptune — water/ammonia ices",
          },
          {
            heading: "Orbital properties",
            figure: graphFigure({
              x: [0, 8],
              y: [0, 700],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 88],
                    [3, 225],
                    [5, 687],
                    [8, 165],
                  ],
                  color: "#2563eb",
                  label: "year (years)",
                },
              ],
              points: [
                { at: [1, 88], label: "Mercury 88 d" },
                { at: [8, 165], label: "Neptune 165 y" },
              ],
              caption:
                "Closer to Sun → shorter year, faster orbit. Earth: 365.25 days, 1 AU from Sun. Mercury: 88 days; Neptune: 165 years.",
            }),
            body: "- Closer to Sun → shorter year, faster orbit\n- Earth: 365.25 days, 1 AU from Sun\n- Mercury: 88 days; Neptune: 165 years",
          },
          {
            heading: "Other bodies",
            figure: solarSystemFigure({
              caption:
                "Asteroid belt between Mars and Jupiter; comets travel on long elliptical orbits with tails near the Sun.",
            }),
            body: "- Asteroid belt: between Mars/Jupiter\n- Comets: icy, long elliptical orbits, tails near Sun\n- Moons: Earth's Moon, Jupiter's many",
          },
        ],
        keyFormulas: [
          {
            name: "AU",
            statement: "$1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$",
          },
        ],
        workedExample: {
          problem: "Which planet has the shortest year?",
          figure: solarSystemFigure({
            caption:
              "Mercury is closest to the Sun, so its orbit is shortest — it completes a year in 88 days.",
          }),
          solution: "Mercury — closest to Sun, shortest orbit (88 days).",
        },
      },
      questions: [
        {
          id: "olphys-u10-planets-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which are the terrestrial planets?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Uranus, Neptune" },
              { id: "b", text: "All planets" },
              { id: "c", text: "Jupiter, Saturn" },
              { id: "d", text: "Mercury, Venus, Earth, Mars" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Planets",
                statement: "Inner four rocky.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "M,V,E,M",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Mercury, Venus, Earth, Mars",
            commonErrors: ["Including gas giants."],
          },
        },
        {
          id: "olphys-u10-planets-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is 1 AU?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "AU",
                statement: "Earth-Sun distance.",
              },
            ],
            steps: [
              { reasoning: "1.5×10¹¹ m.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Astronomical unit — mean Earth-Sun distance, 1.5×10¹¹ m.",
            commonErrors: ["Wrong value."],
          },
        },
        {
          id: "olphys-u10-planets-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why inner planets have shorter years than outer planets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbits",
                statement: "Closer→faster orbit→shorter year.",
              },
            ],
            steps: [
              {
                reasoning: "Inner planets closer to Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Stronger gravity→faster orbit.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete orbit quicker.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Inner planets orbit closer to the Sun with stronger gravitational pull — they complete orbits faster, giving shorter years.",
            commonErrors: ["Not linking gravity to speed."],
          },
        },
        {
          id: "olphys-u10-planets-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the solar system.",
          parts: [
            { label: "a", prompt: "Planet types.", marks: 3 },
            { label: "b", prompt: "Orbital properties.", marks: 3 },
            { label: "c", prompt: "Other bodies.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solar system",
                statement: "Terrestrial/gas giants; orbits; asteroids/comets.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rocky inner vs gas outer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Names correct.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Closer=shorter year.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Elliptical orbits.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Asteroid belt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Comets/moons.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) terrestrial/gas (b) orbit properties (c) asteroids/comets",
            commonErrors: ["In (a) wrong planet groups."],
          },
        },
        {
          id: "olphys-u10-planets-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the largest planet in the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth" },
              { id: "b", text: "Jupiter" },
              { id: "c", text: "Neptune" },
              { id: "d", text: "Saturn" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Planets",
                statement: "Jupiter largest.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Jupiter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Jupiter",
            commonErrors: ["Choosing Saturn — large but smaller."],
          },
        },
        {
          id: "olphys-u10-planets-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Where is the asteroid belt located?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Between Mars and Jupiter" },
              { id: "b", text: "Between Earth and Mars" },
              { id: "c", text: "Around the Sun" },
              { id: "d", text: "Beyond Neptune" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asteroid belt",
                statement: "Between Mars and Jupiter.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Mars--Jupiter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Between Mars and Jupiter",
            commonErrors: ["Placing it inside Earth's orbit."],
          },
        },
        {
          id: "olphys-u10-planets-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which direction does a comet's tail point when it is near the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Towards Earth" },
              { id: "b", text: "Away from the Sun" },
              { id: "c", text: "Towards the Sun" },
              { id: "d", text: "Along its orbit only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Comets",
                statement: "Tail points away from Sun (solar wind).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{away}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Away from the Sun",
            commonErrors: ["Thinking tail trails behind motion like a kite."],
          },
        },
        {
          id: "olphys-u10-planets-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 2 AU into metres. ($1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$)",
          figure: graphFigure({
            x: [0, 3],
            y: [0, 5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1.5],
                  [2, 3],
                  [3, 4.5],
                ],
                color: "#2563eb",
                label: "d (×10¹¹ m)",
              },
            ],
            points: [{ at: [2, 3], label: "2 AU" }],
            caption: "Distance (m) $= $ AU $\\times 1.5 \\times 10^{11}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 3e11, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "$d = 2 \\times 1.5 \\times 10^{11}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by 2.",
                working: "2 \\times 1.5 \\times 10^{11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in metres.",
                working: "= 3.0 \\times 10^{11}\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.0 \\times 10^{11}\\ \\text{m}$",
            commonErrors: ["Forgetting to multiply by 2."],
          },
        },
        {
          id: "olphys-u10-planets-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Mercury's year is about 88 Earth days and Earth's year is about 365 Earth days. How many Mercury years fit into one Earth year? Give your answer to 2 significant figures.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Earth year", "365 days"],
              ["Mercury year", "88 days"],
              ["ratio", "365 ÷ 88"],
            ],
            {
              title: "Years ratio",
              caption: "Number of Mercury years $= \\frac{365}{88}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Mercury years",
                answer: 4.1,
                tolerance: 0.1,
                unit: "years",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbits",
                statement: "Number of periods = total time / period.",
              },
            ],
            steps: [
              {
                reasoning: "Divide Earth year by Mercury year.",
                working: "\\frac{365}{88}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "\\approx 4.15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to 2 s.f.",
                working: "= 4.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.1 Mercury years",
            commonErrors: ["Dividing 88 by 365 instead."],
          },
        },
        {
          id: "olphys-u10-planets-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Neptune orbits about 30 AU from the Sun. Calculate this distance in metres. ($1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$)",
          figure: graphFigure({
            x: [0, 32],
            y: [0, 50],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 15],
                  [20, 30],
                  [30, 45],
                ],
                color: "#2563eb",
                label: "d (×10¹¹ m)",
              },
            ],
            points: [{ at: [30, 45], label: "30 AU" }],
            caption: "Distance (m) $= $ AU $\\times 1.5 \\times 10^{11}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 4.5e12, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "$d = 30 \\times 1.5 \\times 10^{11}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by 30.",
                working: "30 \\times 1.5 \\times 10^{11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in metres.",
                working: "= 4.5 \\times 10^{12}\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.5 \\times 10^{12}\\ \\text{m}$",
            commonErrors: ["Power-of-ten slip (10¹² not 10¹¹)."],
          },
        },
        {
          id: "olphys-u10-planets-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name the four gas giant planets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gas giants",
                statement: "Jupiter, Saturn, Uranus, Neptune.",
              },
            ],
            steps: [
              {
                reasoning: "Jupiter and Saturn named.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Uranus and Neptune named.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Jupiter, Saturn, Uranus and Neptune.",
            commonErrors: ["Including Mars or Earth."],
          },
        },
        {
          id: "olphys-u10-planets-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why planets closer to the Sun have shorter years than planets farther away.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbits",
                statement: "Smaller orbit + stronger gravity → shorter period.",
              },
            ],
            steps: [
              {
                reasoning: "Inner planets have smaller orbital paths.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sun's gravity is stronger closer in.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They complete each orbit faster.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude shorter year.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Inner planets orbit in smaller circles and are pulled more strongly by the Sun's gravity, so they complete their orbits faster and have shorter years.",
            commonErrors: ["Not linking gravity strength to orbital speed."],
          },
        },
        {
          id: "olphys-u10-planets-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which planet takes the longest to complete one orbit of the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neptune" },
              { id: "b", text: "Mars" },
              { id: "c", text: "Jupiter" },
              { id: "d", text: "Mercury" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Orbits",
                statement: "Farthest planet → longest year.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Neptune}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Neptune",
            commonErrors: ["Picking Jupiter — large but closer than Neptune."],
          },
        },
        {
          id: "olphys-u10-planets-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Jupiter is about $5.9 \\times 10^{9}\\ \\text{km}$ from the Sun. Calculate this distance in AU. ($1\\ \\text{AU} = 1.5 \\times 10^{8}\\ \\text{km}$)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["distance d", "$5.9 \\times 10^{9}$ km"],
              ["1 AU", "$1.5 \\times 10^{8}$ km"],
              ["AU", "$\\frac{5.9 \\times 10^{9}}{1.5 \\times 10^{8}}$"],
            ],
            {
              title: "Converting km to AU",
              caption:
                "AU $= \\frac{\\text{distance (km)}}{1.5 \\times 10^{8}}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 39.3, tolerance: 0.5, unit: "AU" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement:
                  "$\\text{AU} = \\dfrac{\\text{distance in km}}{1.5 \\times 10^{8}\\ \\text{km}}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide distance by AU in km.",
                working: "\\frac{5.9 \\times 10^{9}}{1.5 \\times 10^{8}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute powers of ten.",
                working: "= 39.3 \\times 10^{0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in AU.",
                working: "\\approx 39.3\\ \\text{AU}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State unit.",
                working: "\\text{AU}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "≈ 39 AU",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u10-planets-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe comets and their orbits around the Sun.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Comets",
                statement: "Icy bodies, elongated orbits, tails near Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Icy bodies of rock and frozen gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Long elliptical orbits, mostly far from Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Tail forms near Sun from solar wind/heat.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Comets are icy bodies on long elliptical orbits; when near the Sun, heat and solar wind produce a glowing tail pointing away from the Sun.",
            commonErrors: [
              "Saying comets orbit like planets on circular paths.",
            ],
          },
        },
        {
          id: "olphys-u10-planets-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the order and properties of the planets.",
          parts: [
            {
              label: "a",
              prompt: "List the planets in order from the Sun.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Compare terrestrial and gas giant planets.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe the trend in orbital period with distance.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Planets",
                statement: "Order; planet types; orbital trend.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mercury to Mars inner four correct.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Jupiter to Neptune outer four correct.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete order.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Terrestrial: small rocky dense.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Gas giants: large low density gas/ice.",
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
                reasoning: "Farther → longer year.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reason: larger orbit + weaker gravity.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune (b) rocky small vs gas large (c) distance↑ → year↑",
            commonErrors: ["In (a) wrong ordering of outer planets."],
          },
        },
      ],
    },
    {
      id: "olphys-u10-gravity-space",
      title: "Gravity and space",
      skill: "Explain gravity in space and orbital motion.",
      lesson: {
        sections: [
          {
            heading: "Gravity in space",
            figure: labeledFigure({
              width: 440,
              height: 280,
              shapes: [
                {
                  t: "circle",
                  cx: 220,
                  cy: 140,
                  r: 70,
                  fill: "url(#g-blue)",
                  stroke: "#1d4ed8",
                  strokeWidth: 2,
                },
                { t: "circle", cx: 290, cy: 140, r: 14, fill: "#f59e0b" },
                {
                  t: "line",
                  x1: 220,
                  y1: 140,
                  x2: 290,
                  y2: 140,
                  stroke: "#dc2626",
                  strokeWidth: 2,
                  dashed: true,
                },
              ],
              labels: [
                { text: "Earth", at: [220, 145], anchor: "middle" },
                { text: "gravity F", at: [255, 130], anchor: "middle" },
                { text: "Moon", at: [290, 100], anchor: "middle" },
              ],
              caption:
                "Gravity acts everywhere — it holds the Moon in orbit around Earth and planets around the Sun.",
            }),
            body: "Gravity acts everywhere — holds planets in orbit, keeps Moon orbiting Earth.\n\n- No atmosphere in space → no air resistance\n- Objects in orbit are in free fall\n- Weightlessness = falling around Earth",
          },
          {
            heading: "Orbital motion",
            figure: labeledFigure({
              width: 440,
              height: 280,
              shapes: [
                {
                  t: "circle",
                  cx: 220,
                  cy: 140,
                  r: 90,
                  fill: "none",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                  dashed: true,
                },
                { t: "circle", cx: 310, cy: 140, r: 10, fill: "#2563eb" },
                {
                  t: "line",
                  x1: 220,
                  y1: 140,
                  x2: 310,
                  y2: 140,
                  stroke: "#dc2626",
                  strokeWidth: 2,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 310,
                  y1: 140,
                  x2: 330,
                  y2: 118,
                  stroke: "#16a34a",
                  strokeWidth: 2.5,
                },
              ],
              labels: [
                { text: "planet", at: [310, 100], anchor: "middle" },
                {
                  text: "forward motion v",
                  at: [330, 105],
                  target: [322, 122],
                },
                { text: "gravity →", at: [265, 130], anchor: "middle" },
              ],
              caption:
                "Forward motion plus gravity toward the Sun produces a circular orbit — gravity supplies the centripetal force.",
            }),
            body: "Planet's forward motion + gravity toward Sun = circular orbit.\n\n- Gravity provides centripetal force\n- Faster orbit → shorter period\n- Escape velocity needed to leave gravity",
          },
          {
            heading: "Space exploration",
            figure: acctTable(
              ["Use", "How satellites help"],
              [
                ["Communications", "Relay TV, radio and phone signals"],
                ["GPS", "Pinpoint position using orbiting satellites"],
                ["Weather", "Photograph clouds and storms"],
                ["Astronomy", "Telescopes above the atmosphere"],
              ],
              {
                title: "Artificial satellites",
                caption:
                  "Satellites orbit Earth to beam signals, track position and observe the planet and space.",
              },
            ),
            body: "Rockets overcome gravity; satellites orbit Earth.\n\nUses: communications, GPS, weather, astronomy.",
          },
        ],
        keyFormulas: [
          { name: "Gravitational PE", statement: "$GPE = \\dfrac{GMm}{r}$" },
        ],
        workedExample: {
          problem: "Why do astronauts float in space station?",
          figure: labeledFigure({
            width: 440,
            height: 220,
            shapes: [
              {
                t: "circle",
                cx: 220,
                cy: 110,
                r: 60,
                fill: "url(#g-blue)",
                stroke: "#1d4ed8",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 195,
                y: 95,
                w: 50,
                h: 30,
                rx: 4,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 220,
                cy: 110,
                r: 10,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 1.5,
                dashed: true,
              },
            ],
            labels: [
              { text: "Earth", at: [220, 115], anchor: "middle" },
              { text: "space station", at: [220, 70], anchor: "middle" },
              { text: "orbit", at: [280, 60], target: [270, 90] },
            ],
            caption:
              "The station and astronauts are continuously falling around Earth together.",
          }),
          solution:
            "They're in orbit — continuously falling around Earth, appearing weightless.",
        },
      },
      questions: [
        {
          id: "olphys-u10-gravity-space-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What keeps planets in orbit around the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity" },
              { id: "b", text: "Friction" },
              { id: "c", text: "Magnetism" },
              { id: "d", text: "Light" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravity",
                statement: "Gravity provides centripetal force.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gravity}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gravity",
            commonErrors: ["No friction in space."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why do astronauts appear weightless in orbit?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement: "Free fall around Earth.",
              },
            ],
            steps: [
              { reasoning: "Falling continuously.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "They're in orbit — continuously falling toward Earth while moving forward fast enough to keep missing it.",
            commonErrors: ["Saying 'no gravity'."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how gravity enables orbital motion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement: "Gravity=centripetal force.",
              },
            ],
            steps: [
              {
                reasoning: "Forward motion + gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gravity pulls toward centre.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Circular path maintained.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "An object's forward velocity combined with gravitational pull toward the centre creates a curved/orbital path — gravity acts as centripetal force.",
            commonErrors: ["Not mentioning velocity."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gravity and orbital motion in space.",
          parts: [
            { label: "a", prompt: "Gravity in space.", marks: 3 },
            { label: "b", prompt: "Orbital motion.", marks: 3 },
            { label: "c", prompt: "Weightlessness explained.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Space",
                statement: "Gravity exists; orbit=free fall; weightlessness.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gravity everywhere.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Weaker further away.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Forward+gravity=orbit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Centripetal force.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Falling around Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No normal reaction.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) gravity exists (b) orbit mechanics (c) free fall=weightless",
            commonErrors: ["In (c) saying no gravity."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What force keeps a satellite in orbit around the Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No force is needed" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Friction" },
              { id: "d", text: "Magnetism" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravity",
                statement: "Gravity provides the centripetal force for orbits.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F_g \\to \\text{centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Gravity",
            commonErrors: [
              "Thinking no force is needed — gravity constantly pulls the satellite inward.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Astronauts float inside the space station because",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "there is no gravity in space" },
              { id: "b", text: "air pushes them upwards" },
              { id: "c", text: "they are in continuous free fall" },
              { id: "d", text: "their mass becomes zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement: "Weightlessness = free fall around Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{free fall} \\to \\text{weightless}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** They are in continuous free fall",
            commonErrors: [
              "Saying there is no gravity — gravity is what keeps them in orbit.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q7",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The gravitational potential energy of a $70\\ \\text{kg}$ mass can be estimated using $\\text{GPE} = \\dfrac{GMm}{r}$ with $G = 6.67 \\times 10^{-11}\\ \\text{N m}^2\\text{/kg}^2$, $M = 6.0 \\times 10^{24}\\ \\text{kg}$ and $r = 6.4 \\times 10^{6}\\ \\text{m}$. Calculate the GPE.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["m", "70 kg"],
              ["M", "$6.0 \\times 10^{24}$ kg"],
              ["r", "$6.4 \\times 10^{6}$ m"],
              ["G", "$6.67 \\times 10^{-11}$ N m²/kg²"],
            ],
            {
              title: "GPE = GMm/r",
              caption: "Substitute all values, then evaluate.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "GPE", answer: 4.4e9, tolerance: 2e8, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "GPE",
                statement: "$\\text{GPE} = \\dfrac{GMm}{r}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values.",
                working:
                  "\\text{GPE} = \\frac{(6.67 \\times 10^{-11})(6.0 \\times 10^{24})(70)}{6.4 \\times 10^{6}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute numerator.",
                working: "= \\frac{2.8 \\times 10^{16}}{6.4 \\times 10^{6}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4.4 × 10⁹ J.",
                working: "\\approx 4.4 \\times 10^{9}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.4 \\times 10^{9}\\ \\text{J}$",
            commonErrors: [
              "Power-of-ten slips when multiplying the constants.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why there is no air resistance acting on satellites in space.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Space",
                statement: "No atmosphere → no air particles to exert drag.",
              },
            ],
            steps: [
              {
                reasoning: "Space has no atmosphere/air.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Air resistance needs particles to collide with — none exist, so only gravity acts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Space is a near-vacuum with no atmosphere, so there are no air particles for the satellite to push against; the only significant force is gravity.",
            commonErrors: [
              "Saying gravity also disappears — gravity still acts.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a use of artificial satellites orbiting the Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Measuring rainfall" },
              { id: "b", text: "Generating wind power" },
              { id: "c", text: "Producing sound waves" },
              { id: "d", text: "GPS and communications" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Satellites",
                statement: "Used for communications, GPS, weather, astronomy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{GPS},\\ \\text{comms}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** GPS and communications",
            commonErrors: [
              "Listing ground-based activities instead of orbital uses.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why gravity becomes weaker the further an object is from the Earth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravity",
                statement:
                  "Gravitational pull weakens with distance from the mass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravitational field spreads out over a larger volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Force/field strength decreases with increasing distance r.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude weaker pull at greater distance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The Earth's gravitational influence spreads over an increasingly large volume of space, so the gravitational field strength — and hence the pull on an object — decreases as distance from Earth increases.",
            commonErrors: [
              "Saying gravity disappears completely — it weakens but never reaches zero.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Escape velocity is",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the minimum speed needed to escape Earth's gravitational pull completely",
              },
              { id: "b", text: "the speed needed to orbit the Earth" },
              { id: "c", text: "the speed of light" },
              { id: "d", text: "the speed of sound in space" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Escape velocity",
                statement: "Minimum speed to escape a body's gravity.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v_{\\text{esc}} \\to \\text{escape}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** The minimum speed needed to escape Earth's gravitational pull completely",
            commonErrors: ["Confusing escape velocity with orbital speed."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why rockets need a very large initial speed to leave the Earth and enter space.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Escape",
                statement: "Must overcome gravity to reach space.",
              },
            ],
            steps: [
              {
                reasoning: "Earth's gravity pulls everything back down.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Kinetic energy must be enough to overcome gravitational pull.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If speed is too small the rocket falls back to Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Large thrust gives escape velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Earth's strong gravity pulls the rocket back towards the surface; the rocket needs kinetic energy greater than the gravitational potential energy well to escape, so it must be launched at or above escape velocity — if it is slower it simply falls back.",
            commonErrors: [
              "Saying rockets fly because air pushes them — space has no air.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A satellite of mass $500\\ \\text{kg}$ experiences $g = 9.0\\ \\text{N/kg}$ at its orbit. Calculate its weight there.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["mass m", "500 kg"],
              ["g at orbit", "9.0 N/kg"],
              ["weight W = mg", "$500 \\times 9.0$"],
            ],
            {
              title: "Weight in orbit",
              caption:
                "$W = mg$ still applies — weight is the gravitational force.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "weight", answer: 4500, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 500 × 9.0.",
                working: "W = 500 \\times 9.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4500 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4500 N",
            commonErrors: [
              "Claiming weight is zero in orbit — weight is reduced, not zero.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gravity acts",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "only on the Earth's surface" },
              { id: "b", text: "only on planets" },
              { id: "c", text: "only inside the atmosphere" },
              { id: "d", text: "everywhere in space" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gravity",
                statement: "Gravity acts everywhere, not just near Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{everywhere}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Everywhere in space",
            commonErrors: [
              "Thinking space is gravity-free — it is only free of air.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "An astronaut weighs $320\\ \\text{N}$ on the Moon where $g = 1.6\\ \\text{N/kg}$. Calculate her mass.",
          figure: labeledFigure({
            width: 400,
            height: 220,
            shapes: [
              {
                t: "circle",
                cx: 200,
                cy: 140,
                r: 70,
                fill: "url(#g-slate)",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 140,
                y1: 140,
                x2: 140,
                y2: 50,
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              { t: "path", d: "M 140 50 L 128 68 L 152 68 Z", fill: "#dc2626" },
              {
                t: "line",
                x1: 260,
                y1: 140,
                x2: 260,
                y2: 60,
                stroke: "#2563eb",
                strokeWidth: 3,
              },
              { t: "path", d: "M 260 60 L 248 78 L 272 78 Z", fill: "#2563eb" },
            ],
            labels: [
              {
                text: "Moon: W = 320 N, g = 1.6 N/kg",
                at: [140, 35],
                anchor: "middle",
              },
              { text: "Earth: W ≈ 9.8 × m", at: [260, 45], anchor: "middle" },
            ],
            caption: "$m = \\frac{W}{g}$ — mass is the same everywhere.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 200, unit: "kg" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "m = W/g." },
            ],
            steps: [
              {
                reasoning: "m = 320/1.6.",
                working: "m = \\frac{320}{1.6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "200 kg",
            commonErrors: ["Using g = 9.8 — the weight given is on the Moon."],
          },
        },
        {
          id: "olphys-u10-gravity-space-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what is meant by weightlessness and why it occurs for astronauts in orbit, including whether gravity is still acting on them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weightlessness",
                statement: "Orbiting objects are in continuous free fall.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Weightlessness = no normal reaction/support force felt.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Astronauts and station fall together around Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity still acts — it provides the centripetal force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude weightlessness ≠ zero gravity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weightlessness means the astronaut feels no supporting force; the astronaut and spacecraft are continuously falling around Earth together, so everything inside floats. Gravity is still acting strongly — it is what curves their path into an orbit.",
            commonErrors: [
              "Saying there is no gravity in orbit — gravity is essential for the orbit.",
            ],
          },
        },
        {
          id: "olphys-u10-gravity-space-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 60 kg astronaut orbits Earth where g = 9.8 N/kg. (a) Calculate her weight in orbit. (b) Explain why she feels weightless even though gravity is still acting on her.",
          figure: labeledFigure({
            width: 440,
            height: 240,
            shapes: [
              {
                t: "circle",
                cx: 220,
                cy: 120,
                r: 80,
                fill: "url(#g-blue)",
                stroke: "#1d4ed8",
                strokeWidth: 2,
              },
              { t: "circle", cx: 220, cy: 120, r: 14, fill: "#f59e0b" },
              {
                t: "line",
                x1: 220,
                y1: 120,
                x2: 296,
                y2: 90,
                stroke: "#dc2626",
                strokeWidth: 2.5,
                dashed: true,
              },
              {
                t: "line",
                x1: 296,
                y1: 90,
                x2: 322,
                y2: 60,
                stroke: "#16a34a",
                strokeWidth: 2.5,
              },
            ],
            labels: [
              { text: "Earth", at: [220, 125], anchor: "middle" },
              { text: "astronaut", at: [300, 75], anchor: "middle" },
              { text: "W = mg", at: [170, 60], target: [210, 100] },
              { text: "orbit", at: [330, 120], target: [300, 110] },
            ],
            caption:
              "The astronaut is in free fall — falling around Earth together with her spacecraft.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weight",
                statement: "W = mg.",
              },
              {
                kind: "principle",
                name: "Weightlessness",
                statement: "Orbiting objects are in continuous free fall.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "W = 60 × 9.8 = 588 N.",
                working: "W = 60 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The astronaut and spacecraft are continuously falling around Earth together, so there is no supporting (normal) force — she feels weightless.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity still acts and provides the centripetal force keeping her in orbit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 588 N (b) continuous free fall around Earth → no support force felt; gravity still acts as centripetal force",
            commonErrors: [
              "Saying weight is zero in orbit — weight is still ~588 N.",
              "Claiming gravity switches off in space.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u10-planets-notes",
      title: "Solar system and space — revision notes",
      summary: "Planets, orbits, gravity in space, weightlessness.",
      sections: [
        {
          heading: "Key facts",
          body: "Terrestrial inner, gas giants outer. Closer=shorter year. Gravity=centripetal force. Weightlessness=free fall orbit.",
        },
        {
          heading: "Exam technique",
          body: "- Inner planets: shorter years.\n- Orbit needs velocity+gravity.\n- Astronauts weightless but gravity exists.",
        },
      ],
    },
  ],
};
