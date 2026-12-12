import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  processFigure,
  solarSystemFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "esc9-u3-lesson-3-3",
  code: "3-3",
  title: "Space and Magnetism",
  goal: "I CAN explain gravity, weight and the solar system, and describe magnets, magnetic fields and electromagnets.",
  standards: ["KS3 Physics", "KS3 Working Scientifically"],
  vocabulary: [
    {
      term: "Gravitational field strength",
      definition:
        "The force of gravity acting on each kilogram of mass, measured in newtons per kilogram (N/kg). It is 10 N/kg on Earth in this course.",
    },
    {
      term: "Mass",
      definition:
        "The amount of matter in an object, measured in kilograms (kg). It does not change with location.",
    },
    {
      term: "Weight",
      definition:
        "The force of gravity acting on an object, measured in newtons (N). It depends on the gravitational field strength.",
    },
    {
      term: "Orbit",
      definition:
        "The curved path of an object around a star or planet, caused by gravity.",
    },
    {
      term: "Magnetic field",
      definition:
        "The region around a magnet where a magnetic material or another magnet experiences a force.",
    },
    {
      term: "Electromagnet",
      definition:
        "A magnet made from a coil of wire carrying a current, usually wrapped around an iron core, that can be switched on and off.",
    },
    {
      term: "Magnetic material",
      definition:
        "A material attracted by a magnet. Iron, steel, nickel and cobalt are magnetic.",
    },
  ],
  concepts: [
    {
      id: "esc9-u3-gravity-weight-solar",
      title: "Gravity, weight and the solar system",
      skill:
        "Calculate weight using $W = mg$, distinguish mass from weight, and describe the solar system.",
      lesson: {
        sections: [
          {
            heading: "Gravity, mass and weight",
            figure: labeledFigure({
              width: 320,
              height: 230,
              shapes: [
                { t: "circle", cx: 160, cy: 190, r: 70, fill: "url(#g-blue)", opacity: 0.5, stroke: "#1e40af", strokeWidth: 2 },
                { t: "rect", x: 145, y: 105, w: 30, h: 45, rx: 6, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
                { t: "circle", cx: 160, cy: 95, r: 12, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
                {
                  t: "line",
                  x1: 160,
                  y1: 95,
                  x2: 160,
                  y2: 55,
                  stroke: "#2563eb",
                  strokeWidth: 3,
                },
                {
                  t: "path",
                  d: "M 152 63 L 160 55 L 168 63",
                  fill: "none",
                  stroke: "#2563eb",
                  strokeWidth: 3,
                },
              ],
              labels: [
                { text: "Earth", at: [160, 205], anchor: "middle" },
                { text: "mass $m$ — same everywhere", at: [200, 105], anchor: "start" },
                { text: "weight $W = mg$ — force of gravity", at: [175, 50], anchor: "start" },
              ],
              caption:
                "Mass is the amount of matter (kg); weight is the gravitational force (N).",
            }),
            body: "Gravity is a non-contact force of attraction between any two objects with mass. It is large only when one of the objects is very massive, such as a planet or star. **Mass** is the amount of matter in an object and is measured in kilograms. **Weight** is the force of gravity on the object, measured in newtons. Mass stays the same everywhere, but weight changes with the gravitational field strength $g$.",
          },
          {
            heading: "Calculating weight",
            figure: acctTable(
              ["Body", "$g$ (N/kg)", "Weight of a 5 kg bag (N)"],
              [
                ["Earth", "10", "50"],
                ["Moon", "1.6", "8"],
                ["Mars", "3.7", "18.5"],
              ],
              {
                title: "Weight $W = mg$ on different bodies",
                caption:
                  "The same 5 kg mass weighs differently because $g$ differs; the mass never changes.",
              },
            ),
            body: "Use $W = mg$. On Earth, $g = 10\\text{ N/kg}$ in this course, so a 5 kg bag weighs 50 N. On the Moon $g = 1.6\\text{ N/kg}$, so the same bag weighs $5 \\times 1.6 = 8\\text{ N}$, but its mass is still 5 kg. Weight is measured with a newton meter (a spring balance), mass with a balance.",
          },
          {
            heading: "The solar system",
            figure: solarSystemFigure({
              caption:
                "Eight planets orbit the Sun; gravity keeps them in orbit and further planets take longer.",
            }),
            body: "The solar system has one star, the Sun, with eight planets in orbit around it. In order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Gravity from the Sun keeps each planet in orbit. Planets further from the Sun take longer to complete one orbit because they have a longer path to travel and the Sun's pull is weaker. Moons orbit planets, and the Moon orbits Earth in about 28 days. The Earth spins on its axis once a day, giving day and night, and it is tilted, which causes the seasons.",
          },
        ],
        keyFormulas: [
          {
            name: "Weight",
            statement:
              "$W = mg$ (weight in N = mass in kg $\\times$ gravitational field strength in N/kg)",
          },
          {
            name: "Gravitational field strength",
            statement:
              "Earth $10\\text{ N/kg}$, Moon $1.6\\text{ N/kg}$, Mars $3.7\\text{ N/kg}$ (values used in this course)",
          },
        ],
        workedExample: {
          problem:
            "A rock has a mass of 12 kg. Calculate its weight on the Moon, where $g = 1.6\\text{ N/kg}$.",
          figure: labeledFigure({
            width: 300,
            height: 210,
            shapes: [
              { t: "circle", cx: 150, cy: 175, r: 55, fill: "url(#g-slate)", opacity: 0.6, stroke: "#475569", strokeWidth: 2 },
              { t: "rect", x: 140, y: 120, w: 20, h: 30, rx: 5, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
              {
                t: "line",
                x1: 150,
                y1: 120,
                x2: 150,
                y2: 88,
                stroke: "#2563eb",
                strokeWidth: 3,
              },
              {
                t: "path",
                d: "M 142 96 L 150 88 L 158 96",
                fill: "none",
                stroke: "#2563eb",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "Moon", at: [150, 190], anchor: "middle" },
              { text: "rock $m = 12\\text{ kg}$", at: [60, 135], anchor: "end" },
              { text: "$W = 12 \\times 1.6 = 19.2\\text{ N}$", at: [165, 85], anchor: "start" },
            ],
            caption: "Weight on the Moon uses $g = 1.6\\text{ N/kg}$; mass stays 12 kg.",
          }),
          solution:
            "$W = mg = 12 \\times 1.6 = 19.2\\text{ N}$. Its mass is still 12 kg.",
        },
      },
      questions: [
        {
          id: "esc9-u3-gravity-weight-solar-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An astronaut travels from the Earth to the Moon. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Her mass stays the same and her weight decreases.",
              },
              {
                id: "b",
                text: "Her mass and her weight both decrease by the same amount.",
              },
              {
                id: "c",
                text: "Her mass decreases and her weight stays the same.",
              },
              { id: "d", text: "Her mass and her weight both stay the same." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mass and weight",
                statement:
                  "Mass is the amount of matter and does not change. Weight is the force of gravity, $W = mg$, and depends on $g$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The amount of matter is unchanged, but the Moon's gravitational field strength is less than Earth's, so her weight is less.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Her mass stays the same and her weight decreases.",
            commonErrors: [
              "Thinking mass and weight are the same quantity.",
              "Thinking that mass changes when gravity changes.",
            ],
            examinerNote: "B1 for (c) only.",
          },
        },
        {
          id: "esc9-u3-gravity-weight-solar-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "An astronaut has a mass of 80 kg. The gravitational field strength on the Moon is 1.6 N/kg. Calculate the weight of the astronaut on the Moon, in newtons.",
          response: {
            type: "numeric",
            parts: [{ label: "Weight on the Moon", answer: 128, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Weight", statement: "$W = mg$" },
            ],
            steps: [
              {
                reasoning:
                  "Substitute the mass and the Moon's gravitational field strength.",
                working: "W = mg = 80 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and give the unit.",
                working: "W = 128\\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$128\\text{ N}$",
            commonErrors: [
              "Dividing 80 by 1.6 to get 50.",
              "Using $g = 10\\text{ N/kg}$ and giving 800 N.",
            ],
            examinerNote: "M1 for $80 \\times 1.6$. A1 for 128 N.",
          },
        },
        {
          id: "esc9-u3-gravity-weight-solar-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A rock has a weight of 450 N on Earth, where $g = 10\\text{ N/kg}$. On Mars the gravitational field strength is 3.7 N/kg. Calculate the weight of the rock on Mars, in newtons. Give your answer to the nearest newton.",
          response: {
            type: "numeric",
            parts: [
              { label: "Weight on Mars", answer: 167, tolerance: 1, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weight",
                statement: "$W = mg$, so $m = \\frac{W}{g}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the mass from the weight on Earth. Mass is the same on Mars.",
                working: "m = \\frac{W}{g} = \\frac{450}{10} = 45\\text{ kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the field strength on Mars.",
                working: "W = mg = 45 \\times 3.7 = 166.5\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to the nearest newton.",
                working: "W \\approx 167\\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$167\\text{ N}$ (166.5 N before rounding)",
            commonErrors: [
              "Multiplying 450 by 3.7 without finding the mass first.",
              "Assuming the weight is unchanged.",
            ],
            examinerNote:
              "M1 for 45 kg. M1 for $45 \\times 3.7$. A1 for 167 (allow 166.5 or 166).",
          },
        },
        {
          id: "esc9-u3-gravity-weight-solar-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A space probe has a mass of 250 kg. On Earth $g = 10\\text{ N/kg}$. The probe travels to Mars, where $g = 3.7\\text{ N/kg}$, and its weight is measured with a newton meter.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the weight of the probe on Earth, in newtons.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the weight of the probe on Mars, in newtons.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the mass of the probe on Mars, in kg.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Explain the difference between mass and weight.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Mars takes about 687 Earth days to orbit the Sun. Earth takes about 365 days. Suggest two reasons why Mars takes longer.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Weight", statement: "$W = mg$" },
              {
                kind: "definition",
                name: "Mass and weight",
                statement:
                  "Mass is the amount of matter in kg. Weight is a force in N caused by gravity acting on the mass.",
              },
              {
                kind: "principle",
                name: "Orbits",
                statement:
                  "Planets further from the Sun have a longer orbit path and the Sun's gravitational pull on them is weaker.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Substitute into the weight equation with $g = 10\\text{ N/kg}$.",
                working: "W = 250 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 2500\\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute the field strength on Mars.",
                working: "W = 250 \\times 3.7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = 925\\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Mass does not depend on location.",
                working: "250\\text{ kg}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Mass is the amount of matter in an object, measured in kilograms, and it is the same everywhere.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Weight is the force of gravity on the object, measured in newtons, and it changes with the gravitational field strength.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "Mars is further from the Sun, so its orbit is longer and it has a greater distance to travel.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "The Sun's gravitational pull is weaker at greater distance, so Mars moves more slowly.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $2500\\text{ N}$ (b) $925\\text{ N}$ (c) $250\\text{ kg}$ (d) mass is the amount of matter (kg) and constant; weight is the gravitational force (N) and depends on $g$ (e) longer orbit path, weaker gravitational pull so slower orbital motion.",
            commonErrors: [
              "Dividing mass by $g$ in (a) and (b).",
              "Giving 925 kg for the mass on Mars in (c).",
              "Saying that Mars is 'colder' as a reason for the longer year.",
            ],
            examinerNote:
              "In (d) both units or both definitions are needed for the marks. In (e) accept 'bigger orbit' (oe).",
          },
        },
      ],
    },
    {
      id: "esc9-u3-magnets-electromagnets",
      title: "Magnets, magnetic fields and electromagnets",
      skill:
        "Describe magnetic fields, the forces between magnets, and how to make and strengthen an electromagnet.",
      lesson: {
        sections: [
          {
            heading: "Magnets and magnetic fields",
            figure: labeledFigure({
              width: 340,
              height: 220,
              shapes: [
                { t: "rect", x: 60, y: 95, w: 90, h: 34, rx: 6, fill: "url(#g-rose)", stroke: "#be185d", strokeWidth: 2 },
                { t: "rect", x: 150, y: 95, w: 90, h: 34, rx: 6, fill: "url(#g-slate)", stroke: "#475569", strokeWidth: 2 },
                {
                  t: "path",
                  d: "M 105 95 Q 105 45 240 60 Q 270 80 255 112",
                  fill: "none",
                  stroke: "#2563eb",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 105 129 Q 105 180 240 165 Q 270 145 255 113",
                  fill: "none",
                  stroke: "#2563eb",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 150 95 Q 120 60 60 70 Q 30 85 45 115",
                  fill: "none",
                  stroke: "#2563eb",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "N", at: [105, 116], anchor: "middle" },
                { text: "S", at: [195, 116], anchor: "middle" },
                { text: "field lines run N to S", at: [260, 60], anchor: "start" },
                { text: "magnetic field", at: [170, 195], anchor: "middle" },
              ],
              caption:
                "Like poles repel, unlike poles attract; field lines run from north to south.",
            }),
            body: "A magnet has two poles, north and south. **Like poles repel** and **unlike poles attract**. Magnetic force is a non-contact force. The region around a magnet where it exerts a force is its **magnetic field**. Field lines are drawn from the north pole to the south pole. They are closest together where the field is strongest, at the poles. Only a few materials are magnetic: iron, steel, nickel and cobalt.",
          },
          {
            heading: "Plotting fields and the Earth",
            figure: processFigure(
              [
                { title: "Place compass by one pole", icon: "compass" },
                { title: "Mark needle ends with dots", icon: "map" },
                { title: "Move compass step by step", icon: "repeat" },
                { title: "Join dots — arrow N to S", icon: "arrow-right" },
              ],
              {
                caption:
                  "Step-by-step plotting traces the shape of the magnetic field.",
              },
            ),
            body: "A plotting compass placed in a magnetic field points along the field line. By moving the compass step by step, the shape of the field can be drawn. The Earth has its own magnetic field, like a giant bar magnet, which is why a compass needle points to the north. The end of the needle that points north is a north-seeking pole, attracted to the magnetic pole in the Earth's northern hemisphere, which is magnetically a south pole.",
          },
          {
            heading: "Electromagnets",
            figure: labeledFigure({
              width: 340,
              height: 220,
              shapes: [
                { t: "rect", x: 110, y: 95, w: 120, h: 30, rx: 8, fill: "url(#g-slate)", stroke: "#475569", strokeWidth: 2 },
                { t: "ellipse", cx: 120, cy: 110, rx: 14, ry: 40, fill: "none", stroke: "#2563eb", strokeWidth: 3 },
                { t: "ellipse", cx: 150, cy: 110, rx: 14, ry: 40, fill: "none", stroke: "#2563eb", strokeWidth: 3 },
                { t: "ellipse", cx: 180, cy: 110, rx: 14, ry: 40, fill: "none", stroke: "#2563eb", strokeWidth: 3 },
                { t: "ellipse", cx: 210, cy: 110, rx: 14, ry: 40, fill: "none", stroke: "#2563eb", strokeWidth: 3 },
                { t: "line", x1: 120, y1: 152, x2: 210, y2: 152, stroke: "#2563eb", strokeWidth: 3 },
                { t: "path", d: "M 120 152 L 112 140 L 128 140 Z", fill: "#2563eb" },
                { t: "path", d: "M 210 152 L 218 140 L 202 140 Z", fill: "#2563eb" },
              ],
              labels: [
                { text: "coil of wire carrying current", at: [270, 105], target: [215, 110], anchor: "start" },
                { text: "soft iron core", at: [60, 115], target: [150, 110], anchor: "end" },
                { text: "current in", at: [120, 170], anchor: "start" },
                { text: "current out", at: [210, 170], anchor: "end" },
              ],
              caption:
                "A current in a coil around an iron core makes a strong electromagnet — switched on and off by the current.",
            }),
            body: "An electric current flowing in a wire produces a magnetic field around it. Coiling the wire into a **solenoid** concentrates the field, and adding a soft iron core makes the magnet much stronger. An electromagnet can be switched on and off, and its strength changed. To make it stronger: increase the current, add more turns of wire, or use an iron core. Electromagnets are used in scrapyard cranes, electric bells and relays.",
          },
        ],
        keyFormulas: [
          {
            name: "Forces between poles",
            statement: "Like poles repel; unlike poles attract",
          },
          {
            name: "Stronger electromagnet",
            statement: "More current, more turns of wire, add an iron core",
          },
          {
            name: "Magnetic materials",
            statement: "Iron, steel, nickel, cobalt",
          },
        ],
        workedExample: {
          problem:
            "A student makes an electromagnet by coiling wire around an iron nail and connecting it to a cell. Suggest two ways to make it pick up more paper clips.",
          figure: processFigure(
            [
              { title: "Increase the current", subtitle: "more cells in series", icon: "zap" },
              { title: "Add more turns of wire", subtitle: "stronger field", icon: "repeat" },
              { title: "Keep the iron core", subtitle: "concentrates the field", icon: "magnet" },
            ],
            {
              caption:
                "A stronger electromagnet lifts more clips — change one factor at a time to test it.",
            },
          ),
          solution:
            "Increase the number of turns of wire around the nail, and increase the current (for example by adding a second cell in series). Both strengthen the magnetic field.",
        },
      },
      questions: [
        {
          id: "esc9-u3-magnets-electromagnets-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The north pole of one bar magnet is brought close to the north pole of a second bar magnet. What happens?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The magnets lose their magnetism." },
              { id: "b", text: "The magnets repel each other." },
              { id: "c", text: "The magnets attract each other." },
              {
                id: "d",
                text: "Nothing happens because the poles are the same.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Forces between magnetic poles",
                statement: "Like poles repel and unlike poles attract.",
              },
            ],
            steps: [
              {
                reasoning: "Two north poles are like poles, so they repel.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The magnets repel each other.",
            commonErrors: [
              "Thinking that like poles attract, as with opposite electric charges.",
            ],
            examinerNote: "B1 for (b) only.",
          },
        },
        {
          id: "esc9-u3-magnets-electromagnets-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State three ways to increase the strength of an electromagnet made from a coil of wire connected to a battery.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Strength of an electromagnet",
                statement:
                  "The magnetic field is stronger with a larger current, more turns of wire and an iron core.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Increase the current, for example by using a higher voltage or more cells.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Increase the number of turns of wire in the coil.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Place a (soft) iron core inside the coil.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Increase the current; add more turns of wire; use an iron core.",
            commonErrors: [
              "Using a copper or plastic core, which is not magnetic.",
              "Suggesting a longer wire without increasing the number of turns.",
            ],
            examinerNote:
              "Allow 'more cells / bigger voltage' for the current. Reject 'use a bigger magnet'. Maximum 3 marks.",
          },
        },
        {
          id: "esc9-u3-magnets-electromagnets-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student wants to find out how the number of turns of wire in an electromagnet affects how many steel paper clips it can pick up. Describe how she could carry out the investigation, including two control variables.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement:
                  "Change one independent variable, measure the dependent variable and keep all other variables the same.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Change the number of turns of wire (independent variable), for example 10, 20, 30, 40 and 50 turns.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Measure the number of paper clips picked up (dependent variable) each time.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Keep two control variables the same, for example the current (or voltage), the type and size of the core, and the type of paper clips.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Repeat each measurement and calculate a mean to improve reliability.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Vary the number of turns, count the clips lifted, keep the current and core the same, and repeat to find a mean.",
            commonErrors: [
              "Changing the current at the same time as the number of turns.",
              "Describing the dependent variable as 'how strong' without a measurement.",
            ],
            examinerNote:
              "Allow any two sensible controls for the third mark. Allow 'repeat and average' (oe).",
          },
        },
        {
          id: "esc9-u3-magnets-electromagnets-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student uses a plotting compass to investigate the magnetic field around a bar magnet. A scrapyard also uses a large electromagnet on a crane to lift scrap iron.",
          parts: [
            {
              label: "a",
              prompt:
                "State the name of one other material, apart from iron, that is magnetic.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Describe how the student could use a plotting compass to draw a field line of the bar magnet.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State where the magnetic field of a bar magnet is strongest, and how the field lines show this.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain one advantage of using an electromagnet rather than a permanent magnet to move scrap iron.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Magnetic field",
                statement:
                  "A region where a magnetic material or magnet experiences a force. Field lines run from north to south and are closest together where the field is strongest.",
              },
              {
                kind: "principle",
                name: "Electromagnet",
                statement:
                  "An electromagnet is only magnetic while a current flows, so it can be switched on and off.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Nickel, cobalt or steel are magnetic.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Place the compass near one pole of the magnet and mark the position of the needle's two ends with dots.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Move the compass so that its tail is at the dot where the head was, and mark the new position of the head. Repeat.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Join the dots with a smooth line, and mark an arrow pointing from north to south.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "The field is strongest at the poles.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "The field lines are closest together there.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "An electromagnet can be switched off by turning off the current.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "So the crane can release the scrap iron where it is needed, whereas a permanent magnet would keep holding it.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) nickel (or cobalt, steel) (b) mark the needle's ends, move the compass along step by step, join the dots and add an arrow from N to S (c) at the poles, where the lines are closest together (d) it can be switched off to release the iron.",
            commonErrors: [
              "Saying the field is strongest in the middle of the magnet.",
              "Drawing field lines that cross or point from south to north.",
            ],
            examinerNote:
              "In (a) allow steel; reject aluminium and copper. In (d) allow 'strength can be varied' (oe) for the first mark with a linked use for the second.",
          },
        },
        {
          id: "esc9-u3-magnets-electromagnets-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The diagram shows the magnetic field lines around a bar magnet. Point A is close to one pole where the field lines are crowded together; point B is halfway along the magnet where the lines are far apart. A plotting compass is placed at each point in turn. Explain why the compass needle deflects more strongly at point A.",
          figure: labeledFigure({
            width: 340,
            height: 220,
            shapes: [
              { t: "rect", x: 60, y: 95, w: 90, h: 34, rx: 6, fill: "url(#g-rose)", stroke: "#be185d", strokeWidth: 2 },
              { t: "rect", x: 150, y: 95, w: 90, h: 34, rx: 6, fill: "url(#g-slate)", stroke: "#475569", strokeWidth: 2 },
              {
                t: "path",
                d: "M 105 95 Q 105 40 245 55 Q 280 80 262 115",
                fill: "none",
                stroke: "#2563eb",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 105 129 Q 105 185 245 170 Q 280 145 262 114",
                fill: "none",
                stroke: "#2563eb",
                strokeWidth: 2,
              },
              { t: "circle", cx: 75, cy: 60, r: 7, fill: "#f97316", stroke: "#c2410c", strokeWidth: 1.5 },
              { t: "circle", cx: 195, cy: 112, r: 7, fill: "#f97316", stroke: "#c2410c", strokeWidth: 1.5 },
            ],
            labels: [
              { text: "N", at: [105, 116], anchor: "middle" },
              { text: "S", at: [195, 116], anchor: "middle" },
              { text: "A — near pole", at: [75, 42], anchor: "middle" },
              { text: "B — middle", at: [195, 95], anchor: "middle" },
              { text: "field lines closest at the poles", at: [265, 40], anchor: "start" },
            ],
            caption:
              "Field lines are closest together where the magnetic field is strongest.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Magnetic field",
                statement:
                  "The region around a magnet where it exerts a force. Field lines run from north to south and are closest together where the field is strongest — at the poles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The magnetic field is strongest at the poles of a bar magnet.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "At point A, close to the pole, the field lines are crowded together, showing a stronger field than at B.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "A stronger field produces a larger force on the compass needle, so it deflects more.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "The field is strongest at the poles, where the field lines are closest together, so the compass needle experiences a bigger force and deflects more at A.",
            commonErrors: [
              "Saying the field is strongest in the middle of the magnet.",
              "Not linking the closeness of field lines to field strength.",
            ],
            examinerNote:
              "B1 for field strongest at poles. B1 for lines closest at A. B1 for bigger force / larger deflection linked to stronger field.",
          },
        },
      ],
    },
  ],
};
