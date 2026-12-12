import type { Lesson } from "../../../types.ts";
import { sectorFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson32: Lesson = {
  id: "aasl-u3-lesson-3-2",
  code: "3-2",
  title: "Radians and the Unit Circle",
  goal: "I CAN use radian measure for arcs and sectors, use the unit circle to find exact trigonometric values, and apply the Pythagorean and double angle identities.",
  standards: ["SL 3.4", "SL 3.5", "SL 3.6"],
  vocabulary: [
    {
      term: "Radian",
      definition:
        "The angle subtended at the centre of a circle by an arc equal in length to the radius; $\\pi$ radians $=180^\\circ$.",
    },
    {
      term: "Arc length",
      definition: "$l=r\\theta$, where $\\theta$ is in radians.",
    },
    {
      term: "Sector area",
      definition: "$A=\\frac12r^2\\theta$, where $\\theta$ is in radians.",
    },
    {
      term: "Unit circle",
      definition:
        "The circle of radius $1$ centred at the origin, where the point at angle $\\theta$ is $(\\cos\\theta,\\sin\\theta)$.",
    },
    {
      term: "Pythagorean identity",
      definition: "$\\sin^2\\theta+\\cos^2\\theta=1$ for all $\\theta$.",
    },
    {
      term: "Double angle identity",
      definition:
        "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$ and $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta$.",
    },
  ],
  concepts: [
    {
      id: "aasl-u3-radians",
      title: "Radians, arc length and sector area",
      skill:
        "Convert between degrees and radians and use $l=r\\theta$ and $A=\\frac12r^2\\theta$.",
      lesson: {
        sections: [
          {
            heading: "Radian measure",
            body: "Since $180^\\circ=\\pi$ radians, multiply degrees by $\\frac{\\pi}{180}$ to get radians and radians by $\\frac{180}{\\pi}$ to get degrees. Common values: $30^\\circ=\\frac\\pi6$, $45^\\circ=\\frac\\pi4$, $60^\\circ=\\frac\\pi3$, $90^\\circ=\\frac\\pi2$.",
          },
          {
            heading: "Arcs and sectors",
            body: "For a sector of radius $r$ and angle $\\theta$ radians: arc length $l=r\\theta$, sector area $A=\\frac12r^2\\theta$. The perimeter of a sector is $2r+r\\theta$. The area of a segment is the sector area minus the triangle area $\\frac12r^2\\sin\\theta$.",
          },
        ],
        keyFormulas: [
          { name: "Arc length", statement: "$l=r\\theta$" },
          { name: "Sector area", statement: "$A=\\frac12r^2\\theta$" },
        ],
        workedExample: {
          problem:
            "A sector has radius $6$ and angle $\\frac\\pi3$. Find its arc length and area.",
          solution:
            "$l=6\\times\\frac\\pi3=2\\pi$. $A=\\frac12(36)\\frac\\pi3=6\\pi$.",
          figure: sectorFigure(6, 60, {
            caption:
              "Radius $6$ and angle $60^\\circ=\\frac\\pi3$ radians: $l=r\\theta$, $A=\\frac12r^2\\theta$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u3-radians-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Convert $150^\\circ$ to radians.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{2\\pi}{3}$" },
              { id: "b", text: "$\\dfrac{5\\pi}{3}$" },
              { id: "c", text: "$\\dfrac{5\\pi}{6}$" },
              { id: "d", text: "$\\dfrac{3\\pi}{4}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees to radians",
                statement:
                  "$\\theta_{\\text{rad}}=\\theta^\\circ\\times\\frac\\pi{180}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $\\frac{\\pi}{180}$ and simplify.",
                working: "150\\times\\frac\\pi{180}=\\frac{5\\pi}{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\frac{5\\pi}{6}$",
            commonErrors: [
              "Simplifying $\\frac{150}{180}$ incorrectly to $\\frac{3}{4}$ or $\\frac23$.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A sector of a circle has radius $6$ cm and angle $\\dfrac{\\pi}{3}$ radians. Find the exact perimeter of the sector. Enter the perimeter in terms of $\\pi$ as the coefficient of $\\pi$ and the constant: perimeter $=c+k\\pi$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$c$", answer: 12 },
              { label: "$k$", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Arc length.",
                working: "l=6\\times\\frac\\pi3=2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The perimeter includes two radii.",
                working: "P=6+6+2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "P=12+2\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12+2\\pi$ cm",
            commonErrors: ["Omitting the two straight edges."],
          },
        },
        {
          id: "aasl-u3-radians-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A sector $OAB$ has radius $r$ and angle $\\dfrac{2\\pi}{3}$. The sector has area $12\\pi$. Find (a) the value of $r$ (b) the exact arc length $AB$ (in terms of $\\pi$, enter the coefficient).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 6 },
              { label: "(b) coefficient of $\\pi$ in $AB$", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the area equation.",
                working:
                  "\\tfrac12r^2\\cdot\\frac{2\\pi}3=12\\pi\\Rightarrow\\frac{\\pi r^2}{3}=12\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve (radius positive).",
                working: "r^2=36,\\ r=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Arc length.",
                working: "l=6\\times\\frac{2\\pi}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "l=4\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=6$ (b) $4\\pi$",
            commonErrors: ["Omitting the $\\frac12$ in the area formula."],
          },
        },
        {
          id: "aasl-u3-radians-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The diagram (described) shows a circle with centre $O$ and radius $8$ cm. Chord $AB$ subtends an angle $\\theta=1.2$ radians at $O$. The shaded region is the minor segment bounded by the chord $AB$ and the arc $AB$.",
          parts: [
            {
              label: "a",
              prompt: "Find the length of the arc $AB$.",
              marks: 2,
            },
            { label: "b", prompt: "Find the area of sector $OAB$.", marks: 2 },
            {
              label: "c",
              prompt: "Find the area of triangle $OAB$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Hence find the area of the shaded segment.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Find the perimeter of the shaded segment.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length and sector area",
                statement: "$l=r\\theta$, $A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Triangle area",
                statement: "$A=\\frac12r^2\\sin\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use $l=r\\theta$.",
                working: "l=8\\times1.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "l=9.6\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $A=\\frac12r^2\\theta$.",
                working: "A=\\tfrac12(64)(1.2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "A=38.4\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $\\frac12r^2\\sin\\theta$ (GDC in radians).",
                working: "A=\\tfrac12(64)\\sin1.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate: $\\sin1.2=0.93204$.",
                working: "A=29.8\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Subtract the triangle from the sector.",
                working: "38.4-29.825=8.57\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Chord length by the cosine rule or $2r\\sin\\frac\\theta2$.",
                working: "AB=2(8)\\sin0.6=16(0.56464)=9.03",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Perimeter is arc plus chord.",
                working: "P=9.6+9.034",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "P=18.6\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $9.6$ cm (b) $38.4$ cm$^2$ (c) $29.8$ cm$^2$ (d) $8.57$ cm$^2$ (e) $18.6$ cm",
            commonErrors: [
              "Calculator in degree mode.",
              "Subtracting the triangle from the whole circle.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Convert $210^\\circ$ to radians.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{7\\pi}{6}$" },
              { id: "b", text: "$\\dfrac{5\\pi}{6}$" },
              { id: "c", text: "$\\dfrac{4\\pi}{3}$" },
              { id: "d", text: "$\\dfrac{7\\pi}{4}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees to radians",
                statement:
                  "$\\theta_{\\text{rad}}=\\theta^\\circ\\times\\frac{\\pi}{180}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $\\frac{\\pi}{180}$.",
                working: "210\\times\\frac{\\pi}{180}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "\\frac{210\\pi}{180}=\\frac{7\\pi}{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{7\\pi}{6}$",
            commonErrors: ["Simplifying $\\frac{210}{180}$ incorrectly."],
          },
        },
        {
          id: "aasl-u3-radians-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A sector of a circle has radius $10$ cm and angle $0.8$ radians. Find the exact arc length.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$80$ cm" },
              { id: "b", text: "$0.08$ cm" },
              { id: "c", text: "$4$ cm" },
              { id: "d", text: "$8$ cm" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$ with $\\theta$ in radians",
              },
            ],
            steps: [
              {
                reasoning: "Apply $l=r\\theta$.",
                working: "l=10\\times0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "l=8\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $8$ cm",
            commonErrors: ["Dividing by $\\theta$ instead of multiplying."],
          },
        },
        {
          id: "aasl-u3-radians-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A sector of a circle has radius $5$ cm and angle $2.4$ radians. Find the area of the sector.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$ cm$^2$" },
              { id: "b", text: "$60$ cm$^2$" },
              { id: "c", text: "$15$ cm$^2$" },
              { id: "d", text: "$30$ cm$^2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A=\\frac12r^2\\theta$ with $\\theta$ in radians",
              },
            ],
            steps: [
              {
                reasoning: "Apply the sector area formula.",
                working: "A=\\frac12(5^2)(2.4)=\\frac12(25)(2.4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "A=30\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $30$ cm$^2$",
            commonErrors: ["Omitting the factor $\\frac12$ (giving $60$)."],
          },
        },
        {
          id: "aasl-u3-radians-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Convert $\\dfrac{5\\pi}{6}$ radians to degrees.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$120^\\circ$" },
              { id: "b", text: "$210^\\circ$" },
              { id: "c", text: "$75^\\circ$" },
              { id: "d", text: "$150^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Radians to degrees",
                statement:
                  "$\\theta^\\circ=\\theta_{\\text{rad}}\\times\\frac{180}{\\pi}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $\\frac{180}{\\pi}$.",
                working: "\\frac{5\\pi}{6}\\times\\frac{180}{\\pi}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "5\\times30=150^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $150^\\circ$",
            commonErrors: [
              "Multiplying by $\\frac{\\pi}{180}$ instead of $\\frac{180}{\\pi}.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A sector of a circle has radius $7$ cm and angle $\\dfrac{\\pi}{2}$ radians. Find the perimeter of the sector.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$14+\\dfrac{7\\pi}{2}$ cm" },
              { id: "b", text: "$14+7\\pi$ cm" },
              { id: "c", text: "$7+\\dfrac{7\\pi}{2}$ cm" },
              { id: "d", text: "$14+\\dfrac{7\\pi}{4}$ cm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Arc length is $7\\times\\frac\\pi2=\\frac{7\\pi}{2}$; perimeter adds the two radii.",
                working: "l=\\frac{7\\pi}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the two straight edges.",
                working: "P=7+7+\\frac{7\\pi}{2}=14+\\frac{7\\pi}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $14+\\frac{7\\pi}{2}$ cm",
            commonErrors: ["Counting only one radius in the perimeter."],
          },
        },
        {
          id: "aasl-u3-radians-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A sector of a circle has radius $6$ cm and angle $\\dfrac{\\pi}{3}$ radians. Find the area of the minor segment cut off by the chord.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12\\pi-9\\sqrt3$ cm$^2$" },
              { id: "b", text: "$6\\pi-18$ cm$^2$" },
              { id: "c", text: "$6\\pi-\\dfrac{9\\pi}{2}$ cm$^2$" },
              { id: "d", text: "$6\\pi-9\\sqrt3$ cm$^2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Triangle area",
                statement: "$A=\\frac12r^2\\sin\\theta$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sector area is $6\\pi$; triangle area is $\\frac12(36)\\sin\\frac\\pi3=9\\sqrt3$.",
                working:
                  "A_{\\text{sector}}=6\\pi,\\quad A_{\\text{triangle}}=9\\sqrt3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the triangle from the sector.",
                working: "A_{\\text{segment}}=6\\pi-9\\sqrt3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $6\\pi-9\\sqrt3$ cm$^2$",
            commonErrors: [
              "Subtracting the triangle from the whole circle instead of the sector.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "An angle is $\\theta=2.5$ radians.",
          parts: [
            {
              label: "a",
              prompt:
                "Convert $\\theta$ to degrees, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A sector has radius $8$ cm and angle $\\theta$. Find its arc length.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\theta$ in degrees (3 s.f.)",
                answer: 143.2,
                tolerance: 0.05,
              },
              { label: "(b) Arc length (cm)", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Radians to degrees",
                statement:
                  "$\\theta^\\circ=\\theta_{\\text{rad}}\\times\\frac{180}{\\pi}$",
              },
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Multiply by $\\frac{180}{\\pi}$.",
                working: "\\theta=2.5\\times\\frac{180}{\\pi}=143.24^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Round to 3 s.f.",
                working: "\\theta=143^\\circ\\ (143.2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $l=r\\theta$.",
                working: "l=8\\times2.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "l=20\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $143^\\circ$ (b) $20$ cm",
            commonErrors: ["Using degree-mode formulas for the arc length."],
          },
        },
        {
          id: "aasl-u3-radians-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A sector of a circle has angle $\\dfrac{\\pi}{3}$ radians and perimeter $20$ cm. Find its radius, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Radius (cm, 3 s.f.)", answer: 6.56, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector perimeter",
                statement: "$P=2r+r\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Write the perimeter in terms of $r$.",
                working: "P=2r+r\\times\\frac\\pi3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to $20$ and factorise.",
                working: "r\\left(2+\\frac\\pi3\\right)=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "r=\\frac{20}{2+\\pi/3}=\\frac{60}{6+\\pi}=6.56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r=6.56$ cm",
            commonErrors: [
              "Using $P=r+r\\theta$ (forgetting one radius).",
              "Using $\\frac\\pi3$ degrees instead of radians in the formula.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A sector of a circle has radius $8$ cm and area $24\\pi$ cm$^2$. Find (a) its angle in radians (b) the coefficient of $\\pi$ in its arc length.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Angle (radians)", answer: 2.356, tolerance: 0.001 },
              { label: "(b) Coefficient of $\\pi$ in arc length", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the area equation.",
                working:
                  "\\frac12(8^2)\\theta=24\\pi\\Rightarrow32\\theta=24\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\theta$.",
                working: "\\theta=\\frac{3\\pi}{4}=2.356",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply $l=r\\theta$.",
                working: "l=8\\times\\frac{3\\pi}{4}=6\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coefficient.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac{3\\pi}{4}$ (b) $6\\pi$ cm",
            commonErrors: [
              "Forgetting the factor $\\frac12$ in the area formula.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A sector of a circle has radius $12$ cm and area $36\\pi$ cm$^2$. Find (a) its angle in radians (b) the constant term and the coefficient of $\\pi$ in its perimeter, written as $P=c+k\\pi$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Angle (radians)", answer: 1.571, tolerance: 0.001 },
              { label: "(b) Constant term $c$", answer: 24 },
              { label: "(c) Coefficient $k$", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Sector perimeter",
                statement: "$P=2r+r\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the area equation.",
                working:
                  "\\frac12(12^2)\\theta=36\\pi\\Rightarrow72\\theta=36\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\theta$.",
                working: "\\theta=\\frac\\pi2=1.571",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Arc length is $12\\times\\frac\\pi2=6\\pi$, so the perimeter is $24+6\\pi$.",
                working: "P=2(12)+6\\pi=24+6\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Read off the constant and coefficient.",
                working: "c=24,\\quad k=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac\\pi2$ (b) $c=24$, $k=6$",
            commonErrors: ["Forgetting the two radii in the perimeter."],
          },
        },
        {
          id: "aasl-u3-radians-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A sector $OAB$ of a circle has centre $O$, radius $10$ cm and angle $\\theta=1.1$ radians.",
          parts: [
            {
              label: "a",
              prompt: "Find the length of the arc $AB$.",
              marks: 2,
            },
            { label: "b", prompt: "Find the area of sector $OAB$.", marks: 2 },
            {
              label: "c",
              prompt: "Find the area of triangle $OAB$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Hence find the area of the minor segment bounded by the chord $AB$ and the arc $AB$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Find the length of the chord $AB$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length and sector area",
                statement: "$l=r\\theta$, $A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Triangle area and chord",
                statement:
                  "$A=\\frac12r^2\\sin\\theta$; chord $=2r\\sin\\frac\\theta2$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply $l=r\\theta$.",
                working: "l=10\\times1.1=11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the answer.",
                working: "11\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $A=\\frac12r^2\\theta$.",
                working: "A=\\frac12(100)(1.1)=55",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the answer.",
                working: "55\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Apply the triangle area formula with $\\theta=1.1$ in radians.",
                working: "A=\\frac12(100)\\sin1.1=50(0.8912)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "A=44.6\\text{ cm}^2\\ (3\\text{ s.f.})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Subtract the triangle from the sector.",
                working: "55-44.56=10.4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the answer.",
                working: "10.4\\text{ cm}^2\\ (3\\text{ s.f.})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Use the chord formula $2r\\sin\\frac\\theta2$.",
                working: "AB=2(10)\\sin0.55=20(0.5227)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "AB=10.5\\text{ cm\\ (3\\text{ s.f.})}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $11$ cm (b) $55$ cm$^2$ (c) $44.6$ cm$^2$ (d) $10.4$ cm$^2$ (e) $10.5$ cm",
            commonErrors: [
              "Calculator in degree mode when evaluating $\\sin1.1$.",
              "Using $r\\theta$ for the chord length.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A sector of a circle has radius $r$ and angle $\\theta$ radians. Its perimeter is $20$ and its area is $24$.",
          parts: [
            { label: "a", prompt: "Show that $2r^2-20r+48=0$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the two possible values of $r$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the corresponding values of $\\theta$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Find the corresponding arc lengths.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain why both solutions give valid sectors.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector perimeter and area",
                statement: "$P=2r+r\\theta$, $A=\\frac12r^2\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From the perimeter, $r\\theta=20-2r$; from the area, $r^2\\theta=48$, so $r\\theta=\\frac{48}{r}$.",
                working: "\\frac{48}{r}=20-2r",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Multiply by $r$ and rearrange (AG).",
                working: "48=20r-2r^2\\Rightarrow2r^2-20r+48=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Solve the quadratic.",
                working:
                  "r=\\frac{20\\pm\\sqrt{400-384}}{4}=\\frac{20\\pm4}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate both roots.",
                working: "r=4\\text{ or }r=6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $\\theta=\\frac{48}{r^2}$ for each radius.",
                working:
                  "\\theta=\\frac{48}{16}=3\\text{ or }\\theta=\\frac{48}{36}=\\frac43",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the values.",
                working: "\\theta=3\\text{ or }\\theta=\\frac43",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Arc length is $r\\theta$.",
                working: "l=4(3)=12\\text{ or }l=6\\times\\frac43=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the values.",
                working: "l=12\\text{ or }l=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "A valid sector needs $0<\\theta<2\\pi$ and positive $r$; both pairs satisfy this.",
                working: "3<2\\pi\\text{ and }\\frac43<2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Conclude both are valid.",
                working: "Both solutions give valid sectors.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $r=4$ or $r=6$ (c) $\\theta=3$ or $\\theta=\\frac43$ (d) $l=12$ or $l=8$ (e) both angles are between $0$ and $2\\pi$",
            commonErrors: [
              "Assuming only one solution exists and rejecting the second root.",
              "Confusing the perimeter $2r+r\\theta$ with the area formula.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The diagram shows a sector of radius $5$ and angle $72^\\circ$. Find the length of the arc $AB$.",
          figure: sectorFigure(5, 72, {
            caption:
              "Sector of radius $5$ with angle $72^\\circ=\\frac{2\\pi}{5}$ radians.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\pi$" },
              { id: "b", text: "$2\\pi$" },
              { id: "c", text: "$4\\pi$" },
              { id: "d", text: "$\\frac{5\\pi}{2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$l=r\\theta$, with $\\theta$ in radians.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert the angle: $\\theta=72\\times\\frac{\\pi}{180}=\\frac{2\\pi}{5}$.",
                working: "\\theta=\\frac{2\\pi}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $l=r\\theta$.",
                working: "l=5\\times\\frac{2\\pi}{5}=2\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $l=2\\pi$",
            commonErrors: [
              "Using $\\theta=72$ radians directly, or using degrees in $l=r\\theta$.",
            ],
          },
        },
        {
          id: "aasl-u3-radians-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The diagram shows a sector of radius $8$ and angle $45^\\circ$. (a) Find the perimeter of the sector, correct to 3 significant figures. (b) Find the area of the segment cut off by the chord $AB$.",
          figure: sectorFigure(8, 45, {
            chord: true,
            caption:
              "Sector of radius $8$ with angle $45^\\circ=\\frac\\pi4$ radians; $AB$ is the chord.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Perimeter", answer: 22.3, tolerance: 0.05 },
              { label: "(b) Segment area", answer: 2.51, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector",
                statement: "$l=r\\theta$, $A=\\frac12r^2\\theta$",
              },
              {
                kind: "formula",
                name: "Segment",
                statement:
                  "Segment area $=$ sector area $-\\frac12r^2\\sin\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Arc length $l=8\\times\\frac\\pi4=2\\pi$; perimeter $=2r+l$.",
                working: "P=16+2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate to 3 s.f.",
                working: "P=22.3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sector area minus triangle area.",
                working:
                  "A_{\\text{seg}}=\\frac12(64)\\frac\\pi4-\\frac12(64)\\sin45^\\circ=8\\pi-32\\sin45^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "A_{\\text{seg}}=25.13-22.63=2.51",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $22.3$ (b) $2.51$",
            commonErrors: [
              "Forgetting the two radii in the perimeter.",
              "Subtracting $\\frac12r^2$ instead of $\\frac12r^2\\sin\\theta$ for the triangle.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u3-unit-circle",
      title: "Unit circle, exact values and identities",
      skill:
        "Use the unit circle for exact values, and the Pythagorean and double angle identities.",
      lesson: {
        sections: [
          {
            heading: "Exact values",
            body: "On the unit circle, $\\cos\\theta$ is the $x$-coordinate and $\\sin\\theta$ the $y$-coordinate, with $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$. Key values: $\\sin\\frac\\pi6=\\frac12$, $\\sin\\frac\\pi4=\\frac{\\sqrt2}2$, $\\sin\\frac\\pi3=\\frac{\\sqrt3}2$, and $\\cos$ has the reversed values. Use quadrant signs (ASTC) and reference angles for other angles, e.g. $\\sin\\frac{5\\pi}6=\\frac12$.",
          },
          {
            heading: "Identities",
            body: "From the unit circle, $\\sin^2\\theta+\\cos^2\\theta=1$. The double angle identities are $\\sin2\\theta=2\\sin\\theta\\cos\\theta$ and $\\cos2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta$. To find $\\cos\\theta$ from $\\sin\\theta$, use the identity and decide the sign from the quadrant.",
          },
        ],
        keyFormulas: [
          {
            name: "Pythagorean identity",
            statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
          },
          {
            name: "Double angle",
            statement:
              "$\\sin2\\theta=2\\sin\\theta\\cos\\theta,\\ \\cos2\\theta=1-2\\sin^2\\theta$",
          },
        ],
        workedExample: {
          problem:
            "Given $\\sin\\theta=\\frac35$ and $\\theta$ acute, find $\\cos\\theta$.",
          solution:
            "$\\cos^2\\theta=1-\\frac9{25}=\\frac{16}{25}$, and as $\\theta$ is acute $\\cos\\theta=\\frac45$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.4, 1.4], y: [-1.4, 1.4] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 1 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [-0.3, -0.3] },
              {
                t: "point",
                at: [0.8, 0.6],
                label: "P",
                labelOffset: [0.35, 0.35],
              },
              { t: "segment", from: [0, 0], to: [0.8, 0.6] },
              { t: "segment", from: [0.8, 0.6], to: [0.8, 0], dashed: true },
              { t: "segment", from: [0.8, 0.6], to: [0, 0.6], dashed: true },
              { t: "label", at: [0.4, -0.35], text: "$\\cos\\theta=\\frac45$" },
              {
                t: "label",
                at: [-0.85, 0.35],
                text: "$\\sin\\theta=\\frac35$",
              },
            ],
            caption:
              "With $\\sin\\theta=\\frac35$ and $\\theta$ acute, the point $P=(\\cos\\theta,\\sin\\theta)=\\left(\\frac45,\\frac35\\right)$ lies on the unit circle.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u3-unit-circle-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Write down the exact value of $\\cos\\dfrac{\\pi}{3}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{\\sqrt3}{2}$" },
              { id: "b", text: "$\\dfrac{\\sqrt2}{2}$" },
              { id: "c", text: "$\\sqrt3$" },
              { id: "d", text: "$\\dfrac12$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exact values",
                statement: "$\\cos\\frac\\pi3=\\frac12$",
              },
            ],
            steps: [
              {
                reasoning: "Use the exact value of cosine at $60^\\circ$.",
                working: "\\cos\\frac\\pi3=\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac12$",
            commonErrors: [
              "Confusing with $\\sin\\frac\\pi3=\\frac{\\sqrt3}2$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Given that $\\sin\\theta=\\dfrac{3}{5}$ and $\\theta$ is acute, find the exact value of $\\sin2\\theta$.",
          response: {
            type: "numeric",
            parts: [{ label: "$\\sin2\\theta$", answer: 0.96 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\cos\\theta>0$ (acute).",
                working: "\\cos\\theta=\\sqrt{1-\\frac9{25}}=\\frac45",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the double angle formula.",
                working:
                  "\\sin2\\theta=2\\left(\\frac35\\right)\\left(\\frac45\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\sin2\\theta=\\frac{24}{25}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin2\\theta=\\frac{24}{25}$",
            commonErrors: ["Writing $\\sin2\\theta=2\\sin\\theta=\\frac65$."],
          },
        },
        {
          id: "aasl-u3-unit-circle-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Given that $\\cos\\theta=-\\dfrac{1}{3}$ and $\\dfrac\\pi2<\\theta<\\pi$, find the exact value of (a) $\\sin\\theta$ (b) $\\cos2\\theta$. Enter decimal values to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\sin\\theta$", answer: 0.943, tolerance: 0.001 },
              {
                label: "(b) $\\cos2\\theta$",
                answer: -0.778,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta=1-\\cos^2\\theta$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=2\\cos^2\\theta-1$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use the identity; $\\sin\\theta>0$ in the second quadrant.",
                working: "\\sin^2\\theta=1-\\frac19=\\frac89",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the positive root.",
                working: "\\sin\\theta=\\frac{2\\sqrt2}{3}=0.943",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the double angle identity.",
                working: "\\cos2\\theta=2\\left(\\frac19\\right)-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\cos2\\theta=-\\frac79=-0.778",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac{2\\sqrt2}{3}$ (b) $-\\frac79$",
            commonErrors: [
              "Choosing $\\sin\\theta<0$.",
              "Writing $\\cos2\\theta=2\\cos\\theta-1$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q4",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 10,
          stem: "Let $\\sin\\theta=\\dfrac{2}{3}$, where $\\theta$ is acute.",
          parts: [
            {
              label: "a",
              prompt: "Find the exact value of $\\cos\\theta$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the exact value of $\\sin2\\theta$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the exact value of $\\cos2\\theta$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Show that $\\cos2\\theta=1-2\\sin^2\\theta$ by starting from $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Hence find the exact value of $\\sin^2\\frac\\pi8$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement:
                  "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$, $\\cos2\\theta=1-2\\sin^2\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use the identity.",
                working: "\\cos^2\\theta=1-\\frac49=\\frac59",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$\\theta$ acute so positive.",
                working: "\\cos\\theta=\\frac{\\sqrt5}{3}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the formula.",
                working: "\\sin2\\theta=2\\cdot\\frac23\\cdot\\frac{\\sqrt5}3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "\\frac{4\\sqrt5}{9}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $1-2\\sin^2\\theta$.",
                working: "\\cos2\\theta=1-2\\cdot\\frac49",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\frac19",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
                working: "\\cos2\\theta=(1-\\sin^2\\theta)-\\sin^2\\theta",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Simplify (AG).",
                working: "=1-2\\sin^2\\theta",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Put $\\theta=\\frac\\pi8$: $\\cos\\frac\\pi4=1-2\\sin^2\\frac\\pi8$, so $\\sin^2\\frac\\pi8=\\frac{1-\\frac{\\sqrt2}2}{2}$.",
                working: "\\frac{\\sqrt2}{2}=1-2\\sin^2\\frac\\pi8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Rearrange.",
                working: "\\sin^2\\frac\\pi8=\\frac{2-\\sqrt2}{4}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac{\\sqrt5}3$ (b) $\\frac{4\\sqrt5}9$ (c) $\\frac19$ (d) shown (e) $\\frac{2-\\sqrt2}4$",
            commonErrors: [
              "Writing $\\cos 2\\theta = 1 - \\sin^2\\theta$.",
              "Sign errors in the final rearrangement.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the exact value of $\\sin\\dfrac{5\\pi}{6}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac12$" },
              { id: "b", text: "$\\dfrac{\\sqrt2}{2}$" },
              { id: "c", text: "$\\dfrac{\\sqrt3}{2}$" },
              { id: "d", text: "$-\\dfrac12$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exact values and symmetry",
                statement:
                  "$\\sin(\\pi-x)=\\sin x$, so $\\sin\\frac{5\\pi}6=\\sin\\frac\\pi6$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use the reference angle $\\frac\\pi6$ in the second quadrant, where sine is positive.",
                working: "\\sin\\frac{5\\pi}6=\\sin\\frac{\\pi}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the exact value.",
                working: "\\sin\\frac{5\\pi}6=\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac12$",
            commonErrors: [
              "Giving $-\\frac12$ (second-quadrant sign error).",
              "Confusing with $\\sin\\frac\\pi3=\\frac{\\sqrt3}2$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the exact value of $\\cos\\dfrac{7\\pi}{6}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{\\sqrt3}{2}$" },
              { id: "b", text: "$-\\dfrac{\\sqrt3}{2}$" },
              { id: "c", text: "$-\\dfrac12$" },
              { id: "d", text: "$-\\dfrac{\\sqrt2}{2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exact values and quadrant signs",
                statement:
                  "In the third quadrant both $\\sin$ and $\\cos$ are negative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The reference angle is $\\frac\\pi6$; the angle is in the third quadrant where cosine is negative.",
                working: "\\cos\\frac{7\\pi}6=-\\cos\\frac{\\pi}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the exact value.",
                working: "-\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $-\\frac{\\sqrt3}{2}$",
            commonErrors: [
              "Giving $+\\frac{\\sqrt3}{2}$ (forgetting the third-quadrant sign).",
              "Using $\\cos\\frac\\pi4$ instead of $\\cos\\frac\\pi6$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the exact value of $\\tan\\dfrac{\\pi}{3}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac13$" },
              { id: "b", text: "$\\sqrt3$" },
              { id: "c", text: "$\\dfrac{\\sqrt3}{3}$" },
              { id: "d", text: "$-\\sqrt3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tangent",
                statement: "$\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use $\\sin\\frac\\pi3=\\frac{\\sqrt3}2$ and $\\cos\\frac\\pi3=\\frac12$.",
                working: "\\tan\\frac\\pi3=\\frac{\\sqrt3/2}{1/2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "\\tan\\frac\\pi3=\\sqrt3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\sqrt3$",
            commonErrors: [
              "Writing $\\frac{\\sqrt3}{3}$, which is $\\tan\\frac\\pi6$.",
              "Inverting the ratio to get $\\frac1{\\sqrt3}$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Given that $\\cos\\theta=-\\dfrac{5}{13}$ and $\\pi<\\theta<\\dfrac{3\\pi}{2}$, find the exact value of $\\sin\\theta$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\sin\\theta$", answer: -0.923, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta=1-\\cos^2\\theta$",
              },
              {
                kind: "principle",
                name: "Quadrant signs",
                statement: "Sine is negative in the third quadrant.",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\sin^2\\theta$ from the identity.",
                working: "\\sin^2\\theta=1-\\frac{25}{169}=\\frac{144}{169}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Choose the negative root (third quadrant).",
                working: "\\sin\\theta=-\\frac{12}{13}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate as a decimal.",
                working: "\\sin\\theta=-0.923",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin\\theta=-\\frac{12}{13}$",
            commonErrors: [
              "Choosing $+\\frac{12}{13}$.",
              "Computing $1-\\frac{5}{13}$ instead of $1-\\left(\\frac{5}{13}\\right)^2$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Given that $\\sin\\theta=\\dfrac13$ and $\\dfrac\\pi2<\\theta<\\pi$, find (a) the exact value of $\\cos\\theta$ (b) the exact value of $\\cos2\\theta$. Enter decimal values to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\cos\\theta$", answer: -0.943, tolerance: 0.001 },
              { label: "(b) $\\cos2\\theta$", answer: 0.778, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\cos^2\\theta=1-\\sin^2\\theta$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=1-2\\sin^2\\theta$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $\\cos^2\\theta$; cosine is negative in the second quadrant.",
                working:
                  "\\cos^2\\theta=1-\\frac19=\\frac89,\\quad \\cos\\theta=-\\frac{2\\sqrt2}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate (a) as a decimal.",
                working: "\\cos\\theta=-0.943",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Apply the double angle identity in terms of $\\sin\\theta$.",
                working:
                  "\\cos2\\theta=1-2\\left(\\frac13\\right)^2=1-\\frac29",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate (b).",
                working: "\\cos2\\theta=\\frac79=0.778",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-\\frac{2\\sqrt2}{3}$ (b) $\\frac79$",
            commonErrors: [
              "Choosing $\\cos\\theta>0$.",
              "Writing $\\cos2\\theta=1-2\\sin\\theta$ instead of $1-2\\sin^2\\theta$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Given that $\\sin\\theta=\\dfrac35$ and $\\theta$ is acute, find the exact value of $\\cos2\\theta$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\dfrac{7}{25}$" },
              { id: "b", text: "$\\dfrac{23}{25}$" },
              { id: "c", text: "$\\dfrac{1}{25}$" },
              { id: "d", text: "$\\dfrac{7}{25}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=1-2\\sin^2\\theta$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $\\sin\\theta=\\frac35$ into the identity.",
                working:
                  "\\cos2\\theta=1-2\\left(\\frac35\\right)^2=1-\\frac{18}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "\\cos2\\theta=\\frac{7}{25}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac{7}{25}$",
            commonErrors: [
              "Using $\\cos2\\theta=1-2\\sin\\theta$.",
              "Forgetting to square $\\frac35$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the exact value of $\\tan\\dfrac{5\\pi}{4}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-1$" },
              { id: "b", text: "$\\sqrt3$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Period of tangent",
                statement: "$\\tan$ has period $\\pi$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reduce the angle using the period $\\pi$: $\\frac{5\\pi}4=\\pi+\\frac\\pi4$.",
                working: "\\tan\\frac{5\\pi}4=\\tan\\frac\\pi4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "\\tan\\frac{5\\pi}4=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $1$",
            commonErrors: [
              "Thinking tangent is negative in the third quadrant; it is positive there.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Given that $\\cos\\theta=\\dfrac{12}{13}$ and $-\\dfrac\\pi2<\\theta<0$, find (a) the exact value of $\\sin\\theta$ (b) the exact value of $\\sin2\\theta$. Enter decimal values to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\sin\\theta$", answer: -0.385, tolerance: 0.001 },
              { label: "(b) $\\sin2\\theta$", answer: -0.71, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta=1-\\cos^2\\theta$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\sin^2\\theta$.",
                working: "\\sin^2\\theta=1-\\frac{144}{169}=\\frac{25}{169}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sine is negative in the fourth quadrant; evaluate (a).",
                working: "\\sin\\theta=-\\frac5{13}=-0.385",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the double angle formula.",
                working:
                  "\\sin2\\theta=2\\left(-\\frac5{13}\\right)\\left(\\frac{12}{13}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate (b).",
                working: "\\sin2\\theta=-\\frac{120}{169}=-0.710",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-\\frac5{13}$ (b) $-\\frac{120}{169}$",
            commonErrors: [
              "Choosing $\\sin\\theta>0$.",
              "Forgetting the negative sign in the double angle product.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Given that $\\sin\\theta=-\\dfrac14$ and $\\pi<\\theta<\\dfrac{3\\pi}{2}$, find (a) the exact value of $\\cos\\theta$ (b) the exact value of $\\cos2\\theta$. Enter decimal values to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\cos\\theta$", answer: -0.968, tolerance: 0.001 },
              { label: "(b) $\\cos2\\theta$", answer: 0.875, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\cos^2\\theta=1-\\sin^2\\theta$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=1-2\\sin^2\\theta$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $\\cos^2\\theta$; cosine is negative in the third quadrant.",
                working: "\\cos^2\\theta=1-\\frac1{16}=\\frac{15}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Choose the negative root and evaluate (a).",
                working: "\\cos\\theta=-\\frac{\\sqrt{15}}4=-0.968",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the double angle identity.",
                working:
                  "\\cos2\\theta=1-2\\left(-\\frac14\\right)^2=1-\\frac18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate (b).",
                working: "\\cos2\\theta=\\frac78=0.875",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-\\frac{\\sqrt{15}}4$ (b) $\\frac78$",
            commonErrors: [
              "Choosing $\\cos\\theta>0$.",
              "Using $\\sin2\\theta$ formulas for $\\cos2\\theta$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the exact value of $\\cos\\dfrac{11\\pi}{6}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\dfrac{\\sqrt3}{2}$" },
              { id: "b", text: "$\\dfrac{\\sqrt3}{2}$" },
              { id: "c", text: "$\\dfrac12$" },
              { id: "d", text: "$-\\dfrac12$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of cosine",
                statement: "$\\cos(2\\pi-x)=\\cos x$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write $\\frac{11\\pi}6=2\\pi-\\frac\\pi6$ and use cosine symmetry.",
                working: "\\cos\\frac{11\\pi}6=\\cos\\frac\\pi6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the exact value.",
                working: "\\cos\\frac{11\\pi}6=\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\frac{\\sqrt3}{2}$",
            commonErrors: [
              "Treating the angle as being in the fourth quadrant for sine only; cosine stays positive.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A student claims that $\\cos2\\theta=2\\cos\\theta-1$ for all values of $\\theta$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the claim is false by testing $\\theta=\\dfrac{\\pi}{3}$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State the correct identity for $\\cos2\\theta$ in terms of $\\cos\\theta$ only, and evaluate both sides for $\\theta=\\dfrac{\\pi}{3}$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Prove that $\\cos2\\theta=2\\cos^2\\theta-1$, starting from $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$ and $\\sin^2\\theta+\\cos^2\\theta=1$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=2\\cos^2\\theta-1$",
              },
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Evaluate $\\cos2\\theta$ at $\\theta=\\frac\\pi3$: $2\\theta=\\frac{2\\pi}3$.",
                working: "\\cos\\frac{2\\pi}3=-\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Evaluate the student's expression at the same angle.",
                working: "2\\cos\\frac\\pi3-1=2\\left(\\frac12\\right)-1=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The two values differ, so the claim is false (AG).",
                working: "-\\frac12\\neq0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the correct identity.",
                working: "\\cos2\\theta=2\\cos^2\\theta-1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate the identity at $\\theta=\\frac\\pi3$.",
                working: "2\\left(\\frac12\\right)^2-1=\\frac12-1=-\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both give $-\\frac12$, consistent with part (a).",
                working: "-\\frac12=-\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Replace $\\sin^2\\theta$ using the Pythagorean identity.",
                working: "\\cos2\\theta=\\cos^2\\theta-(1-\\cos^2\\theta)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Expand and collect like terms.",
                working: "\\cos2\\theta=\\cos^2\\theta-1+\\cos^2\\theta",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Simplify to the required form (AG).",
                working: "\\cos2\\theta=2\\cos^2\\theta-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $\\cos2\\theta=2\\cos^2\\theta-1$, both sides $-\\frac12$ (c) shown",
            commonErrors: [
              "Evaluating $\\cos\\frac\\pi3$ as $\\frac{\\sqrt3}2$.",
              "Trying to prove the identity by testing only one value of $\\theta$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Let $\\theta$ be an acute angle with $\\tan\\theta=\\dfrac34$.",
          parts: [
            {
              label: "a",
              prompt:
                "Draw a right-angled triangle and write down the exact values of $\\sin\\theta$ and $\\cos\\theta$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the exact value of $\\sin2\\theta$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the exact value of $\\cos2\\theta$ using both $2\\cos^2\\theta-1$ and $1-2\\sin^2\\theta$, and verify that the answers agree.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Given that $\\cos2\\theta=\\dfrac7{25}$, find the exact value of $\\sin^2\\theta$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement:
                  "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$, $\\cos2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta$",
              },
              {
                kind: "definition",
                name: "Tangent",
                statement:
                  "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Opposite $3$, adjacent $4$, so hypotenuse $\\sqrt{9+16}=5$.",
                working: "h=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State sine (opposite over hypotenuse).",
                working: "\\sin\\theta=\\frac35",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State cosine (adjacent over hypotenuse).",
                working: "\\cos\\theta=\\frac45",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the double angle formula.",
                working:
                  "\\sin2\\theta=2\\left(\\frac35\\right)\\left(\\frac45\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\sin2\\theta=\\frac{24}{25}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use the form in terms of cosine.",
                working:
                  "\\cos2\\theta=2\\left(\\frac45\\right)^2-1=\\frac{32}{25}-1=\\frac7{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use the form in terms of sine.",
                working:
                  "\\cos2\\theta=1-2\\left(\\frac35\\right)^2=1-\\frac{18}{25}=\\frac7{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both give $\\frac7{25}$, so they agree.",
                working: "\\frac7{25}=\\frac7{25}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Rearrange $\\cos2\\theta=1-2\\sin^2\\theta$ for $\\sin^2\\theta$.",
                working: "2\\sin^2\\theta=1-\\frac7{25}=\\frac{18}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve.",
                working: "\\sin^2\\theta=\\frac9{25}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\sin\\theta=\\frac35$, $\\cos\\theta=\\frac45$ (b) $\\frac{24}{25}$ (c) $\\frac7{25}$ by both forms (d) $\\frac9{25}$",
            commonErrors: [
              "Using $\\sin\\theta=\\frac45$ and $\\cos\\theta=\\frac35$ (swapping sine and cosine).",
              "Forgetting to halve when solving for $\\sin^2\\theta$ in (d).",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The diagram shows the point $P$ on the unit circle at angle $\\theta=150^\\circ$. Write down the exact coordinates of $P$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.4, 1.4], y: [-1.4, 1.4] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 1 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [-0.3, -0.3] },
              {
                t: "point",
                at: [-0.866, 0.5],
                label: "P",
                labelOffset: [-0.4, 0.4],
              },
              { t: "segment", from: [0, 0], to: [-0.866, 0.5] },
              {
                t: "segment",
                from: [-0.866, 0.5],
                to: [-0.866, 0],
                dashed: true,
              },
              { t: "segment", from: [-0.866, 0.5], to: [0, 0.5], dashed: true },
              {
                t: "angle",
                at: [0, 0],
                from: [1, 0],
                to: [-0.866, 0.5],
                radius: 0.45,
                label: "$150^\\circ$",
              },
              { t: "label", at: [-0.43, -0.3], text: "$\\cos\\theta$" },
              { t: "label", at: [-1.05, 0.3], text: "$\\sin\\theta$" },
            ],
            caption:
              "$P=(\\cos\\theta,\\sin\\theta)$ with $\\theta=150^\\circ$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: -0.866, tolerance: 0.001 },
              { label: "$y$-coordinate", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unit circle",
                statement:
                  "The point at angle $\\theta$ is $(\\cos\\theta,\\sin\\theta)$.",
              },
              {
                kind: "property",
                name: "ASTC / reference angles",
                statement:
                  "In quadrant II, $\\cos$ is negative and $\\sin$ is positive.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle $30^\\circ$: $\\cos30^\\circ=\\frac{\\sqrt3}{2}$, $\\sin30^\\circ=\\frac12$.",
                working:
                  "\\cos150^\\circ=-\\frac{\\sqrt3}{2},\\ \\sin150^\\circ=\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coordinates.",
                working: "P=\\left(-\\frac{\\sqrt3}{2},\\frac12\\right)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\left(-\\frac{\\sqrt3}{2},\\frac12\\right)$",
            commonErrors: [
              "Giving both coordinates positive, ignoring the quadrant.",
              "Swapping $\\sin$ and $\\cos$.",
            ],
          },
        },
        {
          id: "aasl-u3-unit-circle-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The diagram shows the point $P=(\\cos\\theta,\\sin\\theta)$ on the unit circle with $\\sin\\theta=\\frac5{13}$ and $\\theta$ acute. (a) Write down $\\cos\\theta$. (b) Find the exact value of $\\sin2\\theta$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.3, 1.3], y: [-1.3, 1.3] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 1 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [-0.3, -0.3] },
              {
                t: "point",
                at: [0.923, 0.385],
                label: "P",
                labelOffset: [0.35, 0.35],
              },
              { t: "segment", from: [0, 0], to: [0.923, 0.385] },
              {
                t: "segment",
                from: [0.923, 0.385],
                to: [0.923, 0],
                dashed: true,
              },
              {
                t: "segment",
                from: [0.923, 0.385],
                to: [0, 0.385],
                dashed: true,
              },
              {
                t: "label",
                at: [0.46, -0.3],
                text: "$\\cos\\theta=\\frac{12}{13}$",
              },
              {
                t: "label",
                at: [1.05, 0.35],
                text: "$\\sin\\theta=\\frac5{13}$",
              },
            ],
            caption:
              "Since $\\theta$ is acute, both coordinates of $P$ are positive.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(b) $\\sin2\\theta$", answer: 0.71, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$\\cos^2\\theta=1-\\frac{25}{169}=\\frac{144}{169}$ and $\\theta$ acute gives the positive root.",
                working: "\\cos\\theta=\\frac{12}{13}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the double angle formula.",
                working:
                  "\\sin2\\theta=2\\left(\\frac5{13}\\right)\\left(\\frac{12}{13}\\right)=\\frac{120}{169}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\sin2\\theta=0.710",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\cos\\theta=\\frac{12}{13}$ (b) $\\sin2\\theta=\\frac{120}{169}$",
            commonErrors: [
              "Taking $\\cos\\theta=-\\frac{12}{13}$ despite the acute condition.",
              "Writing $\\sin2\\theta=2\\sin\\theta=\\frac{10}{13}$.",
            ],
          },
        },
      ],
    },
  ],
};
