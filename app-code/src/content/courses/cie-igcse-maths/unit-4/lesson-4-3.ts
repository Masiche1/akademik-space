import type { Lesson } from "../../../types.ts";
import { lesson43Explainer } from "./explainer-4-3.ts";
import { exteriorTriangleFigure, triangleFigure } from "./figures.ts";

export const lesson43: Lesson = {
  id: "ciem-u4-lesson-4-3",
  code: "4-3",
  title: "Angles in Triangles",
  goal: "I CAN find missing angles in triangles using the angle sum of $180^\\circ$, the exterior angle theorem and properties of isosceles triangles.",
  standards: ["0580 4.3"],
  vocabulary: [
    {
      term: "Interior angle",
      definition: "An angle inside the triangle at one of its vertices.",
    },
    {
      term: "Exterior angle",
      definition:
        "The angle between one side of the triangle and the extension of an adjacent side.",
    },
    {
      term: "Interior opposite angles",
      definition:
        "The two interior angles that do not touch the vertex where the exterior angle is formed.",
    },
    {
      term: "Isosceles triangle",
      definition:
        "A triangle with two equal sides; the angles opposite those sides (base angles) are equal.",
    },
  ],
  concepts: [
    {
      id: "ciem-u4-triangle-angles",
      title: "Angle properties of triangles",
      skill:
        "Use the $180^\\circ$ interior sum, the exterior angle theorem and equal base angles in isosceles triangles.",
      lesson: {
        sections: [
          {
            heading: "Interior angle sum",
            body: "The three interior angles of any triangle sum to $180^\\circ$. This single fact solves most triangle angle questions — write the angles in terms of $x$ and solve.",
            figure: triangleFigure(
              { a: "a", b: "b", c: "c" },
              { caption: "Interior angles of a triangle: $a+b+c=180^\\circ$." },
            ),
          },
          {
            heading: "Exterior angle theorem",
            body: "Extend one side of a triangle past a vertex. The **exterior angle** equals the sum of the two **interior opposite angles** — the angles at the other two vertices. It also equals $180^\\circ$ minus the interior angle at that vertex.",
            figure: exteriorTriangleFigure({
              exterior: "x",
              angleA: "p",
              angleC: "q",
              caption:
                "Exterior angle theorem: $x=p+q$ (and $x=180^\\circ-$ interior angle at $B$).",
            }),
          },
          {
            heading: "Isosceles triangles",
            body: "In an isosceles triangle the two base angles are equal (angles opposite the equal sides). In an equilateral triangle all angles are $60^\\circ$.",
            figure: triangleFigure(
              { a: "y", b: "x", c: "x" },
              {
                isosceles: true,
                caption:
                  "Equal sides (ticks) ⇒ equal base angles: $x+x+y=180^\\circ$.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Triangle sum", statement: "$a+b+c=180^\\circ$" },
          {
            name: "Exterior angle",
            statement: "$=$ sum of interior opposite angles",
          },
          { name: "Isosceles base angles", statement: "$=$ (equal)" },
        ],
        workedExample: {
          problem:
            "A triangle has angles $2x$, $3x$ and $x$. Find the largest angle.",
          solution:
            "$2x+3x+x=180$, so $6x=180$ and $x=30$. The largest angle is $3x=3\\times30=90^\\circ$.",
          figure: triangleFigure({ a: "3x", b: "x", c: "2x" }),
        },
      },
      questions: [
        {
          id: "ciem-u4-angle-properties-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A triangle has angles $2x$, $3x$ and $x$. Find the largest angle.",
          figure: triangleFigure({ a: "3x", b: "x", c: "2x" }),
          response: {
            type: "numeric",
            parts: [{ label: "Largest angle", answer: 90, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Triangle angle sum",
                statement: "Interior angles of a triangle sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Set up the equation.",
                working: "2x+3x+x=180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "6x=180 \\Rightarrow x=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identify and evaluate the largest angle ($3x$).",
                working: "3\\times30=90^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$90^\\circ$",
            commonErrors: ["Reporting $x=30$ instead of the largest angle."],
          },
        },
        {
          id: "ciem-u4-triangle-angles-q21",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two angles of a triangle measure $55^\\circ$ and $65^\\circ$. What is the size of the third angle?",
          figure: triangleFigure({ a: "?", b: "55°", c: "65°" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$70^\\circ$" },
              { id: "b", text: "$60^\\circ$" },
              { id: "c", text: "$50^\\circ$" },
              { id: "d", text: "$120^\\circ$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Triangle angle sum",
                statement: "Interior angles of a triangle sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the two known angles from $180^\\circ$.",
                working: "180-55-65=60^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $60^\\circ$",
            commonErrors: ["Adding the two angles and reporting $120^\\circ$."],
          },
        },
        {
          id: "ciem-u4-triangle-angles-q22",
          difficulty: "core",
          totalMarks: 2,
          stem: "In isosceles triangle $ABC$, $AB=AC$ and angle $B$ is $65^\\circ$. Find the size of angle $A$.",
          figure: triangleFigure(
            { a: "?", b: "65°", c: "65°" },
            { isosceles: true, equalTicks: "ab-ac" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Angle A", answer: 50, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Isosceles base angles",
                statement:
                  "Angles opposite the equal sides of an isosceles triangle are equal.",
              },
              {
                kind: "property",
                name: "Triangle angle sum",
                statement: "Interior angles of a triangle sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Base angles are equal, so angle $C=65^\\circ$ too.",
                working: "C=65^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the triangle sum.",
                working: "A=180-65-65=50^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50^\\circ$",
            commonErrors: [
              "Treating all three angles as different and being unable to solve.",
            ],
          },
        },
        {
          id: "ciem-u4-triangle-angles-q23",
          difficulty: "core",
          totalMarks: 2,
          stem: "The angles of a triangle are $x$, $x+20$ and $x+40$ degrees. Find the value of $x$.",
          figure: triangleFigure({ a: "x", b: "(x+20)°", c: "(x+40)°" }),
          response: { type: "numeric", parts: [{ label: "x", answer: 40 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Triangle angle sum",
                statement: "Interior angles of a triangle sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Write the sum equation.",
                working: "x+(x+20)+(x+40)=180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "3x+60=180 \\Rightarrow x=40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=40$",
            commonErrors: [
              "Forgetting to add the constants $20$ and $40$ when simplifying.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "The exterior angle of a triangle at one vertex is $125^\\circ$. One of the interior opposite angles is $70^\\circ$. Find the other interior opposite angle.",
          figure: exteriorTriangleFigure({
            exterior: "125°",
            angleA: "70°",
            angleC: "?",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Other interior opposite angle",
                answer: 55,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angle theorem",
                statement:
                  "The exterior angle of a triangle equals the sum of the two interior opposite angles.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the exterior angle theorem.",
                working: "125^\\circ=70^\\circ+x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "x=55^\\circ",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "$55^\\circ$",
            commonErrors: [
              "Using $180^\\circ-125^\\circ$ to find the interior angle at that vertex instead.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "In triangle $ABC$, the exterior angle at vertex $B$ is $110^\\circ$ and angle $A$ is $48^\\circ$.",
          figure: exteriorTriangleFigure({
            exterior: "110°",
            angleA: "48°",
            angleB: "?",
            angleC: "?",
          }),
          parts: [
            { label: "a", prompt: "Find the size of angle $C$.", marks: 3 },
            { label: "b", prompt: "Find the size of angle $B$.", marks: 2 },
            {
              label: "c",
              prompt: "Explain how you found the size of angle $C$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angle theorem",
                statement:
                  "The exterior angle of a triangle equals the sum of the two interior opposite angles.",
              },
              {
                kind: "property",
                name: "Interior + exterior",
                statement:
                  "Interior and exterior angles at a vertex sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the exterior angle theorem: exterior angle at $B$ equals angles $A$ and $C$.",
                working: "110^\\circ=48^\\circ+C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rearrange.",
                working: "C=110^\\circ-48^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Compute.",
                working: "C=62^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use interior + exterior $=180^\\circ$ at vertex $B$.",
                working: "B=180^\\circ-110^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute.",
                working: "B=70^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the property used.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Apply it: the exterior angle equals the sum of the interior opposite angles, so $C=110^\\circ-48^\\circ=62^\\circ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $62^\\circ$ (b) $70^\\circ$ (c) exterior angle theorem applied",
            commonErrors: [
              "In (b) using the exterior angle theorem instead of the interior + exterior relationship.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The exterior angle of a triangle at a vertex is $140^\\circ$. The two interior opposite angles are in the ratio $2:5$. Find the smaller of these interior opposite angles.",
          figure: exteriorTriangleFigure({
            exterior: "140°",
            angleA: "2k",
            angleC: "5k",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Smaller interior opposite angle",
                answer: 40,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angle theorem",
                statement:
                  "The exterior angle of a triangle equals the sum of the two interior opposite angles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let the angles be $2k$ and $5k$; the exterior angle equals their sum.",
                working: "2k+5k=140",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $k$.",
                working: "7k=140 \\Rightarrow k=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find the smaller angle $2k$.",
                working: "2\\times20=40^\\circ",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "$40^\\circ$",
            commonErrors: [
              "Finding $k=20$ and stopping, or giving $5k=100^\\circ$ (the larger angle).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciem-u4-triangle-angles-notes",
      title: "Angles in triangles — revision notes",
      summary:
        "The $180^\\circ$ interior sum, the exterior angle theorem and isosceles base angles.",
      sections: [
        {
          heading: "Interior angles",
          body: "Interior angles of a triangle sum to $180^\\circ$.\n\n**Worked example.** Angles $2x$, $3x$, $x$: $6x=180$, so $x=30$; largest angle $3x=90^\\circ$.",
        },
        {
          heading: "Exterior angle theorem",
          body: "Exterior angle $=$ sum of the two interior opposite angles $=180^\\circ-$ interior angle at that vertex.\n\n**Worked example.** Exterior angle $125^\\circ$, one interior opposite $70^\\circ$: other interior opposite $=125^\\circ-70^\\circ=55^\\circ$, and the interior angle at the vertex $=180^\\circ-125^\\circ=55^\\circ$.",
        },
        {
          heading: "Isosceles triangles",
          body: "Base angles (opposite the equal sides) are equal. Equilateral: all angles $60^\\circ$.\n\n**Worked example.** $AB=AC$, angle $B=65^\\circ$: angle $C=65^\\circ$, so angle $A=50^\\circ$.",
        },
        {
          heading: "Exam technique",
          body: "- 'Find $x$' questions: write all three angles in terms of $x$ and sum to $180^\\circ$.\n- Exterior angle questions: identify the two interior OPPOSITE angles — not the angle at the same vertex.\n- Isosceles: mark the equal angles before substituting.",
        },
      ],
    },
  ],
  explainer: lesson43Explainer,
};
