import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  eclipseFigure,
  galaxyFigure,
  geo,
  graphFigure,
  labeledFigure,
  processFigure,
  solarSystemFigure,
  starFigure,
} from "../figures.ts";

export const lessonp101: Lesson = {
  id: "ciep-u10-lesson-10-1",
  code: "10-1",
  title: "Space and the Universe",
  goal: "I CAN describe the solar system, stars and the expanding universe.",
  standards: ["0655 10.1", "0655 10.2"],
  vocabulary: [
    {
      term: "Solar system",
      definition: "Sun + 8 planets + moons, asteroids, comets.",
    },
    {
      term: "Planet",
      definition: "Large body orbiting a star; cleared its orbit.",
    },
    {
      term: "Star",
      definition: "Luminous sphere of gas producing energy by fusion.",
    },
    {
      term: "Galaxy",
      definition: "Huge group of stars, gas and dust (e.g. Milky Way).",
    },
    {
      term: "Red shift",
      definition:
        "Wavelengths stretched as objects move away — evidence of expansion.",
    },
    {
      term: "Big Bang",
      definition:
        "Theory that universe began ~13.8 billion years ago from expansion.",
    },
    {
      term: "Solar eclipse",
      definition: "Moon blocks Sun's light from Earth.",
    },
    { term: "Lunar eclipse", definition: "Earth's shadow falls on Moon." },
  ],
  concepts: [
    {
      id: "ciep-u10-solar-system",
      title: "The solar system",
      skill:
        "Describe planets, orbits, eclipses and the structure of the solar system.",
      lesson: {
        sections: [
          {
            heading: "Solar system",
            figure: solarSystemFigure({
              caption:
                "The Sun at the centre with eight planets in order — inner terrestrial planets, outer gas giants.",
            }),
            body: "Sun at centre; 8 planets orbit (Mercury→Neptune). Terrestrial (rocky, small, dense): Mercury, Venus, Earth, Mars. Gas giants (large, low density): Jupiter, Saturn, Uranus, Neptune. Asteroid belt between Mars/Jupiter; comets beyond.",
          },
          {
            heading: "Planet facts",
            figure: acctTable(
              [
                "Feature",
                "Terrestrial (Mercury–Mars)",
                "Gas giants (Jupiter–Neptune)",
              ],
              [
                [
                  "Composition",
                  "Rocky (silicate + metal)",
                  "Hydrogen/helium gas and ice",
                ],
                ["Size", "Small", "Very large"],
                ["Density", "High", "Low"],
                ["Distance from Sun", "Inner orbits", "Outer orbits"],
              ],
              {
                caption:
                  "The four inner planets are terrestrial; the four outer are gas/ice giants.",
              },
            ),
            body: "- Closer to Sun → shorter year, hotter.\n- Larger planets → stronger gravity.\n- Moons orbit planets; Earth has 1, Jupiter 90+.\n- Earth: only known life; liquid water, atmosphere.",
          },
          {
            heading: "Eclipses",
            figure: eclipseFigure({
              type: "solar",
              caption:
                "Solar eclipse: the Moon passes between Sun and Earth and its shadow falls on Earth.",
            }),
            body: "**Solar**: Moon between Sun and Earth → shadow on Earth.\n**Lunar**: Earth between Sun and Moon → Earth's shadow on Moon (red 'blood moon').",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why do inner planets have shorter years than outer planets?",
          figure: geo({
            view: { x: [-5, 5], y: [-5, 5] },
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 1,
                fill: "url(#g-amber)",
                label: "Sun",
              },
              { t: "circle", center: [0, 0], r: 2.4, dashed: true },
              { t: "circle", center: [0, 0], r: 4, dashed: true },
              { t: "point", at: [2.4, 0] },
              {
                t: "label",
                at: [2.4, 0.6],
                text: "inner planet",
                offset: [0.2, 0],
              },
              { t: "point", at: [4, 0] },
              {
                t: "label",
                at: [4, -0.7],
                text: "outer planet",
                offset: [0.2, 0],
              },
              {
                t: "label",
                at: [0, -5.2],
                text: "smaller orbit → shorter year",
                offset: [0, 0],
              },
            ],
            caption:
              "Inner planets travel a shorter path around the Sun each year.",
          }),
          solution:
            "They orbit closer to the Sun — smaller orbit circumference → shorter orbital period.",
        },
      },
      questions: [
        {
          id: "ciep-u10-solar-system-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is at the centre of the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The Sun" },
              { id: "b", text: "Jupiter" },
              { id: "c", text: "Earth" },
              { id: "d", text: "The Moon" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solar system",
                statement: "Sun at centre.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Sun}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The Sun",
            commonErrors: ["Geocentric thinking."],
          },
        },
        {
          id: "ciep-u10-solar-system-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish terrestrial planets from gas giants.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Planets",
                statement:
                  "Terrestrial: rocky small; gas giants: large gas/ice.",
              },
            ],
            steps: [
              { reasoning: "Terrestrial features.", marks: 1, markCode: "M" },
              { reasoning: "Gas giant features.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Terrestrial planets are small, rocky and dense (Mercury-Mars); gas giants are large, low-density gas/ice giants (Jupiter-Neptune).",
            commonErrors: ["Saying 'biggest = terrestrial' — reversed."],
          },
        },
        {
          id: "ciep-u10-solar-system-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a solar and lunar eclipse.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eclipses",
                statement: "Solar: Moon blocks Sun; lunar: Earth blocks Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Solar eclipse alignment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moon between Sun and Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lunar: Earth between Sun and Moon.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude difference.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Solar eclipse: Moon passes between Sun and Earth, casting shadow on Earth. Lunar eclipse: Earth passes between Sun and Moon, Earth's shadow falls on Moon.",
            commonErrors: ["Swapping which body is in middle."],
          },
        },
        {
          id: "ciep-u10-solar-system-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the solar system and the characteristics of planets.",
          parts: [
            { label: "a", prompt: "Describe the structure.", marks: 3 },
            {
              label: "b",
              prompt: "Compare terrestrial and gas giant planets.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why inner planets have shorter years.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solar system",
                statement:
                  "Sun+8 planets; terrestrial inner, gas giants outer.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sun centre, planets orbit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "8 planets + asteroid belt.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Terrestrial: rocky small dense.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Gas giants: large low density.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Inner = smaller orbits.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Shorter path → shorter year.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Sun+8 planets (b) rocky vs gas giants (c) smaller orbit→shorter year",
            commonErrors: [
              "In (c) saying 'closer = faster spin' — it's orbital period.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which planet is closest to the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Venus" },
              { id: "b", text: "Mercury" },
              { id: "c", text: "Earth" },
              { id: "d", text: "Mars" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solar system",
                statement: "Mercury innermost planet.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Mercury}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Mercury",
            commonErrors: ["Venus is second closest."],
          },
        },
        {
          id: "ciep-u10-solar-system-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Earth orbits the Sun at an average speed of 30 km/s. Calculate the distance travelled by Earth in one hour.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 108000, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "$d = v \\times t$",
              },
            ],
            steps: [
              {
                reasoning: "Convert 1 hour to seconds.",
                working: "1 \\times 3600 = 3600 \\text{ s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "d = vt = 30 × 3600.",
                working: "30 \\times 3600 = 108000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Distance is 108000 km.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "108000 km",
            commonErrors: ["Forgetting to convert hours to seconds."],
          },
        },
        {
          id: "ciep-u10-solar-system-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which planet has the longest year (orbital period)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mercury" },
              { id: "b", text: "Neptune" },
              { id: "c", text: "Mars" },
              { id: "d", text: "Venus" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Orbits",
                statement: "Farthest planet = longest year.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Neptune} \\approx 165 \\text{ years}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Neptune",
            commonErrors: ["Choosing Mercury — it has the shortest year."],
          },
        },
        {
          id: "ciep-u10-solar-system-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the asteroid belt?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Asteroid belt",
                statement: "Rocky bodies between Mars and Jupiter.",
              },
            ],
            steps: [
              {
                reasoning: "Region between Mars and Jupiter.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Contains many rocky asteroids.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A region of the solar system between the orbits of Mars and Jupiter containing many rocky asteroids.",
            commonErrors: [
              "Placing it beyond Neptune — that is where comets are found.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During a lunar eclipse, which body lies between the Sun and the Moon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Jupiter" },
              { id: "b", text: "The Moon" },
              { id: "c", text: "Earth" },
              { id: "d", text: "Mars" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Lunar eclipse",
                statement: "Earth between Sun and Moon.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Earth}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Earth",
            commonErrors: [
              "Confusing with solar eclipse where the Moon is in the middle.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Sunlight takes about 500 seconds to travel the 1 AU distance from the Sun to Earth. Calculate the speed of light, giving your answer in scientific notation. ($1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Speed of light", answer: 300000000, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "$v = \\dfrac{d}{t}$",
              },
            ],
            steps: [
              {
                reasoning: "v = d/t = 1.5×10¹¹ / 500.",
                working: "\\frac{1.5 \\times 10^{11}}{500}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 3×10⁸ m/s.",
                working: "3 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed of light is 3×10⁸ m/s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3 \\times 10^{8}$ m/s",
            commonErrors: [
              "Dividing time by distance instead of distance by time.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student claims that a solar eclipse should be visible from Earth every time the Moon passes between the Sun and Earth. Explain why solar eclipses do not occur every month.",
          figure: eclipseFigure({
            type: "solar",
            caption:
              "Eclipse needs near-perfect alignment of Sun, Moon and Earth.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eclipses",
                statement: "Moon's orbit is tilted, so alignments are rare.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The Moon's orbit around Earth is tilted relative to Earth's orbit around the Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Most months the Moon passes above or below the Sun–Earth line.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A solar eclipse needs a near-perfect three-body alignment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: eclipses occur only occasionally, not monthly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The Moon's orbit is tilted, so it usually passes above or below the Sun–Earth line; a solar eclipse requires a rare near-perfect alignment.",
            commonErrors: [
              "Saying the Moon's orbit is circular — it is elliptical and tilted.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which planet is famous for its prominent ring system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Saturn" },
              { id: "b", text: "Mercury" },
              { id: "c", text: "Mars" },
              { id: "d", text: "Venus" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Planets",
                statement: "Saturn has rings.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Saturn}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Saturn",
            commonErrors: [
              "All gas giants have rings, but Saturn's are most prominent.",
            ],
          },
        },
        {
          id: "ciep-u10-solar-system-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The Moon takes about 27.3 days to orbit Earth. Convert this orbital period into hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Period", answer: 655.2, unit: "hours" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "1 day = 24 hours.",
              },
            ],
            steps: [
              {
                reasoning: "27.3 × 24.",
                working: "27.3 \\times 24 = 655.2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Period is 655.2 hours.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "655.2 hours",
            commonErrors: ["Multiplying by 60 instead of 24."],
          },
        },
        {
          id: "ciep-u10-solar-system-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does the Moon have no atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is too far from the Sun" },
              { id: "b", text: "Its gravity is too weak to hold gases" },
              { id: "c", text: "It has no wind" },
              { id: "d", text: "It is too cold" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravity",
                statement: "Weak gravity cannot retain atmosphere.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{weak gravity}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Its gravity is too weak to hold gases",
            commonErrors: ["Temperature is not the main reason gases escape."],
          },
        },
        {
          id: "ciep-u10-solar-system-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the inner planets of the solar system are generally hotter than the outer planets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solar heating",
                statement: "Closer to Sun → more radiation received.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solar radiation spreads out over a larger area further from the Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inner planets receive more energy per unit area → hotter surfaces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Exception: Venus is hotter than Mercury due to its thick greenhouse atmosphere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclusion: distance from Sun is the main factor.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Inner planets are closer to the Sun so receive more solar energy per unit area; Venus is an exception because its thick greenhouse atmosphere traps heat.",
            commonErrors: ["Ignoring the Venus exception."],
          },
        },
        {
          id: "ciep-u10-solar-system-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A spacecraft travels at a constant speed of 8 km/s towards the Moon, which is 384 000 km away. Calculate the time taken to reach the Moon.",
          response: {
            type: "numeric",
            parts: [{ label: "Time", answer: 48000, unit: "s" }],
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
                reasoning: "t = 384000 / 8.",
                working: "\\frac{384000}{8} = 48000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Time = 48000 s.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "State answer in seconds (or convert to hours: 13.3 h).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "48000 s (13.3 hours)",
            commonErrors: [
              "Answering in hours without converting the speed units.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u10-universe",
      title: "Stars and the expanding universe",
      skill:
        "Describe stars, galaxies and evidence for the expanding universe.",
      lesson: {
        sections: [
          {
            heading: "Stars",
            figure: starFigure({
              caption:
                "A star is a sphere of hot plasma powered by fusion in its core.",
            }),
            body: "Luminous spheres of gas producing energy by **fusion** (H→He). Sun = medium star. Colour indicates temperature: blue=hot, red=cool. Lifecycle: nebula → main sequence → red giant → white dwarf/neutron star/black hole.",
          },
          {
            heading: "Galaxies",
            figure: galaxyFigure({
              caption:
                "Spiral, elliptical and irregular galaxies — the Milky Way is a spiral.",
            }),
            body: "Huge groups of stars. Milky Way = our galaxy (spiral). Billions of galaxies in observable universe.",
          },
          {
            heading: "Expanding universe",
            figure: graphFigure({
              x: [0, 5],
              y: [0, 400],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 70, b: 0, c: 0 },
                  color: "#dc2626",
                  label: "recession speed v",
                },
              ],
              points: [{ at: [3, 210], label: "Galaxy P" }],
              caption:
                "Hubble's law: recession speed increases with distance — the universe is expanding.",
            }),
            body: "**Red shift**: light from distant galaxies stretched to red (longer λ) → moving away. **Hubble's law**: farther = faster recession. **Big Bang** theory: universe began ~13.8 billion years ago and is expanding.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What does red shift tell us about distant galaxies?",
          figure: labeledFigure({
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
              {
                t: "path",
                d: "M 480 120 L 466 115 L 466 125 Z",
                fill: "#dc2626",
              },
            ],
            labels: [
              {
                text: "emitted spectrum — lines at short λ",
                at: [40, 25],
                target: [210, 50],
              },
              {
                text: "observed spectrum — lines shifted to longer λ (red)",
                at: [40, 152],
                target: [265, 120],
              },
              {
                text: "light from a receding galaxy",
                at: [500, 85],
                target: [478, 60],
              },
            ],
            caption:
              "Redshift: spectral lines move to longer (redder) wavelengths as the source moves away.",
          }),
          solution:
            "Their light is stretched to longer (red) wavelengths — evidence they're moving away from us; universe is expanding.",
        },
      },
      questions: [
        {
          id: "ciep-u10-universe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What produces energy in stars?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combustion" },
              { id: "b", text: "Fission" },
              { id: "c", text: "Fusion" },
              { id: "d", text: "Radioactivity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stars",
                statement: "Fusion of hydrogen.",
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
            commonErrors: ["Fission is nuclear reactors."],
          },
        },
        {
          id: "ciep-u10-universe-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is red shift?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Red shift",
                statement: "Wavelengths stretched as objects recede.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The stretching of light wavelengths to longer (red) wavelengths as distant objects move away — evidence of cosmic expansion.",
            commonErrors: ["Saying 'stars turn red' — it's wavelength shift."],
          },
        },
        {
          id: "ciep-u10-universe-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how red shift provides evidence for the expanding universe.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Red shift",
                statement: "Distant galaxies show red shift → moving away.",
              },
            ],
            steps: [
              {
                reasoning: "Light from galaxies shifted to red.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Means moving away from us.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Farther = greater red shift = faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclusion: universe expanding.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Distant galaxies show red shift — their light wavelengths stretched — indicating they move away; greater distance = greater shift, so universe is expanding (Big Bang theory).",
            commonErrors: ["Saying 'galaxies are red' — it's Doppler shift."],
          },
        },
        {
          id: "ciep-u10-universe-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the lifecycle of a star like the Sun.",
          parts: [
            {
              label: "a",
              prompt: "Describe the main sequence stage.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe what happens after hydrogen runs out.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe the final stage for a Sun-like star.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Star lifecycle",
                statement: "Nebula→main sequence→red giant→white dwarf.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fusion H→He in core.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Stable for billions of years.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Core contracts, outer expands.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Becomes red giant.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Outer layers shed (planetary nebula).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Core → white dwarf.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) fusion H→He stable (b) red giant (c) planetary nebula+white dwarf",
            commonErrors: [
              "In (c) saying supernova — that's for massive stars.",
            ],
          },
        },
        {
          id: "ciep-u10-universe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The colour of a star mainly indicates its...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature" },
              { id: "b", text: "Size" },
              { id: "c", text: "Age" },
              { id: "d", text: "Distance from Earth" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stars",
                statement: "Colour indicates surface temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{temperature}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Temperature",
            commonErrors: ["Colour does not directly indicate size or age."],
          },
        },
        {
          id: "ciep-u10-universe-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the name of the galaxy that contains our Solar System?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The Sombrero Galaxy" },
              { id: "b", text: "The Milky Way" },
              { id: "c", text: "The Whirlpool Galaxy" },
              { id: "d", text: "Andromeda" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galaxy",
                statement: "Milky Way = our galaxy.",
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
            finalAnswer: "**(b)** The Milky Way",
            commonErrors: ["Andromeda is a separate nearby galaxy."],
          },
        },
        {
          id: "ciep-u10-universe-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "The nearest star, Proxima Centauri, is about 4.2 light years away. Given that $1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$, calculate this distance in metres.",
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
                statement: "$d = \\text{years} \\times 9.5 \\times 10^{15}$",
              },
            ],
            steps: [
              {
                reasoning: "4.2 × 9.5×10¹⁵.",
                working:
                  "4.2 \\times 9.5 \\times 10^{15} = 3.99 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance is 3.99×10¹⁶ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.99 \\times 10^{16}$ m",
            commonErrors: ["Multiplying by the wrong power of ten."],
          },
        },
        {
          id: "ciep-u10-universe-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A galaxy is best described as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A single star" },
              { id: "b", text: "A planet orbiting a star" },
              {
                id: "c",
                text: "A huge group of stars, gas and dust bound by gravity",
              },
              { id: "d", text: "A cloud of gas where stars form" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galaxy",
                statement: "Huge gravitationally bound group of stars.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{stars + gas + dust}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** A huge group of stars, gas and dust bound by gravity",
            commonErrors: ["Confusing a galaxy with a nebula."],
          },
        },
        {
          id: "ciep-u10-universe-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Light takes about 500 years to travel from a distant galaxy to Earth. Using $1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$, calculate (a) the distance to the galaxy in light years and (b) the distance in metres.",
          response: {
            type: "numeric",
            parts: [
              { label: "Light years", answer: 500, unit: "ly" },
              { label: "Metres", answer: 4750000000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "Light travels 1 ly per year.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Light travel time in years equals distance in light years: 500 ly.",
                working: "500 \\text{ ly}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "500 × 9.5×10¹⁵.",
                working:
                  "500 \\times 9.5 \\times 10^{15} = 4.75 \\times 10^{18}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance is 4.75×10¹⁸ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500 ly = $4.75 \\times 10^{18}$ m",
            commonErrors: [
              "Using 3×10⁸ m/s with 500 seconds instead of years.",
            ],
          },
        },
        {
          id: "ciep-u10-universe-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Galaxy A shows a greater red shift than galaxy B. What does this tell us about the two galaxies?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Galaxy A is closer to us than galaxy B" },
              { id: "b", text: "Both galaxies are stationary" },
              {
                id: "c",
                text: "Galaxy A is moving away from us faster than galaxy B",
              },
              {
                id: "d",
                text: "Galaxy A is moving towards us faster than galaxy B",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Red shift",
                statement: "Greater red shift → faster recession.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{greater shift} \\Rightarrow \\text{faster}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Galaxy A is moving away from us faster than galaxy B",
            commonErrors: ["Interpreting red shift as motion towards us."],
          },
        },
        {
          id: "ciep-u10-universe-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The Big Bang theory states that the universe began about how many years ago? Give your answer in years using standard form.",
          response: {
            type: "numeric",
            parts: [{ label: "Age", answer: 13800000000, unit: "years" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Big Bang",
                statement: "Universe began ~13.8 billion years ago.",
              },
            ],
            steps: [
              {
                reasoning: "13.8 billion = 13.8×10⁹.",
                working: "13.8 \\times 10^{9} = 1.38 \\times 10^{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Age is about 1.38×10¹⁰ years.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.38 \\times 10^{10}$ years (13.8 billion years)",
            commonErrors: [
              "Writing 13.8 billion as 13.8×10⁹ incorrectly handled.",
            ],
          },
        },
        {
          id: "ciep-u10-universe-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe two pieces of evidence that support the Big Bang theory.",
          figure: processFigure(
            [
              {
                title: "Hot dense early universe",
                subtitle: "everything packed into a tiny volume",
              },
              {
                title: "Rapid expansion",
                subtitle: "space itself stretches — the Big Bang",
              },
              {
                title: "Galaxies form and recede",
                subtitle: "redshift grows with distance",
              },
              {
                title: "Evidence today",
                subtitle: "redshift + cosmic microwave background",
              },
            ],
            {
              layout: "row",
              caption:
                "Expansion of the universe leaves two observable signatures.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Big Bang evidence",
                statement:
                  "Red shift/expansion and cosmic microwave background.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distant galaxies show red shift — they are moving away.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Farther galaxies have greater red shift — universe is expanding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cosmic microwave background radiation is leftover heat from the early universe.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both support the idea that the universe began in a hot dense state.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Red shift shows galaxies receding (universe expanding); cosmic microwave background is remnant radiation from the early hot universe.",
            commonErrors: [
              "Listing only one piece of evidence for a 4-mark answer.",
            ],
          },
        },
        {
          id: "ciep-u10-universe-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A star is 8 light years away from Earth. Calculate its distance in metres. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$)",
          response: {
            type: "numeric",
            parts: [
              { label: "Distance", answer: 76000000000000000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "Multiply light years by 9.5×10¹⁵ m.",
              },
            ],
            steps: [
              {
                reasoning: "8 × 9.5×10¹⁵ = 7.6×10¹⁶.",
                working: "8 \\times 9.5 \\times 10^{15} = 7.6 \\times 10^{16}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Distance is 7.6×10¹⁶ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$7.6 \\times 10^{16}$ m",
            commonErrors: ["Using 9.5×10¹² (km value) instead of metres."],
          },
        },
        {
          id: "ciep-u10-universe-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about the Sun is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is a white dwarf" },
              { id: "b", text: "It is a main sequence star fusing hydrogen" },
              { id: "c", text: "It is a red giant" },
              { id: "d", text: "It is a nebula" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sun",
                statement: "Sun is a main sequence star.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{main sequence}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It is a main sequence star fusing hydrogen",
            commonErrors: ["The Sun has not yet become a red giant."],
          },
        },
        {
          id: "ciep-u10-universe-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The apparent brightness of a star as seen from Earth depends on...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only its intrinsic brightness" },
              {
                id: "b",
                text: "Both its intrinsic brightness and its distance from Earth",
              },
              { id: "c", text: "Only its distance from Earth" },
              { id: "d", text: "Its colour" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brightness",
                statement:
                  "Apparent brightness ∝ intrinsic brightness / distance².",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{intrinsic} + \\text{distance}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Both its intrinsic brightness and its distance from Earth",
            commonErrors: [
              "Forgetting that distance strongly affects apparent brightness.",
            ],
          },
        },
        {
          id: "ciep-u10-universe-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the stages in the life cycle of a star from a nebula to its final remnant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Star lifecycle",
                statement:
                  "Nebula → protostar → main sequence → giant → remnant.",
              },
            ],
            steps: [
              {
                reasoning: "A nebula of gas and dust collapses under gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fusion begins and the star joins the main sequence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "When fuel runs low the star expands into a giant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It ends as a white dwarf, neutron star or black hole depending on mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nebula collapses → protostar → main sequence (H fusion) → red giant → white dwarf / neutron star / black hole.",
            commonErrors: ["Leaving out the main sequence stage."],
          },
        },
        {
          id: "ciep-u10-universe-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows recession speed against distance for galaxies, following Hubble's law (recession speed increases with distance). Galaxy P is marked on the graph. (a) Estimate P's distance from Earth. (b) State what the gradient of the line represents. (c) Explain what this pattern tells us about the universe.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 400],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 70, b: 0, c: 0 },
                color: "#dc2626",
                label: "recession speed v vs distance d",
              },
            ],
            points: [{ at: [3, 210], label: "Galaxy P" }],
            caption:
              "Read Galaxy P's distance from the graph — its recession speed is about 210 km/s.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Estimate P's distance from Earth.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "State what the gradient represents.",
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
                  "Recession speed v is proportional to distance d; gradient = Hubble constant.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From the graph, speed 210 km/s corresponds to distance ≈ 3 (same units as axis, e.g. million ly / Mpc).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Gradient = Hubble constant — rate of expansion of the universe.",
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
                  "This supports the Big Bang / expanding-universe picture.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ≈ 3 (axis units) (b) the Hubble constant / expansion rate (c) galaxies recede faster with distance — the universe is expanding",
            commonErrors: [
              "Reading the speed instead of the distance in part (a).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u10-space-notes",
      title: "Space — revision notes",
      summary: "Solar system, planets, eclipses, stars, galaxies, red shift.",
      sections: [
        {
          heading: "Key facts",
          body: "Sun+8 planets; terrestrial inner (rocky), gas giants outer. Solar eclipse: Moon blocks Sun; lunar: Earth blocks. Stars fuse H→He. Red shift = expansion evidence. Big Bang ~13.8 billion years.",
        },
        {
          heading: "Exam technique",
          body: "- Inner planets: shorter years (smaller orbits).\n- Red shift means moving away, not 'red star'.",
        },
      ],
    },
  ],
};
