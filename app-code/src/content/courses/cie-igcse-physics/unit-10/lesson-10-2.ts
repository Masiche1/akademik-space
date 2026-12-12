import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  geo,
  labeledFigure,
  processFigure,
  solarSystemFigure,
} from "../figures.ts";

/** Comet with tail pointing away from the Sun — reused in sections and questions. */
const cometFig = labeledFigure({
  width: 440,
  height: 260,
  shapes: [
    {
      t: "circle",
      cx: 60,
      cy: 200,
      r: 26,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 230,
      cy: 130,
      rx: 190,
      ry: 90,
      fill: "none",
      stroke: "#64748b",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 150,
      cy: 90,
      r: 10,
      fill: "url(#g-cyan)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 150 88 Q 110 60 60 55",
      stroke: "#93c5fd",
      strokeWidth: 8,
      fill: "none",
      opacity: 0.8,
    },
    {
      t: "path",
      d: "M 150 92 Q 100 112 55 120",
      stroke: "#e2e8f0",
      strokeWidth: 5,
      fill: "none",
      opacity: 0.8,
    },
  ],
  labels: [
    { text: "Sun", at: [60, 240], target: [60, 228] },
    { text: "icy nucleus", at: [150, 55], target: [150, 82] },
    {
      text: "dust and gas tail — points away from Sun",
      at: [215, 55],
      target: [115, 72],
    },
    { text: "long elliptical orbit", at: [385, 205], target: [355, 195] },
  ],
  caption:
    "A comet develops a tail of dust and gas pointing away from the Sun as it nears it.",
});

/** Satellite orbit: Earth at centre, forward velocity vs inward gravity. */
const orbitFig = geo({
  view: { x: [-5, 5], y: [-5, 5] },
  elements: [
    {
      t: "circle",
      center: [0, 0],
      r: 1.2,
      fill: "url(#g-blue)",
      label: "Earth",
    },
    { t: "circle", center: [0, 0], r: 4, dashed: true },
    { t: "point", at: [4, 0] },
    { t: "label", at: [4.4, 0.2], text: "satellite", offset: [0.3, 0] },
    { t: "segment", from: [4, 0], to: [4, 2.2], arrow: true },
    { t: "label", at: [4.2, 2.5], text: "forward velocity", offset: [0.2, 0] },
    { t: "segment", from: [4, 0], to: [1.6, 0], arrow: true },
    { t: "label", at: [2.7, 0.45], text: "gravity", offset: [0, 0.3] },
  ],
  caption: "A satellite in orbit is in continuous free fall around Earth.",
});

/** Orbital mechanics: gravity acts as the centripetal force. */
const orbitCentripetalFig = geo({
  view: { x: [-5, 5], y: [-5, 5] },
  elements: [
    {
      t: "circle",
      center: [0, 0],
      r: 1.2,
      fill: "url(#g-blue)",
      label: "Earth",
    },
    { t: "circle", center: [0, 0], r: 4, dashed: true },
    { t: "point", at: [4, 0] },
    { t: "label", at: [4.4, -0.4], text: "Moon/satellite", offset: [0.3, 0] },
    { t: "segment", from: [4, 0], to: [4, 2.2], arrow: true },
    { t: "label", at: [4.3, 2.5], text: "velocity v", offset: [0.2, 0] },
    { t: "segment", from: [4, 0], to: [1.6, 0], arrow: true },
    {
      t: "label",
      at: [2.7, -0.5],
      text: "gravity F — centripetal force",
      offset: [0, -0.4],
    },
  ],
  caption:
    "Forward velocity + gravitational pull toward the centre = circular orbit.",
});

/** ISS orbiting Earth — free fall means weightlessness. */
const issFig = labeledFigure({
  width: 440,
  height: 260,
  shapes: [
    {
      t: "circle",
      cx: 220,
      cy: 200,
      r: 42,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    {
      t: "ellipse",
      cx: 220,
      cy: 118,
      rx: 170,
      ry: 58,
      fill: "none",
      stroke: "#64748b",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 205,
      y: 110,
      w: 30,
      h: 12,
      rx: 3,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 235,
      y1: 116,
      x2: 258,
      y2: 116,
      stroke: "#334155",
      strokeWidth: 2,
    },
  ],
  labels: [
    { text: "Earth", at: [220, 258], target: [220, 244] },
    { text: "ISS orbiting ~400 km up", at: [60, 60], target: [212, 112] },
    {
      text: "station + astronauts fall together → weightless",
      at: [390, 60],
      target: [248, 118],
    },
  ],
  caption:
    "Astronauts float because the station and its crew are in free fall around Earth together.",
});

/** Geostationary satellite stays above the same equatorial point. */
const geoSatFig = geo({
  view: { x: [-5, 5], y: [-5, 5] },
  elements: [
    {
      t: "circle",
      center: [0, 0],
      r: 1.4,
      fill: "url(#g-blue)",
      label: "Earth",
    },
    { t: "segment", from: [-1.8, 0], to: [1.8, 0], dashed: true },
    { t: "label", at: [0, -0.6], text: "equator", offset: [0.2, 0] },
    { t: "circle", center: [0, 0], r: 4, dashed: true },
    { t: "point", at: [0, 4] },
    {
      t: "label",
      at: [0.7, 4.3],
      text: "satellite — always above same point",
      offset: [0.2, 0],
    },
    { t: "segment", from: [0, 4], to: [0, 5.6], arrow: true },
    { t: "label", at: [0.4, 5.9], text: "period = 24 h", offset: [0.2, 0] },
  ],
  caption:
    "A geostationary satellite orbits once every 24 h above the equator, so it appears fixed in the sky.",
});

export const lessonp102: Lesson = {
  id: "ciep-u10-lesson-10-2",
  code: "10-2",
  title: "The Solar System",
  goal: "I CAN describe planets, orbits and solar system structure.",
  standards: ["0655 10.2"],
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
      id: "ciep-u10-planets",
      title: "Planets and solar system",
      skill: "Describe planets, their characteristics and orbital properties.",
      lesson: {
        sections: [
          {
            heading: "Planet types",
            figure: acctTable(
              ["Group", "Planets", "Composition", "Typical density"],
              [
                [
                  "Terrestrial (inner)",
                  "Mercury, Venus, Earth, Mars",
                  "Rocky — silicate and metal",
                  "High",
                ],
                [
                  "Gas giants (outer)",
                  "Jupiter, Saturn",
                  "Hydrogen and helium gas",
                  "Low",
                ],
                [
                  "Ice giants (outer)",
                  "Uranus, Neptune",
                  "Water, ammonia and methane ices",
                  "Low",
                ],
              ],
              {
                caption:
                  "Planets split into rocky terrestrial inner worlds and large low-density outer giants.",
              },
            ),
            body: "- **Terrestrial** (inner): Mercury, Venus, Earth, Mars — rocky, small, dense\n- **Gas giants** (outer): Jupiter, Saturn — hydrogen/helium, large\n- **Ice giants**: Uranus, Neptune — water/ammonia ices",
          },
          {
            heading: "Orbital properties",
            figure: solarSystemFigure({
              caption:
                "Planets closer to the Sun have smaller orbits and shorter years.",
            }),
            body: "- Closer to Sun → shorter year, faster orbit\n- Earth: 365.25 days, 1 AU from Sun\n- Mercury: 88 days; Neptune: 165 years",
          },
          {
            heading: "Other bodies",
            figure: cometFig,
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
          figure: geo({
            view: { x: [-5, 5], y: [-5, 5] },
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 0.9,
                fill: "url(#g-amber)",
                label: "Sun",
              },
              { t: "circle", center: [0, 0], r: 1.8, dashed: true },
              { t: "circle", center: [0, 0], r: 3.4, dashed: true },
              { t: "point", at: [1.8, 0] },
              {
                t: "label",
                at: [1.8, -0.7],
                text: "Mercury — 88 days",
                offset: [0.2, 0],
              },
              { t: "point", at: [3.4, 0] },
              {
                t: "label",
                at: [3.4, 0.8],
                text: "Neptune — 165 years",
                offset: [0.2, 0],
              },
            ],
            caption:
              "Mercury's small orbit gives it the shortest year in the solar system.",
          }),
          solution: "Mercury — closest to Sun, shortest orbit (88 days).",
        },
      },
      questions: [
        {
          id: "ciep-u10-planets-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which are the terrestrial planets?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All planets" },
              { id: "b", text: "Jupiter, Saturn" },
              { id: "c", text: "Mercury, Venus, Earth, Mars" },
              { id: "d", text: "Uranus, Neptune" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Mercury, Venus, Earth, Mars",
            commonErrors: ["Including gas giants."],
          },
        },
        {
          id: "ciep-u10-planets-q2",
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
          id: "ciep-u10-planets-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why inner planets have shorter years than outer planets.",
          figure: solarSystemFigure({
            caption:
              "Inner planets orbit closer to the Sun — smaller orbit, shorter year.",
          }),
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
          id: "ciep-u10-planets-q4",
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
          id: "ciep-u10-planets-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which planet is the largest in the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neptune" },
              { id: "b", text: "Earth" },
              { id: "c", text: "Saturn" },
              { id: "d", text: "Jupiter" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Planets",
                statement: "Jupiter is largest.",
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
            finalAnswer: "**(d)** Jupiter",
            commonErrors: ["Saturn is second largest."],
          },
        },
        {
          id: "ciep-u10-planets-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Mercury takes 88 Earth days to orbit the Sun and Earth takes 365 days. How many times does Mercury orbit the Sun in one Earth year? Give your answer to 2 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Orbits", answer: 4.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Orbital period",
                statement: "Ratio of periods.",
              },
            ],
            steps: [
              {
                reasoning: "365 / 88 ≈ 4.15.",
                working: "\\frac{365}{88} = 4.15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ 4.1 orbits to 2 s.f.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.1 orbits",
            commonErrors: ["Inverting the ratio to get 0.24."],
          },
        },
        {
          id: "ciep-u10-planets-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Where is the asteroid belt located?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Between Venus and Earth" },
              { id: "b", text: "Beyond Neptune" },
              { id: "c", text: "Between Earth and Mars" },
              { id: "d", text: "Between Mars and Jupiter" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Between Mars and Jupiter",
            commonErrors: ["Thinking it lies between Earth and Mars."],
          },
        },
        {
          id: "ciep-u10-planets-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a comet?",
          figure: cometFig,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Comet",
                statement: "Icy body; tail near Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Icy body of rock, dust and frozen gases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Develops a tail when near the Sun (e.g. Halley's comet).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An icy body of rock, dust and frozen gases that develops a tail when it approaches the Sun.",
            commonErrors: [
              "Describing a comet as a rocky asteroid without ice.",
            ],
          },
        },
        {
          id: "ciep-u10-planets-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which planet is classified as an ice giant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth" },
              { id: "b", text: "Uranus" },
              { id: "c", text: "Saturn" },
              { id: "d", text: "Jupiter" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ice giants",
                statement: "Uranus and Neptune.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Uranus}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Uranus",
            commonErrors: [
              "Jupiter and Saturn are gas giants, not ice giants.",
            ],
          },
        },
        {
          id: "ciep-u10-planets-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Venus orbits about 0.7 AU from the Sun. Given $1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$, calculate Venus's distance from the Sun in metres.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 105000000000, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "$d = \\text{AU} \\times 1.5 \\times 10^{11}$",
              },
            ],
            steps: [
              {
                reasoning: "0.7 × 1.5×10¹¹.",
                working:
                  "0.7 \\times 1.5 \\times 10^{11} = 1.05 \\times 10^{11}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Distance = 1.05×10¹¹ m.", marks: 1, markCode: "M" },
              {
                reasoning: "State answer with correct unit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.05 \\times 10^{11}$ m",
            commonErrors: ["Multiplying by 1.5×10¹² instead of 10¹¹."],
          },
        },
        {
          id: "ciep-u10-planets-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas giant planets have very low densities compared with terrestrial planets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas giants",
                statement: "Mostly hydrogen/helium gas; huge volume.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gas giants are composed mainly of light gases (hydrogen, helium).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They have enormous volumes compared with their mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Density = mass/volume, so large volume gives low density.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Terrestrial planets are small rocky bodies → higher density.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas giants are made of light gases and have huge volumes, so their mass per unit volume (density) is low; terrestrial planets are small and rocky, giving higher density.",
            commonErrors: [
              "Saying gas giants are 'empty' — they contain vast amounts of gas.",
            ],
          },
        },
        {
          id: "ciep-u10-planets-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A moon is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A small planet" },
              { id: "b", text: "A comet" },
              { id: "c", text: "A natural satellite orbiting a planet" },
              { id: "d", text: "A star" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Moon",
                statement: "Natural satellite of a planet.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{natural satellite}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A natural satellite orbiting a planet",
            commonErrors: ["Confusing moons with dwarf planets."],
          },
        },
        {
          id: "ciep-u10-planets-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "A spacecraft travels at a steady 7.8 km/s and must cover a distance of 150 000 km to reach a space station. Calculate the journey time in seconds.",
          response: {
            type: "numeric",
            parts: [{ label: "Time", answer: 19231, tolerance: 5, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "$t = \\dfrac{d}{v}$",
              },
            ],
            steps: [
              {
                reasoning: "t = 150000 / 7.8.",
                working: "\\frac{150000}{7.8} = 19230.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Time ≈ 19231 s.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Accept answers in seconds or converted to hours (~5.3 h).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19231 s (5.3 hours)",
            commonErrors: [
              "Not converting km to m — units already match here, so no conversion needed.",
            ],
          },
        },
        {
          id: "ciep-u10-planets-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which planet is known to have the greatest number of moons?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mars" },
              { id: "b", text: "Earth" },
              { id: "c", text: "Jupiter" },
              { id: "d", text: "Mercury" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Moons",
                statement: "Jupiter has 90+ confirmed moons.",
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
            finalAnswer: "**(c)** Jupiter",
            commonErrors: ["Earth has only one moon."],
          },
        },
        {
          id: "ciep-u10-planets-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the relationship between a planet's distance from the Sun and the length of its year.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbits",
                statement: "Farther planets orbit more slowly → longer years.",
              },
            ],
            steps: [
              {
                reasoning: "Outer planets have larger orbits to complete.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity from the Sun is weaker further away, so orbital speed is lower.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Lower speed over a longer path → longer orbital period (year).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: distance and year length increase together (e.g. Mercury 88 days, Neptune 165 years).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Planets farther from the Sun have larger orbits and weaker solar gravity, so they move more slowly and take longer to complete an orbit — a longer year.",
            commonErrors: [
              "Only mentioning larger orbit without weaker gravity/lower speed.",
            ],
          },
        },
        {
          id: "ciep-u10-planets-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 0.5 AU to metres. ($1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 75000000000, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "Multiply AU by 1.5×10¹¹ m.",
              },
            ],
            steps: [
              {
                reasoning: "0.5 × 1.5×10¹¹ = 7.5×10¹⁰.",
                working:
                  "0.5 \\times 1.5 \\times 10^{11} = 7.5 \\times 10^{10}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Distance is 7.5×10¹⁰ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$7.5 \\times 10^{10}$ m",
            commonErrors: ["Answering 5×10¹⁰ by dropping the 1.5 factor."],
          },
        },
      ],
    },
    {
      id: "ciep-u10-gravity-space",
      title: "Gravity and space",
      skill: "Explain gravity in space and orbital motion.",
      lesson: {
        sections: [
          {
            heading: "Gravity in space",
            figure: orbitFig,
            body: "Gravity acts everywhere — holds planets in orbit, keeps Moon orbiting Earth.\n\n- No atmosphere in space → no air resistance\n- Objects in orbit are in free fall\n- Weightlessness = falling around Earth",
          },
          {
            heading: "Orbital motion",
            figure: orbitCentripetalFig,
            body: "Planet's forward motion + gravity toward Sun = circular orbit.\n\n- Gravity provides centripetal force\n- Faster orbit → shorter period\n- Escape velocity needed to leave gravity",
          },
          {
            heading: "Space exploration",
            figure: processFigure(
              [
                {
                  title: "Launch",
                  subtitle: "rocket thrust overcomes gravity",
                },
                {
                  title: "Achieve orbit",
                  subtitle: "forward motion + gravity balance",
                },
                {
                  title: "Applications",
                  subtitle: "communications, GPS, weather, astronomy",
                },
              ],
              {
                layout: "row",
                caption: "From launch to a working satellite in orbit.",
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
          figure: issFig,
          solution:
            "They're in orbit — continuously falling around Earth, appearing weightless.",
        },
      },
      questions: [
        {
          id: "ciep-u10-gravity-space-q1",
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
          id: "ciep-u10-gravity-space-q2",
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
          id: "ciep-u10-gravity-space-q3",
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
          id: "ciep-u10-gravity-space-q4",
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
          id: "ciep-u10-gravity-space-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The minimum speed an object must reach to completely escape a planet's gravitational pull is called the…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "escape velocity" },
              { id: "b", text: "free-fall speed" },
              { id: "c", text: "terminal velocity" },
              { id: "d", text: "orbital velocity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Escape velocity",
                statement: "Minimum speed to leave gravitational field.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v_{\\text{escape}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** escape velocity",
            commonErrors: [
              "Confusing with orbital velocity, which keeps an object in orbit.",
            ],
          },
        },
        {
          id: "ciep-u10-gravity-space-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A satellite orbits Earth at a steady speed of $7.5\\ \\text{km/s}$ and travels a total distance of $45\\ 000\\ \\text{km}$ along its circular orbit. Calculate the time for one complete orbit, giving your answer in hours.",
          response: {
            type: "numeric",
            parts: [
              { label: "Time", answer: 1.67, unit: "h", tolerance: 0.02 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "$t = \\dfrac{d}{v}$",
              },
            ],
            steps: [
              {
                reasoning: "t = 45000 / 7.5.",
                working: "\\frac{45000}{7.5} = 6000\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert seconds to hours: 6000 / 3600.",
                working: "\\frac{6000}{3600}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "≈ 1.67 h (accept 6000 s).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6000 s ≈ 1.7 h",
            commonErrors: ["Forgetting to convert seconds to hours."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To stay in orbit around Earth, a satellite needs…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "friction with the atmosphere" },
              { id: "b", text: "zero gravity" },
              { id: "c", text: "a constant upward thrust" },
              { id: "d", text: "forward motion and the pull of gravity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement: "Forward velocity + gravity = circular path.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v + F_g \\to \\text{orbit}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** forward motion and the pull of gravity",
            commonErrors: [
              "Thinking orbits need engines thrusting continuously.",
            ],
          },
        },
        {
          id: "ciep-u10-gravity-space-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what is meant by escape velocity and why a rocket needs a very high speed to leave Earth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Escape velocity",
                statement:
                  "Speed needed to overcome gravitational attraction permanently.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Escape velocity = minimum speed for object to escape gravity without further propulsion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Must have enough kinetic energy to overcome gravitational potential energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If speed is too low the object falls back to Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Earth's escape velocity is about $11\\ \\text{km/s}$ — very high.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Escape velocity is the minimum speed needed for an object to break free from a body's gravitational pull; the rocket needs enough kinetic energy to overcome gravitational potential energy, otherwise it falls back.",
            commonErrors: [
              "Saying the rocket must reach 'zero gravity' to escape.",
            ],
          },
        },
        {
          id: "ciep-u10-gravity-space-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A satellite of mass $200\\ \\text{kg}$ is at a distance of $7.0 \\times 10^{6}\\ \\text{m}$ from the centre of the Earth. Given $G = 6.7 \\times 10^{-11}\\ \\text{N m}^2\\text{kg}^{-2}$ and mass of Earth $= 6.0 \\times 10^{24}\\ \\text{kg}$, calculate its gravitational potential energy.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "GPE",
                answer: 11500000000,
                unit: "J",
                tolerance: 50000000,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gravitational PE",
                statement: "$GPE = \\dfrac{GMm}{r}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values.",
                working:
                  "GPE = \\frac{(6.7 \\times 10^{-11})(6.0 \\times 10^{24})(200)}{7.0 \\times 10^{6}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "GPE = $1.15 \\times 10^{10}$ J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer with unit J.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.15 \\times 10^{10}$ J",
            commonErrors: [
              "Forgetting to square nothing — check exponent arithmetic carefully.",
            ],
          },
        },
        {
          id: "ciep-u10-gravity-space-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is NOT a use of satellites?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Telephone and internet communications" },
              { id: "b", text: "Weather forecasting" },
              { id: "c", text: "Generating electricity by burning coal" },
              { id: "d", text: "GPS navigation" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Satellites",
                statement: "Communications, GPS, weather, astronomy.",
              },
            ],
            steps: [
              {
                reasoning: "Burning coal is not a satellite use.",
                working: "\\text{coal} \\to \\text{power station}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Generating electricity by burning coal",
            commonErrors: ["Choosing a legitimate satellite use."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why astronauts inside an orbiting space station are weightless even though Earth's gravity is still acting on them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weightlessness",
                statement:
                  "Free fall — no reaction force, gravity still present.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity still acts on the astronauts and station.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity provides the centripetal force keeping them in orbit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Astronauts and station fall around Earth at the same rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No reaction/normal force is felt — apparent weight is zero.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gravity still acts and provides the centripetal force for the orbit, but the astronauts and station fall together at the same rate, so no reaction force acts on them — they feel weightless.",
            commonErrors: ["Claiming there is 'no gravity' in orbit."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "A communications satellite stays above the same point on Earth's equator. Its orbital radius is $4.2 \\times 10^{7}\\ \\text{m}$ from the centre of the Earth and its orbital speed is $3.1\\ \\text{km/s}$. Calculate the time for one complete orbit, giving your answer in hours.",
          response: {
            type: "numeric",
            parts: [
              { label: "Period", answer: 23.6, unit: "h", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circular orbit",
                statement: "$T = \\dfrac{2\\pi r}{v}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Circumference = $2\\pi r = 2\\pi \\times 4.2 \\times 10^{7}$.",
                working:
                  "2 \\pi \\times 4.2 \\times 10^{7} = 2.64 \\times 10^{8}\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "t = d/v = $2.64 \\times 10^{8} / 3100$.",
                working:
                  "\\frac{2.64 \\times 10^{8}}{3100} = 8.51 \\times 10^{4}\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to hours: $8.51 \\times 10^{4} / 3600$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ 23.6 h (one day).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "≈ 23.6 h",
            commonErrors: ["Using radius instead of circumference."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is currently travelling in orbit around the Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A dropped stone" },
              { id: "b", text: "A ball thrown upwards" },
              { id: "c", text: "An airplane in level flight" },
              { id: "d", text: "The International Space Station" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Orbit",
                statement: "Continuous free fall around Earth.",
              },
            ],
            steps: [
              {
                reasoning: "The ISS is in orbit.",
                working: "\\text{ISS} \\to \\text{orbit}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The International Space Station",
            commonErrors: ["Thinking any object moving fast is orbiting."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A geostationary satellite appears to stay fixed in the sky because it…",
          figure: geoSatFig,
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "orbits Earth once every 24 hours above the equator",
              },
              { id: "b", text: "has no gravity acting on it" },
              { id: "c", text: "moves at the speed of light" },
              { id: "d", text: "is outside Earth's gravitational field" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Geostationary orbit",
                statement: "Period = 24 h, above equator.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T = 24\\ \\text{h},\\ \\text{equator}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** orbits Earth once every 24 hours above the equator",
            commonErrors: ["Forgetting it must be above the equator."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does a satellite not fall straight down to Earth while in orbit?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Its forward motion means gravity only curves its path into an orbit",
              },
              { id: "b", text: "Air resistance pushes it upwards" },
              { id: "c", text: "There is no gravity acting on it" },
              { id: "d", text: "The satellite is too far away for gravity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement:
                  "Velocity + gravity = curved path, never reaching surface.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v_{\\text{forward}} + F_g",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Its forward motion means gravity only curves its path into an orbit",
            commonErrors: ["Claiming gravity is absent in orbit."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Escape velocity from Earth is $11.2\\ \\text{km/s}$ and from the Moon is $2.4\\ \\text{km/s}$. How many times greater is Earth's escape velocity than the Moon's? Give your answer to 2 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Ratio", answer: 4.7, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Escape velocity",
                statement: "Ratio of escape velocities.",
              },
            ],
            steps: [
              {
                reasoning: "11.2 / 2.4.",
                working: "\\frac{11.2}{2.4} = 4.67",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ 4.7 to 2 s.f.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.7",
            commonErrors: ["Inverting the ratio to get 0.21."],
          },
        },
        {
          id: "ciep-u10-gravity-space-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows a projectile launched from Earth's surface at three different speeds. (a) Identify which path is an orbit and explain why the projectile keeps circling Earth. (b) Explain why the slowest path returns to Earth. (c) State the condition needed for the fastest path to escape Earth's gravity.",
          figure: geo({
            view: { x: [-6, 7], y: [-12, 8] },
            elements: [
              { t: "circle", center: [0, -6], r: 5, fill: "url(#g-blue)" },
              { t: "label", at: [0, -6], text: "Earth", offset: [0, 0] },
              { t: "point", at: [0, -1] },
              { t: "label", at: [-0.9, -0.9], text: "launch", offset: [0, 0] },
              { t: "segment", from: [0, -1], to: [1.3, 0.4], arrow: true },
              {
                t: "label",
                at: [1.5, 0.6],
                text: "slow throw",
                offset: [0.2, 0],
              },
              { t: "segment", from: [0, -1], to: [2.4, 2.2], arrow: true },
              {
                t: "label",
                at: [2.7, 2.5],
                text: "orbital speed",
                offset: [0.2, 0],
              },
              { t: "segment", from: [0, -1], to: [3.6, 4.6], arrow: true },
              {
                t: "label",
                at: [3.9, 4.9],
                text: "escape speed",
                offset: [0.2, 0],
              },
              {
                t: "curve",
                points: [
                  [0.3, -0.3],
                  [1.2, 0.3],
                  [2.2, -0.6],
                  [3, -2],
                ],
                dashed: true,
              },
              {
                t: "curve",
                points: [
                  [0, -1],
                  [2.5, -1.7],
                  [4.3, -3.5],
                  [5, -6],
                  [4.7, -7.7],
                ],
                dashed: true,
                arrow: true,
              },
              {
                t: "curve",
                points: [
                  [0.4, 0.2],
                  [1.5, 2.5],
                  [3, 5],
                  [4.6, 7.6],
                ],
                arrow: true,
              },
            ],
            caption:
              "Launch speed decides the path: too slow → falls back; orbital speed → circles Earth; escape speed → leaves.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Identify the orbital path and explain it.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the slowest path returns.",
              marks: 1,
            },
            { label: "c", prompt: "State the escape condition.", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital motion",
                statement:
                  "Speed at launch sets the trajectory; gravity curves every path.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The middle-speed path is the orbit: forward velocity plus gravity curves the path into a closed circle around Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Gravity alone curves the path but never lets it reach the surface — continuous free fall.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Too little speed: gravity pulls it down before it can circle Earth, so it lands back on the surface.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Speed must reach escape velocity (~11 km/s for Earth) so kinetic energy exceeds gravitational potential energy.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) middle path — forward motion + gravity = circular orbit (b) too slow, gravity pulls it back to the surface (c) speed ≥ escape velocity (~11 km/s)",
            commonErrors: ["Saying the orbital path needs continuous thrust."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u10-planets-notes",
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
