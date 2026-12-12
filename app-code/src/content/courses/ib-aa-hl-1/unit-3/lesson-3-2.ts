import type { Lesson } from "../../../types.ts";
import { vectorFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson32: Lesson = {
  id: "aahl-u3-lesson-3-2",
  code: "3-2",
  title: "Lines in Three Dimensions",
  goal: "I CAN write equations of lines in three dimensions, find angles between lines, classify pairs of lines and analyse motion along lines.",
  standards: ["AHL 3.14", "AHL 3.15"],
  vocabulary: [
    {
      term: "Vector equation of a line",
      definition:
        "$\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$, where $\\boldsymbol{a}$ is the position vector of a point on the line, $\\boldsymbol{d}$ is a direction vector and $\\lambda\\in\\mathbb{R}$.",
    },
    {
      term: "Parametric equations",
      definition:
        "The component equations $x=a_1+\\lambda d_1$, $y=a_2+\\lambda d_2$, $z=a_3+\\lambda d_3$ of a line.",
    },
    {
      term: "Skew lines",
      definition:
        "Lines in three dimensions that are neither parallel nor intersecting.",
    },
    {
      term: "Coincident lines",
      definition:
        "Parallel lines that share a point, so they are the same line.",
    },
    {
      term: "Velocity vector",
      definition:
        "For motion $\\boldsymbol{r}=\\boldsymbol{a}+t\\boldsymbol{v}$, the vector $\\boldsymbol{v}$ is the velocity and $|\\boldsymbol{v}|$ is the speed.",
    },
  ],
  concepts: [
    {
      id: "aahl-u3-line-equations",
      title: "Equations of lines and angles between lines",
      skill:
        "Write vector and parametric equations of lines, test whether points lie on a line and find the angle between two lines.",
      lesson: {
        sections: [
          {
            heading: "Equations of a line",
            body: "A line is fixed by a point $A$ and a direction $\\boldsymbol{d}$: $\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$. Through two points $A$ and $B$ use $\\boldsymbol{d}=\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$. The parametric equations are the three component equations. A point lies on the line when one value of $\\lambda$ satisfies all three equations.",
          },
          {
            heading: "Angle between two lines",
            body: "The angle between two lines is the angle between their direction vectors, taken as acute (or $90^\\circ$): $\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$. The lines are perpendicular if $\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=0$ and parallel if $\\boldsymbol{d}_1=k\\boldsymbol{d}_2$. The shortest distance from a point $C$ to a line meets the line at the foot $P$ where $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 5], y: [-1, 4] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [-1, -0.3],
                    [3, 0.9],
                  ],
                },
                { t: "label", at: [2.9, 0.95], text: "$l$", offset: [0, 0] },
                {
                  t: "point",
                  at: [1.5, 1.5],
                  label: "$C$",
                  labelOffset: [0.3, 0.3],
                },
                {
                  t: "segment",
                  from: [1.5, 1.5],
                  to: [1.75, 0.53],
                  dashed: true,
                  label: "$\\perp$",
                  labelOffset: [0.2, 0.2],
                },
                {
                  t: "point",
                  at: [1.75, 0.53],
                  label: "$P$",
                  labelOffset: [0.4, -0.3],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [4, 1.2],
                  arrow: true,
                  label: "$\\boldsymbol{d}_1$",
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 2.6],
                  arrow: true,
                  label: "$\\boldsymbol{d}_2$",
                  labelOffset: [0.3, 0.2],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [4, 1.2],
                  to: [3, 2.6],
                  radius: 0.8,
                  label: "$\\theta$",
                },
              ],
              caption:
                "Schematic: the angle between two lines is the acute angle between their direction vectors; $CP\\perp l$ at the foot $P$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Vector equation",
            statement:
              "$\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$",
          },
          {
            name: "Angle between lines",
            statement:
              "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$",
          },
          {
            name: "Foot of perpendicular",
            statement:
              "$\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$ for $P$ on the line",
          },
        ],
        workedExample: {
          problem:
            "Find a vector equation of the line through $A(2,1,-3)$ and $B(5,-1,3)$.",
          solution:
            "$\\overrightarrow{AB}=\\begin{pmatrix} 3 \\\\ -2 \\\\ 6 \\end{pmatrix}$, so $\\boldsymbol{r}=\\begin{pmatrix} 2 \\\\ 1 \\\\ -3 \\end{pmatrix}+\\lambda\\begin{pmatrix} 3 \\\\ -2 \\\\ 6 \\end{pmatrix}$.",
        },
      },
      questions: [
        {
          id: "aahl-u3-lineeq-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A line has equation $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}+\\lambda\\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix}$. Which point lies on the line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(7,4,4)$" },
              { id: "b", text: "$(7,4,3)$" },
              { id: "c", text: "$(4,2,1)$" },
              { id: "d", text: "$(7,3,3)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point on a line",
                statement:
                  "A point lies on the line when a single $\\lambda$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Take $\\lambda=2$ in each component.",
                working:
                  "\\begin{pmatrix} 1+6 \\\\ 2+2 \\\\ -1+4 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate; the other options fail at least one coordinate for every $\\lambda$.",
                working: "(7,4,3)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $(7,4,3)$",
            commonErrors: [
              "Checking only the first coordinate.",
              "Using different values of $\\lambda$ for different coordinates.",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The point $(3,7,-1)$ lies on the line $\\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$. Find the value of $\\lambda$.",
          response: {
            type: "numeric",
            parts: [{ label: "$\\lambda$", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point on a line",
                statement:
                  "A point lies on the line when a single $\\lambda$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Use the $x$-coordinate: $0+\\lambda=3$.",
                working: "\\lambda=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify in the other coordinates: $y=1+2(3)=7$, $z=2-3=-1$.",
                working: "7\\ \\text{and}\\ -1\\ \\checkmark",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\lambda=3$",
            commonErrors: [
              "Using the $y$-equation and getting $\\lambda=3$ but not verifying (fine here, but students often stop early on inconsistent data).",
              "Sign error in $z=2-\\lambda$ giving $\\lambda=3$ vs $-1$.",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find a direction vector of the line that passes through the points $(1,0,2)$ and $(4,-3,8)$.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\begin{pmatrix} 4 \\\\ -3 \\\\ 8 \\end{pmatrix}$",
              },
              {
                id: "b",
                text: "$\\begin{pmatrix} 3 \\\\ -3 \\\\ 6 \\end{pmatrix}$",
              },
              {
                id: "c",
                text: "$\\begin{pmatrix} 3 \\\\ 3 \\\\ 6 \\end{pmatrix}$",
              },
              {
                id: "d",
                text: "$\\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Direction of a line",
                statement:
                  "Through two points $A$ and $B$ the direction vector is $\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract the first point's coordinates from the second's.",
                working:
                  "\\begin{pmatrix} 4-1 \\\\ -3-0 \\\\ 8-2 \\end{pmatrix}=\\begin{pmatrix} 3 \\\\ -3 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any non-zero scalar multiple is also a direction vector; the other options are not parallel to this.",
                working: "(3,-3,6)\\ \\checkmark",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** $\\begin{pmatrix} 3 \\\\ -3 \\\\ 6 \\end{pmatrix}$ (or any non-zero multiple, e.g. $\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$)",
            commonErrors: [
              "Using the position vector of $B$ itself as the direction (option c).",
              "Subtracting in the wrong order (gives the opposite direction, still valid but not listed).",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Two lines have direction vectors $\\boldsymbol{d}_1=\\begin{pmatrix} 2 \\\\ 1 \\\\ 2 \\end{pmatrix}$ and $\\boldsymbol{d}_2=\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$. Find the acute angle between the lines, in degrees correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle",
                answer: 63.6,
                tolerance: 0.05,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$ (acute angle).",
              },
            ],
            steps: [
              {
                reasoning: "Scalar product and magnitudes.",
                working:
                  "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=2-2+4=4,\\quad |\\boldsymbol{d}_1|=|\\boldsymbol{d}_2|=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the formula.",
                working: "\\cos\\theta=\\frac{4}{9}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\theta=63.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$63.6^\\circ$",
            commonErrors: [
              "Using the position vectors of points on the lines instead of direction vectors.",
              "Forgetting the modulus and reporting $115.6^\\circ$ if the product were negative (here it is positive).",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which set of parametric equations describes the line through $(2,-1,3)$ with direction vector $\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$x=2+2\\lambda,\\ y=-1+\\lambda,\\ z=3-\\lambda$",
              },
              {
                id: "b",
                text: "$x=\\lambda,\\ y=-1+2\\lambda,\\ z=3-\\lambda$",
              },
              {
                id: "c",
                text: "$x=2+\\lambda,\\ y=-1+\\lambda,\\ z=3-2\\lambda$",
              },
              {
                id: "d",
                text: "$x=2+\\lambda,\\ y=-1+2\\lambda,\\ z=3-\\lambda$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Parametric equations",
                statement:
                  "$x=a_1+\\lambda d_1$, $y=a_2+\\lambda d_2$, $z=a_3+\\lambda d_3$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add $\\lambda$ times each direction component to the corresponding point coordinate.",
                working: "x=2+\\lambda,\\ y=-1+2\\lambda,\\ z=3-\\lambda",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Match with the options; note the minus sign in the $z$-direction.",
                working: "option (a)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** $x=2+\\lambda,\\ y=-1+2\\lambda,\\ z=3-\\lambda$",
            commonErrors: [
              "Losing the minus sign in the $z$-component (option b swaps components).",
              "Using the origin as the point (option c).",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Two lines have direction vectors $\\begin{pmatrix} 2 \\\\ k \\\\ 3 \\end{pmatrix}$ and $\\begin{pmatrix} 4 \\\\ 6 \\\\ 6 \\end{pmatrix}$. Given that the lines are parallel, find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Parallel vectors",
                statement:
                  "Non-zero vectors are parallel if $\\boldsymbol{d}_1=k\\boldsymbol{d}_2$ for some scalar $k\\ne0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The second direction is twice the first's first component, so use ratio $2$.",
                working:
                  "\\begin{pmatrix} 4 \\\\ 6 \\\\ 6 \\end{pmatrix}=2\\begin{pmatrix} 2 \\\\ k \\\\ 3 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compare the $y$-components.",
                working: "6=2k\\Rightarrow k=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify the $z$-component: $2\\times3=6$ is consistent.",
                working: "k=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=3$",
            commonErrors: [
              "Setting the vectors equal instead of proportional.",
              "Using the wrong ratio (e.g. $k=6$ from $6/k=1$).",
            ],
            examinerNote:
              "Check: $2(2,3,3)=(4,6,6)$, so the directions are parallel.",
          },
        },
        {
          id: "aahl-u3-lineeq-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 10,
          stem: "The line $L$ passes through the points $A(1,2,0)$ and $B(4,-1,3)$. A second line $M$ has direction vector $\\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$. The point $C$ has coordinates $(1,1,2)$.",
          parts: [
            {
              label: "a",
              prompt: "Write down a vector equation of $L$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the acute angle between $L$ and $M$, in degrees correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Show that the foot of the perpendicular from $C$ to $L$ is the point $P(2,1,1)$.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Hence find the shortest distance from $C$ to $L$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector equation of a line",
                statement:
                  "$\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$.",
              },
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
              {
                kind: "principle",
                name: "Shortest distance to a line",
                statement:
                  "The foot $P$ satisfies $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$, and the distance is $|\\overrightarrow{CP}|$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Find $\\overrightarrow{AB}=(3,-3,3)$, which simplifies to $(1,-1,1)$.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 3 \\\\ -3 \\\\ 3 \\end{pmatrix}\\parallel\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Write the equation using $A$ and the simplified direction.",
                working:
                  "\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Scalar product and magnitudes of the directions.",
                working:
                  "\\boldsymbol{d}_L\\cdot\\boldsymbol{d}_M=2-1+1=2,\\quad |\\boldsymbol{d}_L|=\\sqrt3,\\quad |\\boldsymbol{d}_M|=\\sqrt6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the angle formula.",
                working: "\\cos\\theta=\\frac{2}{\\sqrt{18}}=0.4714",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\theta=61.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A general point of $L$ is $(1+\\lambda,2-\\lambda,\\lambda)$; form $\\overrightarrow{CP}$.",
                working:
                  "\\overrightarrow{CP}=\\begin{pmatrix} \\lambda \\\\ 1-\\lambda \\\\ \\lambda-2 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Perpendicularity requires $\\overrightarrow{CP}\\cdot\\boldsymbol{d}_L=0$.",
                working:
                  "\\lambda-(1-\\lambda)+(\\lambda-2)=3\\lambda-3=0\\Rightarrow\\lambda=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Substitute $\\lambda=1$ to get $P(2,1,1)$, and check $\\overrightarrow{CP}\\cdot\\boldsymbol{d}_L=1+0-1=0$.",
                working: "P=(2,1,1)\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Find $\\overrightarrow{CP}$ at $\\lambda=1$.",
                working:
                  "\\overrightarrow{CP}=\\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Its magnitude is the shortest distance.",
                working: "\\sqrt{1+0+1}=\\sqrt2\\approx1.41",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ (b) $61.9^\\circ$ (c) $P=(2,1,1)$ at $\\lambda=1$ (d) $\\sqrt2\\approx1.41$",
            commonErrors: [
              "Forming $\\overrightarrow{PC}$ instead of $\\overrightarrow{CP}$ (distance unchanged but the dot product sign flips — still zero here).",
              "Using $\\cos\\theta$ without the modulus and reporting an obtuse angle if the product were negative.",
            ],
            examinerNote:
              "Check (b): $\\frac{2}{\\sqrt{18}}=\\frac{2}{4.243}=0.4714$, $\\arccos=61.87^\\circ$.",
          },
        },
        {
          id: "aahl-u3-lineeq-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A line has equation $\\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 2 \\\\ 1 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$. Which point lies on the line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(3,0,5)$" },
              { id: "b", text: "$(2,0,5)$" },
              { id: "c", text: "$(2,4,5)$" },
              { id: "d", text: "$(1,3,3)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point on a line",
                statement:
                  "A point lies on the line when a single $\\lambda$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Take $\\lambda=2$: $(0+2,\\,2-2,\\,1+4)=(2,0,5)$.",
                working: "(2,0,5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options fail at least one coordinate for every $\\lambda$.",
                working: "option (d)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $(2,0,5)$",
            commonErrors: [
              "Checking only the $x$-coordinate (option c has $x=3$ which would need $\\lambda=3$, giving $y=-1\\ne0$).",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Find the shortest distance from the point $C(0,0,3)$ to the line $L$ with equation $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Shortest distance to a line",
                statement:
                  "The foot $P$ on $L$ satisfies $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$; the distance is $|\\overrightarrow{CP}|$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write a general point of $L$ and form $\\overrightarrow{CP}$.",
                working:
                  "X=(1+\\lambda,1,\\lambda),\\quad \\overrightarrow{CP}=\\begin{pmatrix} 1+\\lambda \\\\ 1 \\\\ \\lambda-3 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$.",
                working:
                  "(1+\\lambda)+0+(\\lambda-3)=2\\lambda-2=0\\Rightarrow\\lambda=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $\\overrightarrow{CP}$ at $\\lambda=1$.",
                working:
                  "\\overrightarrow{CP}=\\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Its magnitude is the distance.",
                working: "\\sqrt{4+1+4}=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Using $\\overrightarrow{PC}$ (same magnitude, so distance unaffected).",
              "Forgetting to subtract $C$'s coordinates when forming $\\overrightarrow{CP}$.",
            ],
            examinerNote:
              "Check: foot is $P=(2,1,1)$ and $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=2+0-2=0$.",
          },
        },
        {
          id: "aahl-u3-lineeq-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\mu\\begin{pmatrix} 4 \\\\ -2 \\\\ 2 \\end{pmatrix}$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lines are skew." },
              { id: "b", text: "The lines are parallel and distinct." },
              { id: "c", text: "The lines intersect at exactly one point." },
              { id: "d", text: "The lines are coincident." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Parallel lines",
                statement:
                  "Lines are parallel when their direction vectors are scalar multiples; they are coincident only if they share a point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The directions are parallel since $(4,-2,2)=2(2,-1,1)$. Test whether $(1,0,0)$ lies on $L_1$: $\\lambda=\\frac12$ gives $(1,-\\frac12,\\frac12)\\ne(1,0,0)$.",
                working: "(1,0,0)\\notin L_1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Parallel with no common point means distinct parallel lines.",
                working: "parallel\\ \\text{and}\\ \\text{distinct}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** The lines are parallel and distinct.",
            commonErrors: [
              "Stopping at 'parallel' without testing a point (option b).",
              "Assuming non-parallel-looking equations must intersect or be skew.",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 7,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 2 \\\\ 4 \\\\ 2 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the direction vectors of $L_1$ and $L_2$ are not parallel.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the values of $\\lambda$ and $\\mu$ that satisfy the $x$-, $y$- and $z$-coordinate equations simultaneously, or show that no such pair exists using two of the equations.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Hence determine whether the lines intersect, are parallel, coincident or skew.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Find the acute angle between $L_1$ and $L_2$, in degrees correct to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "Lines intersect if one pair $(\\lambda,\\mu)$ satisfies all three coordinate equations.",
              },
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "If the directions were parallel, $(1,-1,0)=k(1,2,1)$; the third component gives $k=0$ but then the first gives $1=0$, a contradiction.",
                working: "not\\ parallel",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Equate coordinates: $\\lambda=2+\\mu$ (x), $2\\lambda=4-\\mu$ (y), $\\lambda=2$ (z).",
                working:
                  "\\lambda=2+\\mu,\\quad 2\\lambda=4-\\mu,\\quad \\lambda=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "From the $z$-equation $\\lambda=2$; substitute into the $x$-equation.",
                working: "2=2+\\mu\\Rightarrow\\mu=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Check the $y$-equation: $2(2)=4$ and $4-0=4$, satisfied.",
                working: "4=4\\ \\checkmark",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "All three equations hold at $(\\lambda,\\mu)=(2,0)$, giving the common point $(2,4,2)$.",
                working: "intersect\\ at\\ (2,4,2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Scalar product and magnitudes of the directions.",
                working:
                  "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=1-2+0=-1,\\quad |\\boldsymbol{d}_1|=\\sqrt6,\\quad |\\boldsymbol{d}_2|=\\sqrt2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Apply the angle formula and evaluate.",
                working:
                  "\\cos\\theta=\\frac{1}{\\sqrt{12}}=0.2887\\Rightarrow\\theta=73.2^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $\\lambda=2$, $\\mu=0$ (c) intersect at $(2,4,2)$ (d) $73.2^\\circ$",
            commonErrors: [
              "Assuming the lines are skew because $L_2$'s base point looks different — always test with the equations.",
              "Using $\\cos\\theta=-\\frac{1}{\\sqrt{12}}$ and reporting $106.8^\\circ$; the angle between lines is acute.",
            ],
            examinerNote:
              "Check: at $\\lambda=2$, $L_1$ gives $(2,4,2)$; at $\\mu=0$, $L_2$ gives $(2,4,2)$.",
          },
        },
        {
          id: "aahl-u3-lineeq-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "Two particles $P$ and $Q$ move in straight lines with position vectors $\\boldsymbol{r}_P=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{r}_Q=\\begin{pmatrix} 6 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$, where $t\\ge0$ is time in seconds and distances are in metres. This question investigates how close the particles come.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the velocity vector of each particle and find each speed.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Show that $\\overrightarrow{PQ}=\\begin{pmatrix} 6-2t \\\\ -t \\\\ t \\end{pmatrix}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Hence show that the distance $d$ between the particles satisfies $d^2=6t^2-24t+36$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the minimum distance between the particles and the time at which it occurs.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "Determine whether the two particles ever occupy the same position, justifying your answer.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity and speed",
                statement:
                  "For $\\boldsymbol{r}=\\boldsymbol{a}+t\\boldsymbol{v}$, velocity is $\\boldsymbol{v}$ and speed is $|\\boldsymbol{v}|$.",
              },
              {
                kind: "formula",
                name: "Relative position",
                statement:
                  "$\\overrightarrow{PQ}=\\boldsymbol{r}_Q-\\boldsymbol{r}_P$ and $d^2=\\overrightarrow{PQ}\\cdot\\overrightarrow{PQ}$.",
              },
              {
                kind: "principle",
                name: "Minimum of a quadratic",
                statement:
                  "$\\alpha t^2+\\beta t+\\gamma$ with $\\alpha>0$ is minimized at $t=-\\frac\\beta{2\\alpha}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Read the velocities from the coefficients of $t$.",
                working:
                  "\\boldsymbol{v}_P=\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix},\\quad \\boldsymbol{v}_Q=\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Both speeds are $\\sqrt{1+1+0}=\\sqrt2$ and $\\sqrt{1+0+1}=\\sqrt2$.",
                working:
                  "\\text{speed}=\\sqrt2\\ \\text{m s}^{-1}\\ \\text{for both}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Subtract $\\boldsymbol{r}_P$ from $\\boldsymbol{r}_Q$.",
                working:
                  "\\overrightarrow{PQ}=\\begin{pmatrix} 6-t-t \\\\ 0-t \\\\ t-0 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working:
                  "\\begin{pmatrix} 6-2t \\\\ -t \\\\ t \\end{pmatrix}\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Sum the squares of the components.",
                working: "d^2=(6-2t)^2+t^2+t^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Expand: $36-24t+4t^2+t^2+t^2$.",
                working: "d^2=6t^2-24t+36\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Complete the square or use the vertex formula.",
                working: "d^2=6(t-2)^2+12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "The minimum occurs when the square term is zero.",
                working: "t=2\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Then $d^2=12$.",
                working:
                  "d_{\\min}=\\sqrt{12}=2\\sqrt3\\approx3.46\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "For a collision, $\\overrightarrow{PQ}=\\boldsymbol{0}$ needs $6-2t=0$ and $-t=0$ simultaneously, giving $t=3$ and $t=0$ — impossible.",
                working: "t=3\\ \\text{and}\\ t=0\\ \\text{contradiction}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Alternatively, the minimum distance $2\\sqrt3>0$, so the particles never coincide.",
                working: "d_{\\min}>0\\Rightarrow\\text{no collision}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning: "State the conclusion.",
                working: "\\text{They never occupy the same position.}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) speeds $\\sqrt2$ m/s each (b) shown (c) shown (d) minimum distance $2\\sqrt3\\approx3.46$ m at $t=2$ s (e) they never collide",
            commonErrors: [
              "Subtracting in the wrong order for $\\overrightarrow{PQ}$ (distance unchanged but part (b) fails).",
              "Claiming a collision because the paths might intersect — check the time parameter.",
            ],
            examinerNote:
              "Check: at $t=2$, $P=(2,2,0)$ and $Q=(4,0,2)$, so $|PQ|=\\sqrt{4+4+4}=\\sqrt{12}$.",
          },
        },
        {
          id: "aahl-u3-lineeq-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A line has equation $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ -2 \\end{pmatrix}+\\lambda\\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix}$. Which point lies on the line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(7,1,2)$" },
              { id: "b", text: "$(4,2,0)$" },
              { id: "c", text: "$(7,2,0)$" },
              { id: "d", text: "$(7,2,2)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point on a line",
                statement:
                  "A point lies on the line when a single $\\lambda$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Take $\\lambda=2$.",
                working:
                  "\\begin{pmatrix} 1+6 \\\\ 0+2 \\\\ -2+4 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "(7,2,2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $(7,2,2)$",
            commonErrors: [
              "Checking only the first coordinate.",
              "Using different values of $\\lambda$ for different coordinates.",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Two lines have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 3 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ 1 \\\\ 2 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 2 \\\\ -1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ -4 \\\\ 8 \\end{pmatrix}$. Find the acute angle between $L_1$ and $L_2$, in degrees to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle",
                answer: 58.8,
                tolerance: 0.05,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Scalar product and magnitudes of the direction vectors.",
                working:
                  "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=2-4+16=14,\\quad |\\boldsymbol{d}_1|=3,\\quad |\\boldsymbol{d}_2|=9",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the angle formula.",
                working: "\\cos\\theta=\\frac{14}{27}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse cosine.",
                working: "\\theta=58.8^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$58.8^\\circ$",
            commonErrors: [
              "Using position vectors instead of direction vectors.",
              "Evaluating $\\sqrt{1+16+64}$ as $\\sqrt{81}=9$ but then using $81$ in the formula.",
            ],
          },
        },
        {
          id: "aahl-u3-lineeq-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Two lines have direction vectors $\\begin{pmatrix} k \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $\\begin{pmatrix} 2 \\\\ k \\\\ -4 \\end{pmatrix}$. The lines are perpendicular. Find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: -1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular lines",
                statement:
                  "Lines are perpendicular if and only if $\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set the scalar product equal to zero.",
                working: "k(2)+2(k)+(-1)(-4)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify (note $(-1)(-4)=+4$).",
                working: "4k+4=0",
                marks: 2,
                markCode: "A",
              },
              { reasoning: "Solve.", working: "k=-1", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$k=-1$",
            commonErrors: [
              "Writing $(-1)(-4)=-4$ and obtaining $k=1$.",
              "Setting the vectors equal instead of the scalar product to zero.",
            ],
            examinerNote:
              "Check: $\\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}\\cdot\\begin{pmatrix} 2 \\\\ -1 \\\\ -4 \\end{pmatrix}=-2-2+4=0$.",
          },
        },
        {
          id: "aahl-u3-lineeq-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The line $L$ has equation $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix}+t\\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$. The line $M$ has equation $\\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}+s\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$. The point $C$ has coordinates $(4,1,3)$.",
          parts: [
            {
              label: "a",
              prompt: "Show that the point $B(5,0,-1)$ lies on $L$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the acute angle between $L$ and $M$, in degrees to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Show that the foot of the perpendicular from $C$ to $L$ is the point $P(3,-1,1)$.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Hence find the shortest distance from $C$ to $L$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point on a line",
                statement:
                  "A point lies on the line if one value of $t$ satisfies all three coordinate equations.",
              },
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
              {
                kind: "principle",
                name: "Shortest distance to a line",
                statement:
                  "The shortest distance from $C$ to $L$ is $|\\overrightarrow{CP}|$ where $P$ is on $L$ and $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Equate coordinates; the first gives $1+2t=5$ so $t=2$.",
                working: "1+2t=5\\Rightarrow t=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Check the other two coordinates with $t=2$.",
                working: "-2+2=0,\\quad 3-4=-1\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Scalar product and magnitudes.",
                working:
                  "\\boldsymbol{d}_L\\cdot\\boldsymbol{d}_M=4+3-12=-5,\\quad |\\boldsymbol{d}_L|=3,\\quad |\\boldsymbol{d}_M|=7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use the modulus of the scalar product to obtain the acute angle.",
                working: "\\cos\\theta=\\frac{5}{21}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\theta=76.2^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A general point of $L$ is $(1+2t,-2+t,3-2t)$; form $\\overrightarrow{CP}$.",
                working:
                  "\\overrightarrow{CP}=\\begin{pmatrix} 2t-3 \\\\ t-3 \\\\ -2t \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Perpendicularity requires $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=0$.",
                working: "2(2t-3)+(t-3)-2(-2t)=9t-9=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve and substitute $t=1$.",
                working: "t=1\\Rightarrow P=(3,-1,1)\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Find $\\overrightarrow{CP}$ at $t=1$.",
                working:
                  "\\overrightarrow{CP}=\\begin{pmatrix} -1 \\\\ -2 \\\\ -2 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Its magnitude is the shortest distance.",
                working: "\\sqrt{1+4+4}=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $t=2$ gives $B$ (b) $76.2^\\circ$ (c) $P=(3,-1,1)$ at $t=1$ (d) $3$",
            commonErrors: [
              "Using $\\cos\\theta=-\\frac5{21}$ and giving the obtuse angle $103.8^\\circ$.",
              "Forming $\\overrightarrow{CP}$ with the wrong sign (still gives the same distance but sign errors in $t$).",
            ],
            examinerNote:
              "Check in (c): $\\overrightarrow{CP}\\cdot\\boldsymbol{d}=-2-2+4=0$.",
          },
          figure: vectorFigure({
            points: { A: [0, 0], B: [5, 2] },
            arrows: [
              {
                from: [0, 0],
                to: [5, 2],
                label: "$\\boldsymbol{d}=\\overrightarrow{AB}$",
              },
            ],
            caption:
              "A line is fixed by a point $A$ and a direction $\\boldsymbol{d}$: $\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$ (schematic).",
          }),
        },
        {
          id: "aahl-u3-lineeq-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 5,
          stem: "The diagram shows a point $A$ and a direction vector $\\boldsymbol{d}$ for a line $L$ in three-dimensional space. Given $A=(1,-2,3)$ and $\\boldsymbol{d}=\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$:",
          figure: vectorFigure({
            points: { A: [0, 0] },
            arrows: [{ from: [0, 0], to: [4, 2], label: "$\\boldsymbol{d}$" }],
            caption:
              "The line through $A$ in direction $\\boldsymbol{d}$: $\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$ (schematic, not to scale).",
          }),
          parts: [
            { label: "a", prompt: "Write a vector equation of $L$.", marks: 1 },
            {
              label: "b",
              prompt: "Write the parametric equations of $L$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write a Cartesian equation of $L$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Vector equation",
                statement:
                  "$\\boldsymbol{r}=\\boldsymbol{a}+\\lambda\\boldsymbol{d}$ with $\\boldsymbol{a}$ the position vector of a point on the line.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Substitute $\\boldsymbol{a}=(1,-2,3)^T$ and $\\boldsymbol{d}=(2,1,-1)^T$.",
                working:
                  "\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Read off the three component equations.",
                working: "x=1+2\\lambda,\\ y=-2+\\lambda,\\ z=3-\\lambda",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Eliminate $\\lambda$: $\\lambda=\\frac{x-1}{2}=y+2=3-z$.",
                working: "\\frac{x-1}{2}=y+2=\\frac{3-z}{1}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "State the Cartesian form with the correct sign on $z$.",
                working: "\\frac{x-1}{2}=y+2=3-z",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$ (b) $x=1+2\\lambda$, $y=-2+\\lambda$, $z=3-\\lambda$ (c) $\\frac{x-1}{2}=y+2=3-z$",
            commonErrors: [
              "Writing $\\frac{z-3}{-1}$ inconsistently with $3-z$ — both are acceptable but signs must match.",
              "Using $-\\boldsymbol{d}$ is fine for a line, but mixing $\\boldsymbol{d}$ and $-\\boldsymbol{d}$ within one equation is an error.",
            ],
          },
        },
      ],
    },
    {
      id: "aahl-u3-line-relationships",
      title: "Intersecting, parallel and skew lines; motion along lines",
      skill:
        "Classify pairs of lines, find intersection points and analyse motion and closest approach of objects moving along lines.",
      lesson: {
        sections: [
          {
            heading: "Classifying pairs of lines",
            body: "Compare direction vectors first. If they are parallel, the lines are parallel or coincident: test whether a point of one lies on the other. If they are not parallel, equate the position vectors. Use two coordinate equations to find $\\lambda,\\mu$, then test them in the third. If all three hold, the lines intersect at that point; if not, the lines are skew.",
          },
          {
            heading: "Motion and closest approach",
            body: "An object with $\\boldsymbol{r}=\\boldsymbol{a}+t\\boldsymbol{v}$ moves with constant velocity $\\boldsymbol{v}$. Two paths may cross at a point even though the objects are never there at the same time; a collision needs the same $t$. To find the closest approach of two objects, find the relative position $\\boldsymbol{D}(t)=\\boldsymbol{r}_Q-\\boldsymbol{r}_P$ and minimize $|\\boldsymbol{D}(t)|^2$, a quadratic in $t$ (for example by completing the square, or from $\\boldsymbol{D}\\cdot\\boldsymbol{V}=0$).",
          },
        ],
        keyFormulas: [
          {
            name: "Intersection test",
            statement: "Solve two coordinate equations, then check the third.",
          },
          {
            name: "Relative position",
            statement:
              "$\\boldsymbol{D}(t)=\\boldsymbol{D}_0+t\\boldsymbol{V}$ with $\\boldsymbol{V}=\\boldsymbol{v}_Q-\\boldsymbol{v}_P$",
          },
        ],
        workedExample: {
          problem:
            "Show that $\\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ are skew.",
          solution:
            "The directions are not parallel. Equating: $\\lambda=\\mu$, $\\lambda=0$, $0=1$. The third equation fails (and $\\lambda=\\mu=0$ from the first two), so there is no common point. The lines are skew.",
        },
      },
      questions: [
        {
          id: "aahl-u3-linerel-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lines are coincident." },
              { id: "b", text: "The lines are parallel and distinct." },
              { id: "c", text: "The lines intersect at exactly one point." },
              { id: "d", text: "The lines are skew." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Skew lines",
                statement:
                  "Lines in three dimensions that are neither parallel nor intersecting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The directions $(1,1,0)$ and $(1,0,0)$ are not scalar multiples, so the lines are not parallel. Equate coordinates: $\\lambda=\\mu$ (x), $\\lambda=0$ (y), $0=1$ (z).",
                working: "z\\text{-equation: }0=1\\ \\text{fails}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No pair $(\\lambda,\\mu)$ satisfies all three equations, so there is no common point: the lines are skew.",
                working: "skew",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** The lines are skew.",
            commonErrors: [
              "Forgetting to test the third coordinate equation.",
              "Assuming non-parallel lines in 3D must intersect (they need not — that is what skew means).",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 3 \\\\ 5 \\\\ -1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. Show that the lines intersect and find the coordinates of the point of intersection.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 3 },
              { label: "$y$", answer: 5 },
              { label: "$z$", answer: -1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "Lines intersect if one pair $(\\lambda,\\mu)$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Equate the coordinates.",
                working:
                  "1+\\lambda=3+\\mu,\\quad 1+2\\lambda=5+\\mu,\\quad 1-\\lambda=-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The $z$-equation gives $\\lambda=2$; the $y$-equation then gives $\\mu=0$.",
                working: "\\lambda=2,\\quad \\mu=0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Check the $x$-equation: $1+2=3$ and $3+0=3$, satisfied, so the lines intersect.",
                working: "3=3\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $\\lambda=2$ into $L_1$.",
                working: "(3,5,-1)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The lines intersect at $(3,5,-1)$.",
            commonErrors: [
              "Not verifying the third equation before claiming intersection.",
              "Using the same parameter for both lines.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two lines are parallel. Which additional test decides whether they are coincident or distinct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Check whether their position vectors are equal.",
              },
              {
                id: "b",
                text: "Check whether the angle between them is $0^\\circ$.",
              },
              {
                id: "c",
                text: "Check whether their direction vectors have the same magnitude.",
              },
              {
                id: "d",
                text: "Check whether a point of one line lies on the other line.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coincident lines",
                statement:
                  "Parallel lines that share a point are the same line; parallel lines with no common point are distinct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Parallel directions are already established; the only remaining question is whether the lines share a point.",
                working: "\\text{test a point on one line against the other}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If a point of one line satisfies the other's equation, the lines coincide; otherwise they are distinct.",
                working: "option (b)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Check whether a point of one line lies on the other line.",
            commonErrors: [
              "Thinking equal magnitude direction vectors are needed (any non-zero scalar multiple works).",
              "Comparing position vectors, which depend on the chosen base point.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q8",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ k \\\\ 0 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$. Given that the lines intersect, find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "At an intersection the position vectors are equal for some $\\lambda$ and $\\mu$.",
              },
            ],
            steps: [
              {
                reasoning: "Equate the coordinates.",
                working:
                  "1+2\\lambda=\\mu,\\quad \\lambda=k-\\mu,\\quad 2+\\lambda=2\\mu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From the $x$-equation $\\mu=1+2\\lambda$; substitute into the $z$-equation: $2+\\lambda=2+4\\lambda$.",
                working: "\\lambda=0,\\quad \\mu=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the $y$-equation with $\\lambda=0$, $\\mu=1$.",
                working: "0=k-1\\Rightarrow k=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "k=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=1$",
            commonErrors: [
              "Substituting into the $y$-equation before finding $\\lambda$ and $\\mu$.",
              "Sign error: $2+\\lambda=2(1+2\\lambda)$ gives $\\lambda=0$.",
            ],
            examinerNote: "For any other value of $k$ the lines are skew.",
          },
        },
        {
          id: "aahl-u3-linerel-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two particles move along straight-line paths that intersect at a point $P$. Does this mean the particles collide at $P$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "No — a collision requires the particles to be at $P$ at the same time.",
              },
              { id: "b", text: "Yes, provided both paths are straight lines." },
              {
                id: "c",
                text: "Yes, because intersecting paths always mean a collision.",
              },
              {
                id: "d",
                text: "No — straight-line paths can never intersect.",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Collision",
                statement:
                  "Two objects collide when their position vectors are equal for the same value of time $t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Intersecting paths mean there is a common point, but each path is traced with its own parameter; the objects may reach it at different times.",
                working:
                  "\\text{paths meet}\\ \\not\\Rightarrow\\ \\text{same time}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A collision needs a single $t$ giving equal position vectors.",
                working: "option (b)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** No — a collision requires the particles to be at $P$ at the same time.",
            commonErrors: [
              "Confusing 'paths intersect' with 'objects collide'.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Particle $P$ has position vector $\\boldsymbol{r}_P=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ and particle $Q$ has position vector $\\boldsymbol{r}_Q=\\begin{pmatrix} 4 \\\\ 2 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$, where $t\\ge0$ is time in seconds. Find the time at which the particles collide, if they do.",
          response: {
            type: "numeric",
            parts: [{ label: "$t$", answer: 2, unit: "seconds" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Collision",
                statement:
                  "A collision occurs when $\\boldsymbol{r}_P=\\boldsymbol{r}_Q$ for the same value of $t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equate the position vectors component by component.",
                working: "t=4-t,\\quad t=2,\\quad t=t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the $x$-equation.",
                working: "2t=4\\Rightarrow t=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check the $y$-equation at $t=2$: $P$ has $y=2$ and $Q$ has $y=2$, satisfied; the $z$-equations are identical.",
                working: "2=2\\ \\checkmark",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the collision time.",
                working: "t=2\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=2$ seconds",
            commonErrors: [
              "Equating the paths with different parameters $\\lambda,\\mu$ instead of the same $t$.",
              "Not checking all three coordinates.",
            ],
            examinerNote: "At $t=2$ both particles are at $(2,2,2)$.",
          },
        },
        {
          id: "aahl-u3-linerel-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 3 \\\\ 1 \\\\ 0 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the direction vectors of $L_1$ and $L_2$ are not parallel.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Use the $x$- and $y$-coordinate equations to find $\\lambda$ and $\\mu$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Hence determine whether the lines intersect or are skew.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the acute angle between $L_1$ and $L_2$, in degrees.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "Equate position vectors; use two equations to solve for the parameters, then test the third.",
              },
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "If $(1,1,2)=k(2,-1,1)$ then $k=\\frac12$ from the first component, but the second gives $k=-1$; contradiction.",
                working: "not\\ parallel",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Equate $x$ and $y$: $1+2\\lambda=3+\\mu$ and $-\\lambda=1+\\mu$.",
                working: "1+2\\lambda=3+\\mu,\\quad -\\lambda=1+\\mu",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "From the second, $\\lambda=-1-\\mu$; substitute into the first.",
                working:
                  "1-2-2\\mu=3+\\mu\\Rightarrow\\mu=-\\tfrac43,\\ \\lambda=\\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the parameter values.",
                working: "\\lambda=\\tfrac13,\\ \\mu=-\\tfrac43",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Test the $z$-equation: $L_1$ gives $2+\\frac13=\\frac73$ while $L_2$ gives $0+2\\left(-\\frac43\\right)=-\\frac83$. Not equal.",
                working: "\\tfrac73\\ne-\\tfrac83",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "The lines are not parallel and do not intersect.",
                working: "skew",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Scalar product and magnitudes of the directions.",
                working:
                  "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=2-1+2=3,\\quad |\\boldsymbol{d}_1|=|\\boldsymbol{d}_2|=\\sqrt6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Apply the formula: $\\cos\\theta=\\frac{3}{6}=\\frac12$.",
                working: "\\theta=60^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $\\lambda=\\frac13$, $\\mu=-\\frac43$ (c) skew (d) $60^\\circ$",
            commonErrors: [
              "Forgetting to test the third equation and wrongly claiming intersection.",
              "Reporting $120^\\circ$ instead of the acute $60^\\circ$.",
            ],
            examinerNote:
              "Check: $\\frac{3}{6}=\\frac12$ gives the acute angle between the lines.",
          },
        },
        {
          id: "aahl-u3-linerel-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lines are parallel and distinct." },
              { id: "b", text: "The lines are skew." },
              { id: "c", text: "The lines are coincident." },
              { id: "d", text: "The lines intersect at exactly one point." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coincident lines",
                statement:
                  "Parallel lines that share a point are the same line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The directions are identical, hence parallel. The point $(1,1,1)$ lies on $L_1$ at $\\lambda=1$, so the lines share a point.",
                working: "(1,1,1)\\in L_1\\ \\text{at}\\ \\lambda=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Parallel lines sharing a point are coincident.",
                working: "coincident",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** The lines are coincident.",
            commonErrors: [
              "Calling them 'parallel and distinct' without testing a point.",
              "Thinking different parameter names ($\\lambda$ vs $\\mu$) make them different lines.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ k \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$. Given that the lines intersect, find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: -2 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "At an intersection the position vectors are equal for some $\\lambda$ and $\\mu$.",
              },
            ],
            steps: [
              {
                reasoning: "Equate the coordinates.",
                working: "1+\\lambda=\\mu,\\quad \\lambda=k,\\quad 0=1+\\mu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The $z$-equation gives $\\mu=-1$; the $x$-equation then gives $\\lambda=-2$.",
                working: "\\mu=-1,\\quad \\lambda=-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the $y$-equation: $\\lambda=k$.",
                working: "k=-2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "k=-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=-2$",
            commonErrors: [
              "Forgetting that $L_1$'s $z$-coordinate is constant $0$, forcing $\\mu=-1$.",
              "Sign error giving $k=2$.",
            ],
            examinerNote: "The lines meet at $(-1,-2,0)$.",
          },
        },
        {
          id: "aahl-u3-linerel-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Particles $P$ and $Q$ move with position vectors $\\boldsymbol{r}_P=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 2 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{r}_Q=\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 0 \\\\ 2 \\\\ 0 \\end{pmatrix}$ ($t\\ge0$). At what value of $t$ are the particles closest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$t=0.25$" },
              { id: "b", text: "$t=0.125$" },
              { id: "c", text: "$t=0.5$" },
              { id: "d", text: "$t=1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Closest approach",
                statement:
                  "Minimize $d^2=|\\overrightarrow{PQ}|^2$, a quadratic in $t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\overrightarrow{PQ}=(1-2t,\\,2t,\\,0)$, so $d^2=(1-2t)^2+4t^2=8t^2-4t+1$. The vertex is at $t=\\frac{4}{16}=0.25$.",
                working: "t=\\frac{4}{2\\times8}=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is a minimum since the quadratic opens upward; the closest time is $t=0.25$.",
                working: "t=0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $t=0.25$",
            commonErrors: [
              "Minimizing $d$ instead of $d^2$ (same answer here but messier algebra).",
              "Using $t=-\\frac{b}{a}$ instead of $-\\frac{b}{2a}$.",
            ],
            examinerNote:
              "At $t=0.25$, $d^2=0.5$ and the particles are at $(0.5,0,0)$ and $(1,0.5,0)$.",
          },
        },
        {
          id: "aahl-u3-linerel-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 7,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ 1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 2 \\\\ 4 \\\\ 2 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt: "Show that the direction vectors are not parallel.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the values of $\\lambda$ and $\\mu$ at which the lines meet, or show that they do not meet.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Write down the coordinates of the point of intersection.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Find the acute angle between $L_1$ and $L_2$, in degrees correct to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "Equate position vectors and solve for the parameters.",
              },
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "If $(1,-1,0)=k(1,2,1)$ then the third component gives $k=0$, contradicting the first.",
                working: "not\\ parallel",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Equate coordinates: $\\lambda=2+\\mu$ (x), $2\\lambda=4-\\mu$ (y), $\\lambda=2$ (z).",
                working:
                  "\\lambda=2+\\mu,\\quad 2\\lambda=4-\\mu,\\quad \\lambda=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "From the $z$-equation $\\lambda=2$; the $x$-equation gives $\\mu=0$.",
                working: "\\mu=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Check the $y$-equation: $2(2)=4$ and $4-0=4$, satisfied.",
                working: "4=4\\ \\checkmark",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $\\lambda=2$ into $L_1$.",
                working: "(2,4,2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Scalar product and magnitudes.",
                working:
                  "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=1-2+0=-1,\\quad |\\boldsymbol{d}_1|=\\sqrt6,\\quad |\\boldsymbol{d}_2|=\\sqrt2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Apply the formula.",
                working:
                  "\\cos\\theta=\\frac{1}{\\sqrt{12}}=0.2887\\Rightarrow\\theta=73.2^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $\\lambda=2$, $\\mu=0$ (c) $(2,4,2)$ (d) $73.2^\\circ$",
            commonErrors: [
              "Sign error in $\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2$ leading to the obtuse angle $106.8^\\circ$.",
            ],
            examinerNote:
              "At $\\mu=0$, $L_2$'s base point $(2,4,2)$ lies on $L_1$ at $\\lambda=2$.",
          },
        },
        {
          id: "aahl-u3-linerel-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "Two objects $P$ and $Q$ move in straight lines. With distances in metres and time $t\\ge0$ in seconds, their position vectors are $\\boldsymbol{r}_P=\\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{r}_Q=\\begin{pmatrix} 4 \\\\ 0 \\\\ 2 \\end{pmatrix}+t\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$. This question investigates their closest approach and whether they collide.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the velocity vector of each object and find each speed.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Show that $\\overrightarrow{PQ}=\\begin{pmatrix} 4-2t \\\\ -t \\\\ 2+t \\end{pmatrix}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Hence show that $d^2=6t^2-12t+20$ where $d$ is the distance between the objects.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the minimum distance between the objects and the time at which it occurs.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "Determine whether the objects ever occupy the same position, justifying your answer.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity and speed",
                statement:
                  "For $\\boldsymbol{r}=\\boldsymbol{a}+t\\boldsymbol{v}$, velocity is $\\boldsymbol{v}$ and speed is $|\\boldsymbol{v}|$.",
              },
              {
                kind: "formula",
                name: "Relative position",
                statement:
                  "$\\overrightarrow{PQ}=\\boldsymbol{r}_Q-\\boldsymbol{r}_P$ and $d^2=\\overrightarrow{PQ}\\cdot\\overrightarrow{PQ}$.",
              },
              {
                kind: "principle",
                name: "Minimum of a quadratic",
                statement:
                  "$\\alpha t^2+\\beta t+\\gamma$ with $\\alpha>0$ is minimized at $t=-\\frac\\beta{2\\alpha}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Read the velocities from the coefficients of $t$.",
                working:
                  "\\boldsymbol{v}_P=\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix},\\quad \\boldsymbol{v}_Q=\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Both speeds are $\\sqrt2$ m/s.",
                working:
                  "\\text{speed}=\\sqrt2\\ \\text{m s}^{-1}\\ \\text{for both}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Subtract $\\boldsymbol{r}_P$ from $\\boldsymbol{r}_Q$.",
                working:
                  "\\overrightarrow{PQ}=\\begin{pmatrix} 4-t-t \\\\ 0-t \\\\ 2+t-0 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working:
                  "\\begin{pmatrix} 4-2t \\\\ -t \\\\ 2+t \\end{pmatrix}\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Sum the squares of the components.",
                working: "d^2=(4-2t)^2+t^2+(2+t)^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Expand: $16-16t+4t^2+t^2+4+4t+t^2$.",
                working: "d^2=6t^2-12t+20\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Complete the square or use the vertex formula.",
                working: "d^2=6(t-1)^2+14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "The minimum occurs when the square term is zero.",
                working: "t=1\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Then $d^2=14$.",
                working: "d_{\\min}=\\sqrt{14}\\approx3.74\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "For a collision, $\\overrightarrow{PQ}=\\boldsymbol{0}$ needs $4-2t=0$ and $-t=0$ simultaneously, giving $t=2$ and $t=0$ — impossible.",
                working: "t=2\\ \\text{and}\\ t=0\\ \\text{contradiction}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Alternatively, the minimum distance $\\sqrt{14}>0$, so the objects never coincide.",
                working: "d_{\\min}>0\\Rightarrow\\text{no collision}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning: "State the conclusion.",
                working: "\\text{They never occupy the same position.}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) speeds $\\sqrt2$ m/s each (b) shown (c) shown (d) minimum distance $\\sqrt{14}\\approx3.74$ m at $t=1$ s (e) they never collide",
            commonErrors: [
              "Subtracting in the wrong order for $\\overrightarrow{PQ}$ (distance unchanged but part (b) fails).",
              "Assuming that because the paths might intersect the objects collide.",
            ],
            examinerNote:
              "Check: at $t=1$, $P=(1,1,0)$ and $Q=(3,0,3)$, so $|PQ|=\\sqrt{4+1+9}=\\sqrt{14}$.",
          },
        },
        {
          id: "aahl-u3-linerel-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Line $L_1$ has equation $\\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}+\\lambda\\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$ and line $L_2$ has equation $\\boldsymbol{r}=\\begin{pmatrix} 5 \\\\ -2 \\\\ 8 \\end{pmatrix}+\\mu\\begin{pmatrix} -4 \\\\ 2 \\\\ -6 \\end{pmatrix}$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lines are coincident." },
              { id: "b", text: "The lines are parallel and distinct." },
              { id: "c", text: "The lines intersect at exactly one point." },
              { id: "d", text: "The lines are skew." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coincident lines",
                statement:
                  "Parallel lines sharing one point are the same line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The directions are parallel since $(-4,2,-6)=-2(2,-1,3)$. Test whether $(5,-2,8)$ lies on $L_1$: $\\lambda=2$ gives $(5,-2,8)$.",
                working: "(1+4,\\,0-2,\\,2+6)=(5,-2,8)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The point lies on $L_1$, so the lines coincide.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(a)** The lines are coincident.",
            commonErrors: [
              "Stopping at 'parallel' without testing a point.",
              "Treating all parallel lines as distinct.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The lines $L_1$ and $L_2$ have equations $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 2 \\\\ -1 \\\\ 0 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 7 \\\\ 0 \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} -4 \\\\ 1 \\\\ -2 \\end{pmatrix}$. Show that the lines intersect and find the coordinates of the point of intersection.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 3 },
              { label: "$y$", answer: 1 },
              { label: "$z$", answer: -1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "Lines intersect if one pair $(\\lambda,\\mu)$ satisfies all three coordinate equations.",
              },
            ],
            steps: [
              {
                reasoning: "Equate the coordinates.",
                working:
                  "2+\\lambda=7-4\\mu,\\quad -1+2\\lambda=\\mu,\\quad -\\lambda=1-2\\mu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute $\\mu=2\\lambda-1$ into the third equation: $-\\lambda=1-4\\lambda+2$.",
                working: "\\lambda=1,\\quad \\mu=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Check the first equation: $2+1=3$ and $7-4=3$. All three are satisfied, so the lines intersect.",
                working: "3=3",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Substitute $\\lambda=1$ into $L_1$.",
                working: "(3,1,-1)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The lines intersect at $(3,1,-1)$.",
            commonErrors: [
              "Not verifying the third equation before claiming intersection.",
              "Using the same parameter for both lines.",
            ],
          },
        },
        {
          id: "aahl-u3-linerel-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The lines $L_1:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}$ and $L_2:\\ \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 5 \\\\ k \\end{pmatrix}+\\mu\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ intersect. Find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intersection of lines",
                statement:
                  "At an intersection the position vectors are equal for some $\\lambda$ and $\\mu$.",
              },
            ],
            steps: [
              {
                reasoning: "Equate the three coordinates.",
                working:
                  "1+\\lambda=1+2\\mu,\\quad 2+\\lambda=5-\\mu,\\quad 3+2\\lambda=k+\\mu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From the first, $\\lambda=2\\mu$; substitute in the second: $2+2\\mu=5-\\mu$.",
                working: "\\mu=1,\\quad \\lambda=2",
                marks: 2,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the third equation.",
                working: "3+4=k+1\\Rightarrow k=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=6$",
            commonErrors: [
              "Using the third equation before finding $\\lambda$ and $\\mu$.",
              "Arithmetic error: $2+2\\mu=5-\\mu$ gives $3\\mu=3$.",
            ],
            examinerNote: "For any other value of $k$ the lines are skew.",
          },
        },
        {
          id: "aahl-u3-linerel-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "Two drones $P$ and $Q$ fly in straight lines. With distances in metres and time $t\\ge0$ in seconds, their position vectors are $\\boldsymbol{r}_P=\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}+t\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{r}_Q=\\begin{pmatrix} 7 \\\\ 2 \\\\ 0 \\end{pmatrix}+t\\begin{pmatrix} 0 \\\\ 0 \\\\ 2 \\end{pmatrix}$. This question investigates how close the drones come to each other.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the velocity vector of $P$ and find the speed of $Q$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Show that $\\overrightarrow{PQ}=\\begin{pmatrix} 6-2t \\\\ -t \\\\ 2t-3 \\end{pmatrix}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Hence show that the distance $d$ between the drones satisfies $d^2=9t^2-36t+45$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the minimum distance between the drones and the time at which it occurs.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "In general, $\\overrightarrow{PQ}=\\boldsymbol{D}_0+t\\boldsymbol{V}$ for constant vectors $\\boldsymbol{D}_0$ and $\\boldsymbol{V}\\ne\\boldsymbol{0}$. Prove that the minimum distance is $\\sqrt{|\\boldsymbol{D}_0|^2-\\frac{(\\boldsymbol{D}_0\\cdot\\boldsymbol{V})^2}{|\\boldsymbol{V}|^2}}$, occurring at $t=-\\frac{\\boldsymbol{D}_0\\cdot\\boldsymbol{V}}{|\\boldsymbol{V}|^2}$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity and speed",
                statement:
                  "For $\\boldsymbol{r}=\\boldsymbol{a}+t\\boldsymbol{v}$, velocity is $\\boldsymbol{v}$ and speed is $|\\boldsymbol{v}|$.",
              },
              {
                kind: "formula",
                name: "Relative position",
                statement:
                  "$\\overrightarrow{PQ}=\\boldsymbol{r}_Q-\\boldsymbol{r}_P$ and $d^2=\\overrightarrow{PQ}\\cdot\\overrightarrow{PQ}$.",
              },
              {
                kind: "principle",
                name: "Minimum of a quadratic",
                statement:
                  "$\\alpha t^2+\\beta t+\\gamma$ with $\\alpha>0$ is minimized at $t=-\\frac\\beta{2\\alpha}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Read the velocity from the coefficient of $t$.",
                working: "\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Speed of $Q$ is the magnitude of its velocity.",
                working: "\\sqrt{0+0+4}=2\\ \\text{m s}^{-1}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Subtract $\\boldsymbol{r}_P$ from $\\boldsymbol{r}_Q$.",
                working:
                  "\\overrightarrow{PQ}=\\begin{pmatrix} 7-1-2t \\\\ 2-2-t \\\\ 0-3+2t \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working:
                  "\\begin{pmatrix} 6-2t \\\\ -t \\\\ 2t-3 \\end{pmatrix}\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Sum the squares of the components.",
                working: "d^2=(6-2t)^2+t^2+(2t-3)^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Expand: $36-24t+4t^2+t^2+4t^2-12t+9$.",
                working: "d^2=9t^2-36t+45\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Complete the square (or use $t=-\\frac{-36}{18}$).",
                working: "d^2=9(t-2)^2+9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "The minimum occurs when the square is zero.",
                working: "t=2\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Then $d^2=9$.",
                working: "d_{\\min}=3\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Expand the squared distance.",
                working:
                  "d^2=|\\boldsymbol{D}_0|^2+2t\\,\\boldsymbol{D}_0\\cdot\\boldsymbol{V}+t^2|\\boldsymbol{V}|^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "This quadratic (positive leading coefficient) is minimized at the vertex.",
                working:
                  "t=-\\frac{\\boldsymbol{D}_0\\cdot\\boldsymbol{V}}{|\\boldsymbol{V}|^2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Substitute back: the middle and last terms combine to $-\\frac{(\\boldsymbol{D}_0\\cdot\\boldsymbol{V})^2}{|\\boldsymbol{V}|^2}$.",
                working:
                  "d_{\\min}^2=|\\boldsymbol{D}_0|^2-\\frac{(\\boldsymbol{D}_0\\cdot\\boldsymbol{V})^2}{|\\boldsymbol{V}|^2}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}$; speed $2$ (b) shown (c) shown (d) minimum distance $3$ m at $t=2$ s (e) proved",
            commonErrors: [
              "Subtracting in the wrong order, giving $\\overrightarrow{QP}$ (distance unchanged but (b) fails).",
              "Minimizing $d$ without squaring and making an algebra slip.",
            ],
            examinerNote:
              "Check against (e): $\\boldsymbol{D}_0=(6,0,-3)$, $\\boldsymbol{V}=(-2,-1,2)$, $\\boldsymbol{D}_0\\cdot\\boldsymbol{V}=-18$, $|\\boldsymbol{V}|^2=9$, $t=2$ and $d_{\\min}^2=45-\\frac{324}{9}=9$. Also, at $t=2$ the drones are at $(5,4,3)$ and $(7,2,4)$, so they do not collide.",
          },
        },
        {
          id: "aahl-u3-linerel-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Lines $l_1$ and $l_2$ intersect at the point $X$ shown in the diagram (schematic). $l_1: \\boldsymbol{r}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}+\\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $l_2: \\boldsymbol{r}=\\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}+\\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [0, -1],
                  [3, 2],
                ],
              },
              {
                t: "line",
                through: [
                  [1, 2],
                  [3, 0],
                ],
              },
              { t: "label", at: [3.1, 2.1], text: "$l_1$", offset: [0, 0] },
              { t: "label", at: [3.1, -0.1], text: "$l_2$", offset: [0, 0] },
              { t: "point", at: [2, 1], label: "$X$", labelOffset: [0.4, 0.3] },
            ],
            caption:
              "Schematic of two intersecting lines in 3D; $X$ is their common point.",
          },
          parts: [
            {
              label: "a",
              prompt: "Show that $X=(2,1,1)$ lies on both lines.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the angle between $l_1$ and $l_2$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between lines",
                statement:
                  "$\\cos\\theta=\\frac{|\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2|}{|\\boldsymbol{d}_1||\\boldsymbol{d}_2|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "On $l_1$, $\\lambda=1$ gives $(1+1,0+1,1+0)=(2,1,1)$.",
                working: "\\lambda=1\\Rightarrow(2,1,1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "On $l_2$, $\\mu=0$ gives $(2,1,1)$ directly.",
                working: "\\mu=0\\Rightarrow(2,1,1)\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Compute the scalar product of the direction vectors.",
                working: "\\boldsymbol{d}_1\\cdot\\boldsymbol{d}_2=1-1+0=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Zero scalar product means perpendicular.",
                working: "\\theta=90^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $90^\\circ$",
            commonErrors: [
              "Claiming the lines are skew because the parameters differ — they share the point $X$.",
              "Reporting $0^\\circ$ instead of $90^\\circ$ when the scalar product is zero.",
            ],
          },
        },
      ],
    },
  ],
};
