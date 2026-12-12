import type { Lesson } from "../../../types.ts";
import {
  coordFigure,
  graphFigure,
  vectorFigure,
} from "../../cie-igcse-maths/figures.ts";

export const lesson53: Lesson = {
  id: "cipum-u5-lesson-5-3",
  code: "5-3",
  title: "Mechanics: Forces, Moments and Motion",
  goal: "I CAN resolve forces, apply equilibrium conditions and solve problems involving moments and motion.",
  standards: [
    "Cambridge Pre-U Mathematics 9794",
    "Applications of Mathematics: mechanics",
  ],
  vocabulary: [
    {
      term: "Force",
      definition: "Push or pull measured in newtons — vector quantity.",
    },
    {
      term: "Resolution",
      definition: "Breaking a force into horizontal and vertical components.",
    },
    {
      term: "Equilibrium",
      definition: "State where net force and net moment are both zero.",
    },
    {
      term: "Moment",
      definition:
        "Turning effect of a force — force × perpendicular distance from pivot.",
    },
    {
      term: "Friction",
      definition:
        "Force opposing motion — F ≤ μR where μ is coefficient of friction.",
    },
    {
      term: "Projectile",
      definition: "Object moving under gravity alone — parabolic trajectory.",
    },
  ],
  concepts: [
    {
      id: "cipum-u5-s1-mechanics",
      title: "Statics and dynamics",
      skill:
        "Resolve forces, apply equilibrium and moments, solve projectile problems.",
      lesson: {
        sections: [
          {
            heading: "Force resolution and equilibrium",
            figure: vectorFigure({
              points: { O: [0, 0] },
              arrows: [
                { from: [0, 0], to: [4, 2], label: "$F$" },
                { from: [4, 2], to: [4, 0], label: "$F\\sin\\theta$" },
                {
                  from: [0, 0],
                  to: [4, 0],
                  label: "$F\\cos\\theta$",
                  dashed: true,
                },
              ],
              view: { x: [-1, 6], y: [-1, 4] },
              caption:
                "Resolve $F$ into horizontal $F\\cos\\theta$ and vertical $F\\sin\\theta$ components.",
            }),
            body: "Any force F at angle θ resolves into Fcosθ (horizontal) and Fsinθ (vertical). For equilibrium: ΣFx = 0 and ΣFy = 0. Draw a free-body diagram — identify all forces including weight (mg) and normal reaction. Lami's theorem relates three forces in equilibrium via sines of angles between them.",
          },
          {
            heading: "Moments",
            figure: coordFigure({
              view: { x: [-1, 11], y: [-1, 5] },
              elements: [
                { t: "segment", from: [0, 2], to: [10, 2] },
                {
                  t: "point",
                  at: [0, 2],
                  label: "pivot",
                  labelOffset: [0, -0.6],
                },
                {
                  t: "point",
                  at: [8, 2],
                  label: "load $W$",
                  labelOffset: [0, 0.6],
                },
                { t: "segment", from: [8, 2], to: [8, 5], arrow: true },
                { t: "segment", from: [2, 2], to: [2, 4.5], arrow: true },
                {
                  t: "label",
                  at: [9, 4],
                  text: "moment $=W\\times8$",
                  anchor: "start",
                },
                { t: "label", at: [3, 3.8], text: "effort", anchor: "start" },
              ],
              caption:
                "Moment = force × perpendicular distance from pivot; $\\sum$ moments $=0$.",
            }),
            body: "Moment about a point = force × perpendicular distance. For equilibrium: Σmoments = 0 about any chosen pivot — choose a pivot where unknown forces act to eliminate them. Couples are pairs of equal opposite forces producing pure rotation. Moment of a couple = force × perpendicular distance between forces.",
          },
          {
            heading: "Projectile motion",
            figure: graphFigure({
              x: [0, 42],
              y: [0, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [5, 2.55],
                    [10, 4.4],
                    [15, 5.25],
                    [20, 5.1],
                    [25, 3.95],
                    [30, 2],
                    [35, 0.05],
                  ],
                  label: "trajectory",
                },
              ],
              caption:
                "Parabolic path: $x=u\\cos\\theta\\,t$, $y=u\\sin\\theta\\,t-\\frac12gt^2$.",
            }),
            body: "Projectile launched with velocity u at angle θ: horizontal vx = ucosθ (constant, no air resistance); vertical vy = usinθ − gt. Position: x = ucosθ·t, y = usinθ·t − ½gt². Time of flight T = 2usinθ/g; range R = u²sin2θ/g — maximum at 45°. Trajectory is parabolic.",
          },
        ],
        keyFormulas: [
          {
            name: "Resolution",
            statement:
              "$F_x = F\\cos\\theta$; $F_y = F\\sin\\theta$; equilibrium: $\\sum F_x = \\sum F_y = 0$",
          },
          {
            name: "Projectile",
            statement:
              "$R = \\frac{u^2\\sin 2\\theta}{g}$; $T = \\frac{2u\\sin\\theta}{g}$; max range at $\\theta = 45°$",
          },
        ],
        workedExample: {
          problem:
            "A particle is projected at 20 m/s at 30° to the horizontal. Find its range (g = 9.8).",
          solution:
            "$R = \\frac{20^2 \\sin 60°}{9.8} = \\frac{400 \\times 0.866}{9.8} \\approx 35.3$ m.",
          figure: graphFigure({
            x: [0, 36],
            y: [0, 6],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [9, 3.9],
                  [17.7, 5.1],
                  [26, 4.0],
                  [35.3, 0],
                ],
                label: "trajectory $u=20,\\theta=30°$",
              },
            ],
            caption: "Range $R\\approx35.3$ m.",
          }),
        },
      },
      questions: [
        {
          id: "cipum-u5-mec-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "A beam of length 4 m is pivoted at one end. A load of 60 N hangs at the far end and a support force acts vertically upward at 1 m from the pivot. Find the support force for equilibrium.",
          figure: coordFigure({
            view: { x: [-1, 6], y: [-1, 5] },
            elements: [
              { t: "segment", from: [0, 2], to: [4, 2] },
              {
                t: "point",
                at: [0, 2],
                label: "pivot",
                labelOffset: [0, -0.6],
              },
              { t: "segment", from: [4, 2], to: [4, 5], arrow: true },
              { t: "label", at: [4.4, 3.5], text: "$60$ N", anchor: "start" },
              { t: "segment", from: [1, 2], to: [1, 4], arrow: true },
              { t: "label", at: [1.4, 3.2], text: "$F$", anchor: "start" },
            ],
            caption: "Take moments about the pivot: $4\\times60=1\\times F$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "$F$ (N)", answer: 240 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moments",
                statement: "$\\sum$ moments about pivot $=0$.",
              },
            ],
            steps: [
              {
                reasoning: "$4\\times60=1\\times F \\Rightarrow F=240$ N.",
                marks: 2,
                markCode: "M",
              },
              { reasoning: "Answer: $240$ N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$240$ N",
          },
        },
        {
          id: "cipum-u5-mec-q18",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is projected at $15$ m/s at $45°$ to the horizontal. Find its time of flight and range (take $g=9.8$ m/s²).",
          figure: graphFigure({
            x: [0, 24],
            y: [0, 8],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5.75, 4.05],
                  [11.5, 5.75],
                  [17.25, 4.05],
                  [23, 0],
                ],
                label: "trajectory $u=15,\\theta=45°$",
              },
            ],
            caption:
              "Max height $\\approx5.75$ m at $x\\approx11.5$ m; range $\\approx23$ m.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Projectile",
                statement:
                  "$T=\\frac{2u\\sin\\theta}{g}$; $R=\\frac{u^2\\sin2\\theta}{g}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$T=\\frac{2\\times15\\times\\sin45°}{9.8}=\\frac{21.21}{9.8}\\approx2.16$ s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$R=\\frac{225\\times\\sin90°}{9.8}=\\frac{225}{9.8}\\approx23.0$ m.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Answer: $T\\approx2.16$ s; $R\\approx23.0$ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T\\approx2.16$ s; $R\\approx23$ m",
          },
        },
        {
          id: "cipum-u5-mec-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A force of 10 N acts at 60° to the horizontal. Its horizontal component is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 N" },
              { id: "b", text: "8.66 N" },
              { id: "c", text: "5 N" },
              { id: "d", text: "5.77 N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Force resolution",
                statement: "$F_x = F\\cos\\theta$; $F_y = F\\sin\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "$F_x = 10\\cos 60° = 10 \\times 0.5 = 5$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 N",
          },
        },
        {
          id: "cipum-u5-mec-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three forces act on a particle in equilibrium: 3 N east, 4 N north, and a third force. Find the third force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Equilibrium",
                statement:
                  "$\\sum F_x = \\sum F_y = 0$ — third force balances the resultant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resultant of known forces: $\\sqrt{3^2 + 4^2} = 5$ N at $\\tan^{-1}(4/3) = 53.1°$ north of east.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Third force = 5 N at 53.1° south of west (opposite direction).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 N at 53.1° south of west",
          },
        },
        {
          id: "cipum-u5-mec-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A uniform beam AB of length 4 m and weight 200 N is supported at A and B. A load of 300 N hangs at the midpoint. Find the reactions at A and B.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Moments",
                statement:
                  "Σmoments = 0 about pivot; choose pivot to eliminate unknowns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "By symmetry, reactions equal: each supports half of total 500 N = 250 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify with moments about A: $R_B \\times 4 = 200 \\times 2 + 300 \\times 2 = 1000$, so $R_B = 250$ N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R_A = 500 - 250 = 250$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R_A = R_B = 250$ N",
          },
        },
        {
          id: "cipum-u5-mec-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A projectile is fired at 30 m/s at 45°. Find (a) time of flight, (b) maximum height, (c) range. Take g = 9.8 m/s².",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Projectile motion",
                statement:
                  "Separate horizontal (constant) and vertical (accelerated) components.",
              },
            ],
            steps: [
              {
                reasoning: "$u_x = u_y = 30\\sin 45° \\approx 21.21$ m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(a) $T = 2u_y/g = 2 \\times 21.21/9.8 \\approx 4.33$ s; (b) $H = u_y^2/2g = 21.21^2/19.6 \\approx 22.96$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) $R = u_x \\times T = 21.21 \\times 4.33 \\approx 91.8$ m (or $u^2\\sin 90°/g = 900/9.8$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers: T ≈ 4.33 s, H ≈ 23.0 m, R ≈ 91.8 m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "T ≈ 4.33 s; H ≈ 23.0 m; R ≈ 91.8 m",
          },
        },
        {
          id: "cipum-u5-mec-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A force of 20 N acts at 30° to the horizontal. Its vertical component is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 N" },
              { id: "b", text: "17.3 N" },
              { id: "c", text: "5 N" },
              { id: "d", text: "20 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Force resolution",
                statement: "$F_y = F\\sin\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "$F_y = 20\\sin 30° = 20 \\times 0.5 = 10$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 N",
          },
        },
        {
          id: "cipum-u5-mec-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two forces of 3 N east and 4 N north act on a particle. What is the magnitude of the force needed for equilibrium?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Equilibrium",
                statement:
                  "The balancing force equals the resultant in magnitude, opposite in direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resultant $= \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Required force $= 5$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 N",
          },
        },
        {
          id: "cipum-u5-mec-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A uniform beam AB of length 8 m and weight 400 N is supported at A and B. A load of 300 N hangs 2 m from A. Find the reactions at A and B.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Moments",
                statement: "$\\sum M = 0$ about a chosen pivot; $\\sum F = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moments about A: $R_B \\times 8 = 400 \\times 4 + 300 \\times 2 = 2200$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R_B = \\frac{2200}{8} = 275$ N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R_A = 400 + 300 - 275 = 425$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R_A = 425$ N, $R_B = 275$ N",
          },
        },
        {
          id: "cipum-u5-mec-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A force of 10 N acts at right angles to a lever arm of length 3 m. What is its moment about the pivot?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7 N m" },
              { id: "b", text: "30 N m" },
              { id: "c", text: "3.33 N m" },
              { id: "d", text: "13 N m" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Moment",
                statement: "Moment = force × perpendicular distance.",
              },
            ],
            steps: [
              {
                reasoning: "Moment $= 10 \\times 3 = 30$ N m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 N m",
          },
        },
        {
          id: "cipum-u5-mec-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block on a rough surface has normal reaction $R = 50$ N and coefficient of friction $\\mu = 0.4$. What is the maximum frictional force?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Friction",
                statement: "Maximum friction $F = \\mu R$.",
              },
            ],
            steps: [
              {
                reasoning: "$F_{\\max} = 0.4 \\times 50$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F_{\\max} = 20$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 N",
          },
        },
        {
          id: "cipum-u5-mec-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Three forces act on a particle in equilibrium: 10 N east, 10 N at 120° to the east direction, and a third force. Find the magnitude and direction of the third force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Equilibrium",
                statement:
                  "Resolve forces into components; $\\sum F_x = \\sum F_y = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$F_1 = (10, 0)$; $F_2 = (10\\cos 120°, 10\\sin 120°) = (-5, 5\\sqrt{3})$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Resultant $= (10 - 5, 5\\sqrt{3}) = (5, 5\\sqrt{3})$; magnitude $= \\sqrt{25 + 75} = 10$ N at $\\tan^{-1}(\\sqrt{3}) = 60°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Third force must be equal and opposite: 10 N at $60° + 180° = 240°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Third force: 10 N at 240° to the east direction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 N at 240°",
          },
        },
        {
          id: "cipum-u5-mec-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The range of a projectile is maximum when it is launched at an angle of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$30°$" },
              { id: "b", text: "$45°$" },
              { id: "c", text: "$90°$" },
              { id: "d", text: "$60°$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Projectile range",
                statement:
                  "$R = \\frac{u^2\\sin 2\\theta}{g}$ is maximised when $\\sin 2\\theta = 1$, i.e. $\\theta = 45°$.",
              },
            ],
            steps: [
              {
                reasoning: "Maximum range occurs at $\\theta = 45°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$45°$",
          },
        },
        {
          id: "cipum-u5-mec-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A projectile is launched at 20 m/s at 30° to the horizontal. Find its time of flight (take $g = 9.8$ m/s²).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.040816, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Projectile motion",
                statement: "$T = \\frac{2u\\sin\\theta}{g}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$T = \\frac{2 \\times 20 \\times \\sin 30°}{9.8} = \\frac{20}{9.8}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T \\approx 2.04$ s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T \\approx 2.04$ s",
          },
        },
        {
          id: "cipum-u5-mec-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A projectile is launched at 25 m/s at 60° to the horizontal on level ground. Find its range (take $g = 9.8$ m/s²).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 55.234694, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Projectile range",
                statement: "$R = \\frac{u^2\\sin 2\\theta}{g}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$R = \\frac{25^2 \\sin 120°}{9.8} = \\frac{625 \\times 0.8660}{9.8}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R \\approx 55.2$ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R \\approx 55.2$ m",
          },
        },
        {
          id: "cipum-u5-mec-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The moment of a couple is equal to:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Force × perpendicular distance between the forces",
              },
              { id: "b", text: "Force × mass" },
              { id: "c", text: "Force × velocity" },
              { id: "d", text: "Force × time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Couple",
                statement:
                  "A couple is two equal opposite forces; its moment is $F \\times d$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moment of a couple $= F \\times$ perpendicular separation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F \\times d$",
          },
        },
        {
          id: "cipum-u5-mec-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A force has horizontal component $16$ N and vertical component $12$ N. Its magnitude is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 N" },
              { id: "b", text: "28 N" },
              { id: "c", text: "\\sqrt{28} N" },
              { id: "d", text: "14 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Force resolution",
                statement: "$F = \\sqrt{F_x^2 + F_y^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$F = \\sqrt{16^2 + 12^2} = \\sqrt{256 + 144} = \\sqrt{400} = 20$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 N",
          },
        },
        {
          id: "cipum-u5-mec-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A projectile is launched at 15 m/s at 40° to the horizontal on level ground. Find its range and maximum height (take $g = 9.8$ m/s²).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Projectile motion",
                statement:
                  "$R = \\frac{u^2\\sin 2\\theta}{g}$; $H = \\frac{u^2\\sin^2\\theta}{2g}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Range: $R = \\frac{15^2 \\sin 80°}{9.8} = \\frac{225 \\times 0.9848}{9.8}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R \\approx 22.6$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Max height: $H = \\frac{225 \\sin^2 40°}{19.6} = \\frac{225 \\times 0.4132}{19.6}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$H \\approx 4.74$ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R \\approx 22.6$ m; $H \\approx 4.74$ m",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cipum-u5-mechanics-notes",
      title: "Mechanics — revision notes",
      summary: "Force resolution, equilibrium, moments, projectile motion.",
      sections: [
        {
          heading: "Key skills",
          body: "Always draw a free-body diagram first. For moments, choose a pivot at an unknown force to simplify. For projectiles, treat horizontal and vertical motion independently — only vertical has acceleration.",
        },
        {
          heading: "Exam tips",
          body: "Check units throughout — forces in N, distances in m, g = 9.8 or 9.81. For equilibrium problems, both ΣF = 0 and ΣM = 0 must hold — don't forget either condition.",
        },
      ],
    },
  ],
};
