import type { Lesson } from "../../../types.ts";
import { lesson45Explainer } from "./explainer-4-5.ts";
import { regularPolygonFigure } from "./figures.ts";

export const lesson45: Lesson = {
  id: "ciem-u4-lesson-4-5",
  code: "4-5",
  title: "Interior and Exterior Angles of Polygons",
  goal: "I CAN calculate interior and exterior angles of polygons, including finding the number of sides of regular polygons.",
  standards: ["0580 4.3"],
  vocabulary: [
    {
      term: "Interior angle of a polygon",
      definition: "The angle inside the polygon at one vertex.",
    },
    {
      term: "Exterior angle of a polygon",
      definition:
        "The angle between one side and the extension of an adjacent side.",
    },
    {
      term: "Regular polygon",
      definition: "A polygon with all sides equal and all angles equal.",
    },
    {
      term: "Polygon",
      definition:
        "A closed 2-D shape made of straight sides; an n-sided polygon has n vertices.",
    },
  ],
  concepts: [
    {
      id: "ciem-u4-polygon-interior",
      title: "Interior angles of polygons",
      skill:
        "Use $(n-2)\\times180^\\circ$ for the interior angle sum and $\\frac{(n-2)\\times180^\\circ}{n}$ for each angle of a regular polygon.",
      lesson: {
        sections: [
          {
            heading: "Interior angle sum",
            body: "A polygon with $n$ sides can be split into $n-2$ triangles by drawing diagonals from one vertex, so the interior angle sum is $(n-2)\\times180^\\circ$. For a **regular** polygon each interior angle is $\\frac{(n-2)\\times180^\\circ}{n}$.",
            figure: regularPolygonFigure(5, {
              triangulate: true,
              caption:
                "A pentagon splits into $5-2=3$ triangles: interior sum $=(n-2)\\times180^\\circ$.",
            }),
          },
          {
            heading: "Finding n",
            body: "If the interior angle sum is given, solve $(n-2)\\times180^\\circ=\\text{sum}$ for $n$. If a single interior angle of a regular polygon is given, set $\\frac{(n-2)\\times180^\\circ}{n}=$ that angle — or convert to the exterior angle first (see the next concept).",
            figure: regularPolygonFigure(6, {
              vertexAngles: ["?"],
              caption:
                "Each interior angle of a regular polygon: $\\frac{(n-2)\\times180^\\circ}{n}$.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Interior sum", statement: "$(n-2)\\times180^\\circ$" },
          {
            name: "Regular interior angle",
            statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
          },
        ],
        workedExample: {
          problem: "Find the interior angle of a regular pentagon.",
          solution:
            "Interior sum $=(5-2)\\times180^\\circ=540^\\circ$; each angle $=\\frac{540^\\circ}{5}=108^\\circ$. Check via exterior: $\\frac{360^\\circ}{5}=72^\\circ$, so interior $=180^\\circ-72^\\circ=108^\\circ$ ✓",
          figure: regularPolygonFigure(5, { vertexAngles: ["?"] }),
        },
      },
      questions: [
        {
          id: "ciem-u4-polygon-angles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the sum of the interior angles of a hexagon?",
          figure: regularPolygonFigure(6),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$900^\\circ$" },
              { id: "b", text: "$360^\\circ$" },
              { id: "c", text: "$720^\\circ$" },
              { id: "d", text: "$1080^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=6$.",
                working: "(6-2)\\times180^\\circ=4\\times180^\\circ=720^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $720^\\circ$",
            commonErrors: [
              "Using $n\\times180^\\circ$ instead of $(n-2)\\times180^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the sum of the interior angles of a polygon with $9$ sides?",
          figure: regularPolygonFigure(9),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1620^\\circ$" },
              { id: "b", text: "$1080^\\circ$" },
              { id: "c", text: "$1260^\\circ$" },
              { id: "d", text: "$1440^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=9$.",
                working:
                  "(9-2)\\times180^\\circ=7\\times180^\\circ=1260^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $1260^\\circ$",
            commonErrors: [
              "Using $n\\times180^\\circ$ instead of $(n-2)\\times180^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The interior angles of a polygon sum to $900^\\circ$. How many sides does the polygon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$8$" },
              { id: "d", text: "$7$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set $(n-2)\\times180^\\circ=900^\\circ$, so $n-2=5$ and $n=7$.",
                working: "n-2=\\frac{900}{180}=5 \\Rightarrow n=7",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** $7$ sides (a heptagon)",
            commonErrors: ["Answering $5$ — that is $n-2$, not $n$."],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the size of each interior angle of a regular octagon.",
          figure: regularPolygonFigure(8, { vertexAngles: ["?"] }),
          response: {
            type: "numeric",
            parts: [{ label: "Interior angle", answer: 135, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regular interior angle",
                statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=8$.",
                working:
                  "\\frac{(8-2)\\times180^\\circ}{8}=\\frac{1080^\\circ}{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "=135^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$135^\\circ$",
            commonErrors: [
              "Forgetting to divide by $n$ — giving the sum $1080^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the size of each interior angle of a regular pentagon.",
          figure: regularPolygonFigure(5, { vertexAngles: ["?"] }),
          response: {
            type: "numeric",
            parts: [{ label: "Interior angle", answer: 108, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regular interior angle",
                statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=5$.",
                working:
                  "\\frac{(5-2)\\times180^\\circ}{5}=\\frac{540^\\circ}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "=108^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$108^\\circ$",
            commonErrors: [
              "Giving the interior sum $540^\\circ$ instead of each angle.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the size of each interior angle of a regular decagon?",
          figure: regularPolygonFigure(10, { vertexAngles: ["?"] }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$144^\\circ$" },
              { id: "b", text: "$156^\\circ$" },
              { id: "c", text: "$120^\\circ$" },
              { id: "d", text: "$108^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regular interior angle",
                statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=10$.",
                working:
                  "\\frac{(10-2)\\times180^\\circ}{10}=\\frac{1440^\\circ}{10}=144^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $144^\\circ$",
            commonErrors: [
              "Using $n=9$ (nonagon) by mistake, giving $140^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The six interior angles of a hexagon are $x$, $x+10$, $x+20$, $x+30$, $x+40$ and $x+50$ degrees. What is the value of $x$?",
          figure: regularPolygonFigure(6, {
            vertexAngles: ["x", "x+10°", "x+20°", "x+30°", "x+40°", "x+50°"],
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$85$" },
              { id: "b", text: "$120$" },
              { id: "c", text: "$95$" },
              { id: "d", text: "$105$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sum $=6x+150$ equals $(6-2)\\times180^\\circ=720^\\circ$, so $6x=570$ and $x=95$.",
                working: "6x+150=720 \\Rightarrow x=95",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $x=95$",
            commonErrors: [
              "Adding the offsets to get $150$ but forgetting to subtract it from $720$ before dividing by $6$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q14",
          difficulty: "core",
          totalMarks: 4,
          stem: "Four interior angles of a pentagon measure $100^\\circ$, $110^\\circ$, $120^\\circ$ and $130^\\circ$. The fifth angle is $x^\\circ$.",
          figure: regularPolygonFigure(5, {
            vertexAngles: ["100°", "110°", "120°", "130°", "x"],
            exteriorAngles: { 4: "?" },
          }),
          parts: [
            { label: "a", prompt: "Find the value of $x$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the size of the exterior angle at that vertex.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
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
                reasoning: "Pentagon interior sum is $540^\\circ$.",
                working: "(5-2)\\times180^\\circ=540^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve for $x$.",
                working: "x=540-(100+110+120+130)=80",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use interior + exterior $=180^\\circ$.",
                working: "180^\\circ-80^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute.",
                working: "=100^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $x=80$ (b) $100^\\circ$",
            commonErrors: [
              "In (b) subtracting the interior angle from $360^\\circ$ instead of $180^\\circ$.",
            ],
          },
        },
      ],
    },
    {
      id: "ciem-u4-polygon-exterior",
      title: "Exterior angles of polygons",
      skill:
        "Use the $360^\\circ$ exterior angle sum and $\\frac{360^\\circ}{n}$ for regular polygons to find angles and the number of sides.",
      lesson: {
        sections: [
          {
            heading: "Exterior angles",
            body: "Each exterior angle of a polygon is $180^\\circ-$ the interior angle at that vertex, and the exterior angles of **any** polygon sum to $360^\\circ$. For a regular polygon: exterior angle $=\\frac{360^\\circ}{n}$, which makes finding $n$ easy when an exterior angle is given.",
            figure: regularPolygonFigure(6, {
              vertexAngles: ["i"],
              exteriorAngles: { 0: "e", 2: "e", 4: "e" },
              caption:
                "At each vertex, interior $+$ exterior $=180^\\circ$; all exterior angles sum to $360^\\circ$.",
            }),
          },
          {
            heading: "Choosing the right formula",
            body: "Interior angles → use $(n-2)\\times180^\\circ$ or the regular-polygon formula. Exterior angles → $360^\\circ$ total, or $180^\\circ-$ interior. If a question gives an exterior angle and asks for the number of sides, use $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
            figure: regularPolygonFigure(5, {
              exteriorAngles: { 0: "40°" },
              caption:
                "Regular polygon with exterior angle $40^\\circ$: $n=\\frac{360^\\circ}{40^\\circ}=9$.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Exterior sum", statement: "$360^\\circ$" },
          {
            name: "Regular exterior angle",
            statement: "$\\frac{360^\\circ}{n}$",
          },
          { name: "Interior + exterior", statement: "$=180^\\circ$" },
        ],
        workedExample: {
          problem:
            "Each exterior angle of a regular polygon is $40^\\circ$. Find the number of sides.",
          solution:
            "$n=\\frac{360^\\circ}{40^\\circ}=9$ — the polygon is a nonagon.",
        },
      },
      questions: [
        {
          id: "ciem-u4-polygon-angles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the sum of the exterior angles of any polygon?",
          figure: regularPolygonFigure(6, {
            exteriorAngles: { 0: "e", 2: "e", 4: "e" },
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$360^\\circ$" },
              { id: "b", text: "$720^\\circ$" },
              { id: "c", text: "$(n-2)\\times180^\\circ$" },
              { id: "d", text: "$180^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Exterior angle sum",
                statement:
                  "Exterior angles of any polygon sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exterior angles of any polygon always sum to $360^\\circ$, whatever the number of sides.",
                working: "360^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $360^\\circ$",
            commonErrors: [
              "Using the interior angle sum $(n-2)\\times180^\\circ$ instead.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Each interior angle of a regular polygon is $120^\\circ$. What is the size of each exterior angle?",
          figure: regularPolygonFigure(6, {
            vertexAngles: ["120°"],
            exteriorAngles: { 0: "?" },
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$120^\\circ$" },
              { id: "b", text: "$60^\\circ$" },
              { id: "c", text: "$30^\\circ$" },
              { id: "d", text: "$240^\\circ$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interior + exterior",
                statement:
                  "Interior and exterior angles at a vertex sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Exterior angle $=180^\\circ-120^\\circ=60^\\circ$.",
                working: "180-120=60^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $60^\\circ$",
            commonErrors: [
              "Thinking the exterior angle equals the interior angle.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the size of each exterior angle of a regular hexagon.",
          figure: regularPolygonFigure(6, { exteriorAngles: { 0: "?" } }),
          response: {
            type: "numeric",
            parts: [{ label: "Exterior angle", answer: 60, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regular exterior angle",
                statement: "$\\frac{360^\\circ}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $n=6$.",
                working: "\\frac{360^\\circ}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "=60^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60^\\circ$",
            commonErrors: [
              "Using $\\frac{(n-2)\\times180^\\circ}{n}$ and giving the interior angle $120^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Each exterior angle of a regular polygon is $40^\\circ$. Find the number of sides.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of sides", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Exterior angles sum",
                statement:
                  "Exterior angles of any polygon sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
                working: "n=\\frac{360^\\circ}{40^\\circ}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Compute.", working: "=9", marks: 2, markCode: "A" },
            ],
            finalAnswer: "$9$ sides (a nonagon)",
            commonErrors: [
              "Using $\\frac{(n-2)\\times180}{40}$ and getting stuck.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Each interior angle of a regular polygon is $156^\\circ$. Find the number of sides.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of sides", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interior + exterior",
                statement:
                  "Interior and exterior angles at a vertex sum to $180^\\circ$.",
              },
              {
                kind: "formula",
                name: "Exterior angles sum",
                statement:
                  "Exterior angles of a regular polygon sum to $360^\\circ$, so $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the exterior angle first.",
                working: "180^\\circ-156^\\circ=24^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
                working: "n=\\frac{360^\\circ}{24^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute.",
                working: "n=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15$ sides",
            commonErrors: [
              "Using $\\frac{360^\\circ}{156^\\circ}$ directly and getting a non-integer.",
            ],
          },
        },
        {
          id: "ciem-u4-polygon-angles-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Each interior angle of a regular polygon is $140^\\circ$.",
          parts: [
            {
              label: "a",
              prompt: "Find the size of each exterior angle.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the number of sides of the polygon.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the sum of the interior angles.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why using the exterior angle makes this question easier than using the interior angle sum formula directly.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interior + exterior",
                statement:
                  "Interior and exterior angles at a vertex sum to $180^\\circ$.",
              },
              {
                kind: "formula",
                name: "Exterior angles sum",
                statement:
                  "Exterior angles of a regular polygon sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Exterior angle $=180^\\circ-$ interior angle.",
                working: "180^\\circ-140^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Compute.",
                working: "=40^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
                working: "n=\\frac{360^\\circ}{40^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute.",
                working: "n=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the polygon has $9$ sides (a nonagon).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $(n-2)\\times180^\\circ$ with $n=9$.",
                working: "(9-2)\\times180^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compute.",
                working: "=7\\times180^\\circ=1260^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "State that the exterior angle gives $n$ directly via division by $360^\\circ$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Explain that the interior angle would require solving $\\frac{(n-2)\\times180^\\circ}{n}=140^\\circ$, which is algebraically harder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $40^\\circ$ (b) $9$ sides (c) $1260^\\circ$ (d) exterior angle $=\\frac{360^\\circ}{n}$ gives $n$ immediately",
            commonErrors: [
              "In (b) using $\\frac{360^\\circ}{140^\\circ}$ instead of the exterior angle.",
            ],
            examinerNote:
              "Part (d) requires a reason — simply restating the answer without comparing the two methods earns at most 1 mark.",
          },
        },
        {
          id: "ciem-u4-polygon-angles-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Each exterior angle of a regular polygon is $30^\\circ$.",
          parts: [
            { label: "a", prompt: "Find the number of sides.", marks: 3 },
            {
              label: "b",
              prompt: "Find the size of each interior angle.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the sum of the interior angles.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Check your answer to part (c) using the regular interior angle formula.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Exterior angles sum",
                statement:
                  "Exterior angles of a regular polygon sum to $360^\\circ$.",
              },
              {
                kind: "property",
                name: "Interior + exterior",
                statement:
                  "Interior and exterior angles at a vertex sum to $180^\\circ$.",
              },
              {
                kind: "formula",
                name: "Regular interior angle",
                statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Use $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
                working: "n=\\frac{360^\\circ}{30^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Compute.",
                working: "n=12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the polygon has $12$ sides (a dodecagon).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Interior angle $=180^\\circ-30^\\circ$.",
                working: "=150^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $(n-2)\\times180^\\circ$ with $n=12$.",
                working: "(12-2)\\times180^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compute.",
                working: "=1800^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Apply $\\frac{(n-2)\\times180^\\circ}{n}$ with $n=12$.",
                working: "\\frac{10\\times180^\\circ}{12}=150^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Comment that this matches the interior angle found in part (b), confirming the answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $12$ sides (b) $150^\\circ$ (c) $1800^\\circ$ (d) check gives $150^\\circ$ — consistent",
            commonErrors: [
              "In (d) checking the sum instead of the individual interior angle.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciem-u4-polygon-angles-notes",
      title: "Interior and exterior angles of polygons — revision notes",
      summary:
        "Interior sum $(n-2)\\times180^\\circ$ and exterior sum $360^\\circ$ for regular and irregular polygons.",
      sections: [
        {
          heading: "Interior angle sum",
          body: "$(n-2)\\times180^\\circ$ (split into $n-2$ triangles). Regular polygon interior angle $=\\frac{(n-2)\\times180^\\circ}{n}$.\n\n**Worked example.** Hexagon sum: $(6-2)\\times180^\\circ=720^\\circ$.",
        },
        {
          heading: "Exterior angles",
          body: "Exterior angles always sum to $360^\\circ$; regular exterior angle $=\\frac{360^\\circ}{n}$; interior $+$ exterior $=180^\\circ$ at each vertex.\n\n**Worked example.** Exterior angle $40^\\circ$: $n=\\frac{360}{40}=9$ sides.",
        },
        {
          heading: "Exam technique",
          body: "- 'Find $n$' questions: exterior angles are much easier — $n=\\frac{360^\\circ}{\\text{exterior angle}}$.\n- Given an interior angle of a regular polygon, convert to exterior first ($180-$ interior).\n- Interior-sum questions: don't forget the $-2$ — $n\\times180^\\circ$ is the most common error.",
        },
      ],
    },
  ],
  explainer: lesson45Explainer,
};
