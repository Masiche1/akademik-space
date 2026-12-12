import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  eclipseFigure,
  galaxyFigure,
  graphFigure,
  hrDiagram,
  labeledFigure,
  solarSystemFigure,
  starFigure,
} from "../figures.ts";

export const lessonp101: Lesson = {
  id: "olphys-u10-lesson-10-1",
  code: "10-1",
  title: "Space and the Universe",
  goal: "I CAN describe the solar system, stars and the expanding universe.",
  standards: ["5054 10.1", "5054 10.2"],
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
      id: "olphys-u10-solar-system",
      title: "The solar system",
      skill:
        "Describe planets, orbits, eclipses and the structure of the solar system.",
      lesson: {
        sections: [
          {
            heading: "Solar system",
            figure: solarSystemFigure({
              caption:
                "The Sun at the centre with the eight planets orbiting; the asteroid belt lies between Mars and Jupiter.",
            }),
            body: "Sun at centre; 8 planets orbit (Mercury→Neptune). Terrestrial (rocky, small, dense): Mercury, Venus, Earth, Mars. Gas giants (large, low density): Jupiter, Saturn, Uranus, Neptune. Asteroid belt between Mars/Jupiter; comets beyond.",
          },
          {
            heading: "Planet facts",
            figure: acctTable(
              ["Feature", "Inner planets", "Outer planets"],
              [
                ["Type", "Terrestrial (rocky)", "Gas giants"],
                ["Orbit radius", "Small", "Large"],
                ["Year length", "Short", "Long"],
                ["Gravity", "Weaker", "Stronger"],
              ],
              {
                title: "Inner vs outer planets",
                caption:
                  "Closer planets have shorter years and weaker gravity; outer planets are larger gas giants.",
              },
            ),
            body: "- Closer to Sun → shorter year, hotter.\n- Larger planets → stronger gravity.\n- Moons orbit planets; Earth has 1, Jupiter 90+.\n- Earth: only known life; liquid water, atmosphere.",
          },
          {
            heading: "Eclipses",
            figure: eclipseFigure({
              caption:
                "Solar eclipse: Moon blocks sunlight; lunar eclipse: Earth blocks sunlight reaching the Moon.",
            }),
            body: "**Solar**: Moon between Sun and Earth → shadow on Earth.\n**Lunar**: Earth between Sun and Moon → Earth's shadow on Moon (red 'blood moon').",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why do inner planets have shorter years than outer planets?",
          figure: acctTable(
            ["Planet", "Orbit radius", "Year length"],
            [
              ["Mercury", "Small", "88 days"],
              ["Earth", "Medium", "1 year"],
              ["Jupiter", "Large", "12 years"],
            ],
            {
              title: "Orbit size vs year",
              caption:
                "Smaller orbit → shorter circumference → shorter orbital period.",
            },
          ),
          solution:
            "They orbit closer to the Sun — smaller orbit circumference → shorter orbital period.",
        },
      },
      questions: [
        {
          id: "olphys-u10-solar-system-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is at the centre of the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth" },
              { id: "b", text: "Jupiter" },
              { id: "c", text: "The Moon" },
              { id: "d", text: "The Sun" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** The Sun",
            commonErrors: ["Geocentric thinking."],
          },
        },
        {
          id: "olphys-u10-solar-system-q2",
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
          id: "olphys-u10-solar-system-q3",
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
          id: "olphys-u10-solar-system-q4",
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
          id: "olphys-u10-solar-system-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many planets orbit the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "9" },
              { id: "c", text: "10" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solar system",
                statement: "8 planets.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "8", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** 8",
            commonErrors: ["Including Pluto (dwarf planet, not counted)."],
          },
        },
        {
          id: "olphys-u10-solar-system-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which planet is closest to the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth" },
              { id: "b", text: "Mars" },
              { id: "c", text: "Venus" },
              { id: "d", text: "Mercury" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Planets",
                statement: "Mercury innermost.",
              },
            ],
            steps: [
              {
                reasoning: "Recall planet order.",
                working: "\\text{Mercury}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Mercury",
            commonErrors: ["Confusing with Venus."],
          },
        },
        {
          id: "olphys-u10-solar-system-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the asteroid belt?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Moons of Jupiter" },
              {
                id: "b",
                text: "Rocky objects orbiting between Mars and Jupiter",
              },
              { id: "c", text: "A ring around Saturn" },
              { id: "d", text: "Icy comets near the Sun" },
            ],
            correctChoiceId: "b",
          },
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
                reasoning: "Recall.",
                working: "\\text{Mars--Jupiter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Rocky objects orbiting between Mars and Jupiter",
            commonErrors: ["Saying it is a solid ring."],
          },
        },
        {
          id: "olphys-u10-solar-system-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert a distance of 3 AU into metres. (Take $1\\ \\text{AU} = 1.5 \\times 10^{11}\\ \\text{m}$)",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 6],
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
                  [4, 6],
                ],
                color: "#2563eb",
                label: "distance (×10¹¹ m)",
              },
            ],
            points: [{ at: [3, 4.5], label: "3 AU" }],
            caption:
              "Distance in metres $= $ AU $\\times 1.5 \\times 10^{11}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 4.5e11, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "$d = 3 \\times 1.5 \\times 10^{11}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply AU value by 3.",
                working: "3 \\times 1.5 \\times 10^{11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in metres.",
                working: "= 4.5 \\times 10^{11}\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.5 \\times 10^{11}\\ \\text{m}$",
            commonErrors: ["Multiplying by 10 instead of 3."],
          },
        },
        {
          id: "olphys-u10-solar-system-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the time taken for light from the Sun to reach Earth. (Sun-Earth distance $= 1.5 \\times 10^{11}\\ \\text{m}$, speed of light $= 3 \\times 10^{8}\\ \\text{m/s}$)",
          figure: labeledFigure({
            width: 440,
            height: 160,
            shapes: [
              { t: "circle", cx: 40, cy: 80, r: 18, fill: "#f59e0b" },
              { t: "circle", cx: 400, cy: 80, r: 10, fill: "#2563eb" },
              {
                t: "line",
                x1: 58,
                y1: 80,
                x2: 390,
                y2: 80,
                stroke: "#f59e0b",
                strokeWidth: 2,
                dashed: true,
              },
            ],
            labels: [
              { text: "Sun", at: [40, 45], anchor: "middle" },
              { text: "Earth", at: [400, 45], anchor: "middle" },
              { text: "1.5 × 10¹¹ m", at: [220, 70], anchor: "middle" },
              {
                text: "light c = 3 × 10⁸ m/s",
                at: [220, 100],
                anchor: "middle",
              },
            ],
            caption: "Light travel time $t = \\frac{d}{c}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Time", answer: 500, unit: "s" }],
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
                reasoning: "Use $t = d/v$.",
                working: "t = \\frac{1.5 \\times 10^{11}}{3 \\times 10^{8}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide powers of ten.",
                working: "= 0.5 \\times 10^{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Time is 500 s.",
                working: "= 500\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500 s (about 8 minutes)",
            commonErrors: ["Inverting the division."],
          },
        },
        {
          id: "olphys-u10-solar-system-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Mercury's orbital period is about 88 Earth days. How many complete orbits does Mercury make in 880 Earth days?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["orbital period", "88 days"],
              ["time elapsed", "880 days"],
              ["orbits", "880 ÷ 88"],
            ],
            {
              title: "Counting orbits",
              caption:
                "Number of orbits $= \\frac{\\text{total time}}{\\text{period}}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Orbits", answer: 10, unit: "orbits" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbits",
                statement: "Number of orbits = total time / period.",
              },
            ],
            steps: [
              {
                reasoning: "Divide 880 by 88.",
                working: "\\frac{880}{88}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result is 10 orbits.",
                working: "= 10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 orbits",
            commonErrors: ["Using 365 days instead of the given 880."],
          },
        },
        {
          id: "olphys-u10-solar-system-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State two features of the solar system.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solar system",
                statement: "Sun centre, 8 planets, asteroid belt, comets.",
              },
            ],
            steps: [
              { reasoning: "First correct feature.", marks: 1, markCode: "M" },
              { reasoning: "Second correct feature.", marks: 1, markCode: "M" },
            ],
            finalAnswer:
              "Any two: Sun at centre; 8 planets orbit; asteroid belt between Mars and Jupiter; comets beyond the planets; moons orbit planets.",
            commonErrors: ["Listing only one feature for 2 marks."],
          },
        },
        {
          id: "olphys-u10-solar-system-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "Venus is farther from the Sun than Mercury, yet Venus has the higher surface temperature. Explain why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse effect",
                statement: "Thick CO2 atmosphere traps heat.",
              },
            ],
            steps: [
              {
                reasoning: "Venus has a very thick atmosphere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Atmosphere is mostly carbon dioxide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Greenhouse effect traps outgoing infrared.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclusion: surface hotter than Mercury.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Venus's dense carbon dioxide atmosphere produces a strong greenhouse effect, trapping heat so its surface is hotter than Mercury's despite being farther from the Sun.",
            commonErrors: ["Claiming Venus is closer to the Sun."],
          },
        },
        {
          id: "olphys-u10-solar-system-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "During a total solar eclipse as seen from Earth, what blocks the light from the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An asteroid" },
              { id: "b", text: "Earth" },
              { id: "c", text: "A comet" },
              { id: "d", text: "The Moon" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eclipses",
                statement: "Moon blocks Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Moon}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The Moon",
            commonErrors: ["Confusing with lunar eclipse."],
          },
        },
        {
          id: "olphys-u10-solar-system-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A planet orbits the Sun at a distance of $2.5\\ \\text{AU}$. Calculate this distance in kilometres. ($1\\ \\text{AU} = 1.5 \\times 10^{8}\\ \\text{km}$)",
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
                  [2.5, 3.75],
                ],
                color: "#2563eb",
                label: "d (×10⁸ km)",
              },
            ],
            points: [{ at: [2.5, 3.75], label: "2.5 AU" }],
            caption: "Distance (km) $= $ AU $\\times 1.5 \\times 10^{8}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 3.75e8, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "AU",
                statement: "$d = 2.5 \\times 1.5 \\times 10^{8}\\ \\text{km}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply AU by 2.5.",
                working: "2.5 \\times 1.5 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute product of coefficients.",
                working: "= 3.75 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Keep unit km.",
                working: "\\text{km}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State final distance.",
                working: "3.75 \\times 10^{8}\\ \\text{km}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$3.75 \\times 10^{8}\\ \\text{km}$",
            commonErrors: ["Using metres value without converting to km."],
          },
        },
        {
          id: "olphys-u10-solar-system-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain what happens during a lunar eclipse and why the Moon can appear red.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Lunar eclipse",
                statement: "Earth between Sun and Moon; refracted red light.",
              },
            ],
            steps: [
              {
                reasoning: "Earth moves between Sun and Moon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Earth's shadow falls on the Moon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sunlight refracted through Earth's atmosphere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Red light reaches Moon → 'blood moon'.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "During a lunar eclipse Earth passes between the Sun and Moon so Earth's shadow falls on the Moon; sunlight refracted through Earth's atmosphere gives the Moon a red glow.",
            commonErrors: ["Saying the Moon blocks the Sun."],
          },
        },
        {
          id: "olphys-u10-solar-system-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe eclipses and the solar system.",
          parts: [
            {
              label: "a",
              prompt: "Describe the alignment for a solar eclipse.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the alignment for a lunar eclipse.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why eclipses do not occur every month.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eclipses",
                statement: "Alignments; Moon's orbit is tilted.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Moon between Sun and Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Shadow falls on Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete description.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Earth between Sun and Moon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Earth's shadow on Moon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete description.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Moon's orbit tilted to Earth's.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alignment rare — not exact every orbit.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Moon between Sun and Earth, shadow on Earth (b) Earth between Sun and Moon, shadow on Moon (c) Moon's tilted orbit means perfect alignment is rare",
            commonErrors: ["In (c) saying eclipses need new/full moon only."],
          },
        },
      ],
    },
    {
      id: "olphys-u10-universe",
      title: "Stars and the expanding universe",
      skill:
        "Describe stars, galaxies and evidence for the expanding universe.",
      lesson: {
        sections: [
          {
            heading: "Stars",
            figure: starFigure({
              caption:
                "A star is a luminous sphere of gas powered by nuclear fusion; colour shows its temperature.",
            }),
            body: "Luminous spheres of gas producing energy by **fusion** (H→He). Sun = medium star. Colour indicates temperature: blue=hot, red=cool. Lifecycle: nebula → main sequence → red giant → white dwarf/neutron star/black hole.",
          },
          {
            heading: "Galaxies",
            figure: galaxyFigure({
              caption:
                "The Milky Way is our spiral galaxy containing ~100 billion stars; billions of galaxies fill the observable universe.",
            }),
            body: "Huge groups of stars. Milky Way = our galaxy (spiral). Billions of galaxies in observable universe.",
          },
          {
            heading: "Expanding universe",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 1],
                    [4, 2],
                    [6, 3],
                    [8, 4],
                    [10, 5],
                  ],
                  color: "#dc2626",
                  label: "v = H₀d",
                },
              ],
              caption:
                "**Red shift**: light from distant galaxies stretched to red (longer $\\lambda$) → moving away. **Hubble's law**: farther = faster recession. **Big Bang** theory: universe began ~13.8 billion years ago and is expanding.",
            }),
            body: "**Red shift**: light from distant galaxies stretched to red (longer λ) → moving away. **Hubble's law**: farther = faster recession. **Big Bang** theory: universe began ~13.8 billion years ago and is expanding.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What does red shift tell us about distant galaxies?",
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
                  [5, 250],
                  [10, 500],
                ],
                color: "#dc2626",
                label: "recession speed",
              },
            ],
            caption:
              "Greater distance → greater red shift → faster recession: evidence the universe is expanding.",
          }),
          solution:
            "Their light is stretched to longer (red) wavelengths — evidence they're moving away from us; universe is expanding.",
        },
      },
      questions: [
        {
          id: "olphys-u10-universe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What produces energy in stars?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fission" },
              { id: "b", text: "Combustion" },
              { id: "c", text: "Radioactivity" },
              { id: "d", text: "Fusion" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Fusion",
            commonErrors: ["Fission is nuclear reactors."],
          },
        },
        {
          id: "olphys-u10-universe-q2",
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
          id: "olphys-u10-universe-q3",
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
          id: "olphys-u10-universe-q4",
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
          id: "olphys-u10-universe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the Milky Way?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A single star" },
              { id: "b", text: "A comet" },
              { id: "c", text: "Our galaxy" },
              { id: "d", text: "The expanding universe" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Our galaxy",
            commonErrors: ["Confusing with a star or planet."],
          },
        },
        {
          id: "olphys-u10-universe-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does the colour of a star indicate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its temperature" },
              { id: "b", text: "Its age" },
              { id: "c", text: "Its distance" },
              { id: "d", text: "Its mass only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stars",
                statement: "Colour = temperature.",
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
            finalAnswer: "**(a)** Its temperature",
            commonErrors: ["Thinking colour shows distance."],
          },
        },
        {
          id: "olphys-u10-universe-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a light year?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brightness unit" },
              { id: "b", text: "Distance light travels in one year" },
              { id: "c", text: "Time for Sun to rotate" },
              { id: "d", text: "Age of a star" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light year",
                statement: "Distance light travels in 1 year = 9.5×10¹⁵ m.",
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
            finalAnswer: "**(b)** Distance light travels in one year",
            commonErrors: ["Thinking it is a unit of time."],
          },
        },
        {
          id: "olphys-u10-universe-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the distance to Proxima Centauri in metres. ($1\\ \\text{ly} = 9.5 \\times 10^{15}\\ \\text{m}$; Proxima Centauri is 4.2 light years away)",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 48],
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
            parts: [
              {
                label: "Distance",
                answer: 3.99e16,
                tolerance: 0.05e16,
                unit: "m",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light year",
                statement: "$d = 4.2 \\times 9.5 \\times 10^{15}\\ \\text{m}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply 4.2 by 9.5×10¹⁵.",
                working: "4.2 \\times 9.5 \\times 10^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in metres.",
                working: "= 3.99 \\times 10^{16}\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.99 \\times 10^{16}\\ \\text{m}$",
            commonErrors: ["Using 9.5×10¹⁵ without multiplying by 4.2."],
          },
        },
        {
          id: "olphys-u10-universe-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A star is 10 light years from Earth. How long does the light from this star take to reach us?",
          figure: labeledFigure({
            width: 440,
            height: 160,
            shapes: [
              { t: "circle", cx: 60, cy: 80, r: 20, fill: "#f59e0b" },
              { t: "circle", cx: 380, cy: 80, r: 12, fill: "#2563eb" },
              {
                t: "line",
                x1: 82,
                y1: 80,
                x2: 368,
                y2: 80,
                stroke: "#f59e0b",
                strokeWidth: 2,
                dashed: true,
              },
            ],
            labels: [
              { text: "star", at: [60, 45], anchor: "middle" },
              { text: "Earth", at: [380, 45], anchor: "middle" },
              { text: "10 ly", at: [220, 70], anchor: "middle" },
            ],
            caption: "Light takes one year to travel one light year.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Time", answer: 10, unit: "years" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light year",
                statement: "Light travels 1 ly in 1 year.",
              },
            ],
            steps: [
              {
                reasoning: "1 light year = 1 year of light travel.",
                working: "1\\ \\text{ly} \\rightarrow 1\\ \\text{year}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Scale to 10 ly.",
                working: "10\\ \\text{ly} \\rightarrow 10\\ \\text{years}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer.",
                working: "10\\ \\text{years}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 years",
            commonErrors: ["Multiplying by 9.5×10¹⁵ unnecessarily."],
          },
        },
        {
          id: "olphys-u10-universe-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "The universe is about 13.8 billion years old. Express this age in years as a single number.",
          figure: acctTable(
            ["Expression", "Value"],
            [
              ["13.8 billion years", "13.8 × 10⁹ years"],
              ["as a single number", "1.38 × 10¹⁰ years"],
            ],
            {
              title: "Standard form",
              caption: "$13.8 \\times 10^9 = 13{,}800{,}000{,}000$ years.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Age", answer: 13800000000, unit: "years" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Big Bang",
                statement: "Age ≈ 13.8 billion years.",
              },
            ],
            steps: [
              {
                reasoning: "1 billion = 10⁹.",
                working: "13.8 \\times 10^{9}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write as integer.",
                working: "= 13800000000\\ \\text{years}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.38 \\times 10^{10}$ years",
            commonErrors: ["Using 10⁶ or 10⁸ for billion."],
          },
        },
        {
          id: "olphys-u10-universe-q11",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is a main sequence star?",
          figure: hrDiagram({
            caption:
              "Main sequence stars (including the Sun) lie on the diagonal band of the Hertzsprung–Russell diagram.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Main sequence",
                statement: "Stable star fusing hydrogen in core.",
              },
            ],
            steps: [
              {
                reasoning: "Fuses hydrogen into helium.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Stable phase of life.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A stable star burning hydrogen to helium by fusion in its core — e.g. our Sun.",
            commonErrors: ["Describing it as the end stage."],
          },
        },
        {
          id: "olphys-u10-universe-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why very massive stars have much shorter lifetimes than stars like the Sun.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stellar evolution",
                statement: "More mass → faster fuel consumption.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Massive stars have more fuel but burn it far faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher core pressure/temperature → faster fusion rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fuel exhausted quickly despite greater supply.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude shorter lifetime.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Very massive stars burn their hydrogen at a much higher rate due to greater core pressure and temperature, so they exhaust their fuel and die much sooner than Sun-like stars.",
            commonErrors: ["Saying more fuel means longer life only."],
          },
        },
        {
          id: "olphys-u10-universe-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is a supernova?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Birth of the Sun" },
              { id: "b", text: "A type of galaxy" },
              { id: "c", text: "Formation of a nebula" },
              { id: "d", text: "Explosive death of a massive star" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supernova",
                statement: "Explosive end of massive star.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{explosion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Explosive death of a massive star",
            commonErrors: ["Confusing with planetary nebula (low-mass star)."],
          },
        },
        {
          id: "olphys-u10-universe-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Light that normally has wavelength 500 nm from a distant galaxy is observed at 600 nm. Calculate the percentage increase in wavelength.",
          figure: graphFigure({
            x: [0, 2],
            y: [0, 1400],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 500],
                  [1.2, 600],
                  [2, 1000],
                ],
                color: "#dc2626",
                label: "observed λ (nm)",
              },
            ],
            points: [
              { at: [1, 500], label: "normal 500 nm" },
              { at: [1.2, 600], label: "observed 600 nm" },
            ],
            caption:
              "Red shift: $\\% \\text{ increase} = \\frac{600 - 500}{500} \\times 100$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Percentage increase", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "$\\% = \\dfrac{\\Delta \\lambda}{\\lambda} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Change in wavelength.",
                working: "600 - 500 = 100\\ \\text{nm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by original and ×100.",
                working: "\\frac{100}{500} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "= 20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State with unit.",
                working: "20\\ \\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "20%",
            commonErrors: ["Dividing by 600 instead of 500."],
          },
        },
        {
          id: "olphys-u10-universe-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe the Big Bang theory and one piece of evidence supporting it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Big Bang",
                statement:
                  "Universe began ~13.8 billion years ago and is expanding.",
              },
            ],
            steps: [
              {
                reasoning: "Universe began in a hot dense state.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Has been expanding ever since.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Age ~13.8 billion years stated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evidence: red shift / cosmic microwave background.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The Big Bang theory states the universe began about 13.8 billion years ago from an extremely hot, dense state and has been expanding since; evidence includes the red shift of distant galaxies and the cosmic microwave background.",
            commonErrors: [
              "Saying the universe is still expanding 'from a point in space'.",
            ],
          },
        },
        {
          id: "olphys-u10-universe-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe galaxies and the expanding universe.",
          parts: [
            {
              label: "a",
              prompt: "Describe the three main galaxy types.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe our galaxy, the Milky Way.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how red shift shows the universe is expanding.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galaxies",
                statement: "Spiral/elliptical/irregular; Milky Way; red shift.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Spiral shape named.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Elliptical and irregular named.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Milky Way = our galaxy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "~100 billion stars, spiral.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Light stretched to longer wavelength.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Means galaxies moving away.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude expansion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) spiral/elliptical/irregular (b) Milky Way spiral ~100 billion stars (c) red shift → recession → expansion",
            commonErrors: ["In (c) saying galaxies literally turn red."],
          },
        },
        {
          id: "olphys-u10-universe-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A galaxy's hydrogen line normally has wavelength 656 nm, but it is observed at 660 nm. (a) Calculate the percentage increase in wavelength. (b) State what this observation tells us about the galaxy.",
          figure: graphFigure({
            x: [0, 2],
            y: [0, 1400],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 656],
                  [1.006, 660],
                  [2, 1312],
                ],
                color: "#dc2626",
                label: "observed λ (nm)",
              },
            ],
            points: [
              { at: [1, 656], label: "normal 656 nm" },
              { at: [1.006, 660], label: "observed 660 nm" },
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
                reasoning: "% increase = (660 − 656)/656 × 100 = 0.61% ≈ 0.6%.",
                working: "\\frac{660 - 656}{656} \\times 100",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The wavelength is stretched (red shift), so the galaxy is moving away from us — evidence for the expanding universe.",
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
              "(a) 0.6% (b) red shift → galaxy moving away → universe expanding",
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
      id: "olphys-u10-space-notes",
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
