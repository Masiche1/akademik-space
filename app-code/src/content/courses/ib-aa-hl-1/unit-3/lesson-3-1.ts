import type { Lesson } from "../../../types.ts";
import { vectorFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson31: Lesson = {
  id: "aahl-u3-lesson-3-1",
  code: "3-1",
  title: "Vector Basics",
  goal: "I CAN work with magnitude, unit and position vectors in three dimensions and use the scalar product to find angles and test perpendicularity.",
  standards: ["AHL 3.12", "AHL 3.13"],
  vocabulary: [
    {
      term: "Magnitude",
      definition:
        "The length of a vector: for $\\boldsymbol{v}=\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$, $|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
    },
    {
      term: "Unit vector",
      definition:
        "A vector of magnitude 1. The unit vector in the direction of $\\boldsymbol{v}$ is $\\frac{\\boldsymbol{v}}{|\\boldsymbol{v}|}$.",
    },
    {
      term: "Position vector",
      definition:
        "The vector $\\overrightarrow{OA}$ from the origin to the point $A$. Then $\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$.",
    },
    {
      term: "Scalar product",
      definition:
        "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$, where $\\theta$ is the angle between the vectors.",
    },
    {
      term: "Perpendicular vectors",
      definition:
        "Non-zero vectors $\\boldsymbol{a},\\boldsymbol{b}$ are perpendicular if and only if $\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$.",
    },
    {
      term: "Parallel vectors",
      definition:
        "Non-zero vectors $\\boldsymbol{a},\\boldsymbol{b}$ are parallel if $\\boldsymbol{a}=k\\boldsymbol{b}$ for some scalar $k\\ne0$.",
    },
  ],
  concepts: [
    {
      id: "aahl-u3-magnitude-position",
      title: "Magnitude, unit vectors and position vectors",
      skill:
        "Find magnitudes, unit vectors, displacement vectors and points that divide a line segment in a given ratio.",
      lesson: {
        sections: [
          {
            heading: "Magnitude and direction",
            body: "The magnitude of a three-dimensional vector extends Pythagoras' theorem: $|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$. Dividing a vector by its magnitude gives a unit vector in the same direction. A vector of magnitude $m$ in the direction of $\\boldsymbol{v}$ is $m\\frac{\\boldsymbol{v}}{|\\boldsymbol{v}|}$.",
          },
          {
            heading: "Position vectors and sectioning",
            body: "The displacement from $A$ to $B$ is $\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$ (end minus start). A point $P$ on $AB$ with $AP:PB=m:n$ has position vector $\\boldsymbol{p}=\\boldsymbol{a}+\\frac{m}{m+n}\\overrightarrow{AB}$. The midpoint of $AB$ has position vector $\\frac12(\\boldsymbol{a}+\\boldsymbol{b})$. A quadrilateral $ABCD$ is a parallelogram exactly when $\\overrightarrow{AB}=\\overrightarrow{DC}$.",
            figure: vectorFigure({
              points: { A: [0, 0], B: [4, 2], M: [2, 1] },
              arrows: [
                { from: [0, 0], to: [4, 2], label: "$\\overrightarrow{AB}$" },
                { from: [0, 0], to: [2, 1], label: "$\\overrightarrow{AM}$" },
              ],
              caption:
                "$M$ is the midpoint of $AB$: $\\overrightarrow{AM}=\\frac12\\overrightarrow{AB}$, so $\\boldsymbol{m}=\\frac12(\\boldsymbol{a}+\\boldsymbol{b})$.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Magnitude",
            statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$",
          },
          {
            name: "Displacement",
            statement: "$\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$",
          },
          {
            name: "Section formula",
            statement:
              "$AP:PB=m:n\\Rightarrow\\boldsymbol{p}=\\boldsymbol{a}+\\frac{m}{m+n}(\\boldsymbol{b}-\\boldsymbol{a})$",
          },
        ],
        workedExample: {
          problem:
            "Find the unit vector in the direction of $\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.",
          solution:
            "The magnitude is $\\sqrt{4+1+4}=3$. The unit vector is $\\frac13\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}=\\begin{pmatrix} \\frac23 \\\\ -\\frac13 \\\\ \\frac23 \\end{pmatrix}$.",
        },
      },
      questions: [
        {
          id: "aahl-u3-magnitude-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the magnitude of the vector $\\boldsymbol{v}=\\begin{pmatrix} -4 \\\\ 2 \\\\ 4 \\end{pmatrix}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$\\sqrt{44}$" },
              { id: "d", text: "$\\sqrt{20}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Square each component and add.",
                working: "|\\boldsymbol{v}|=\\sqrt{16+4+16}=\\sqrt{36}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "6", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(a)** $6$",
            commonErrors: [
              "Writing $16-4+16$ instead of $16+4+16$.",
              "Adding without squaring ($-4+2+4=2$).",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the magnitude of the vector $\\boldsymbol{v}=\\begin{pmatrix} -2 \\\\ 6 \\\\ 3 \\end{pmatrix}$.",
          response: {
            type: "numeric",
            parts: [{ label: "$|\\boldsymbol{v}|$", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Square each component and add.",
                working: "|\\boldsymbol{v}|=\\sqrt{4+36+9}=\\sqrt{49}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "7", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$7$",
            commonErrors: [
              "An arithmetic slip giving $\\sqrt{47}$.",
              "Forgetting the square root and answering $49$.",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the unit vector in the direction of $\\boldsymbol{v}=\\begin{pmatrix} -6 \\\\ 2 \\\\ 3 \\end{pmatrix}$.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\begin{pmatrix} \\frac67 \\\\ -\\frac27 \\\\ -\\frac37 \\end{pmatrix}$",
              },
              {
                id: "b",
                text: "$\\begin{pmatrix} -\\frac67 \\\\ \\frac27 \\\\ \\frac37 \\end{pmatrix}$",
              },
              {
                id: "c",
                text: "$\\begin{pmatrix} -\\frac67 \\\\ \\frac27 \\\\ -\\frac37 \\end{pmatrix}$",
              },
              {
                id: "d",
                text: "$\\begin{pmatrix} -6 \\\\ 2 \\\\ 3 \\end{pmatrix}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Unit vector",
                statement:
                  "The unit vector in the direction of $\\boldsymbol{v}$ is $\\frac{\\boldsymbol{v}}{|\\boldsymbol{v}|}$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the magnitude.",
                working: "|\\boldsymbol{v}|=\\sqrt{36+4+9}=\\sqrt{49}=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide each component by $7$, keeping signs.",
                working:
                  "\\tfrac17\\begin{pmatrix} -6 \\\\ 2 \\\\ 3 \\end{pmatrix}=\\begin{pmatrix} -\\frac67 \\\\ \\frac27 \\\\ \\frac37 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** $\\frac17\\begin{pmatrix} -6 \\\\ 2 \\\\ 3 \\end{pmatrix}$",
            commonErrors: [
              "Flipping the signs of all components (option c).",
              "Flipping only the last component (option d).",
              "Not dividing at all (option b).",
            ],
            examinerNote:
              "Check: $\\left(\\frac67\\right)^2+\\left(\\frac27\\right)^2+\\left(\\frac37\\right)^2=\\frac{36+4+9}{49}=1$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The points $A$ and $B$ have coordinates $(1,-2,3)$ and $(5,4,-1)$. Find the coordinates of the midpoint $M$ of $AB$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 3 },
              { label: "$y$", answer: 1 },
              { label: "$z$", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "The midpoint of $PQ$ has position vector $\\frac12(\\boldsymbol{p}+\\boldsymbol{q})$, equivalently average corresponding coordinates.",
              },
            ],
            steps: [
              {
                reasoning: "Average the $x$-coordinates.",
                working: "\\tfrac{1+5}{2}=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average the $y$-coordinates.",
                working: "\\tfrac{-2+4}{2}=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average the $z$-coordinates.",
                working: "\\tfrac{3-1}{2}=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$M=(3,1,1)$",
            commonErrors: [
              "Averaging only two of the three coordinates.",
              "Subtracting instead of adding in one coordinate.",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The points $P$ and $Q$ have coordinates $(2,1,-2)$ and $(-1,4,2)$. Find the vector $\\overrightarrow{PQ}$.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\begin{pmatrix} -3 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
              },
              {
                id: "b",
                text: "$\\begin{pmatrix} 3 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
              },
              {
                id: "c",
                text: "$\\begin{pmatrix} 3 \\\\ -3 \\\\ -4 \\end{pmatrix}$",
              },
              {
                id: "d",
                text: "$\\begin{pmatrix} -3 \\\\ 3 \\\\ 0 \\end{pmatrix}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Displacement",
                statement:
                  "$\\overrightarrow{PQ}=\\boldsymbol{q}-\\boldsymbol{p}$ (end minus start).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract the position vector of $P$ from that of $Q$.",
                working:
                  "\\begin{pmatrix} -1-2 \\\\ 4-1 \\\\ 2-(-2) \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\begin{pmatrix} -3 \\\\ 3 \\\\ 4 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** $\\overrightarrow{PQ}=\\begin{pmatrix} -3 \\\\ 3 \\\\ 4 \\end{pmatrix}$",
            commonErrors: [
              "Computing $\\overrightarrow{QP}$ instead (option b).",
              "Treating $2-(-2)$ as $0$ in the $z$-component (option c).",
              "Adding coordinates (option d).",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The points $A$ and $B$ have coordinates $(1,2,-1)$ and $(7,-2,5)$. The point $P$ lies on $AB$ such that $AP:PB=1:2$. Find the coordinates of $P$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 3 },
              { label: "$y$", answer: 0.667, tolerance: 0.001 },
              { label: "$z$", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Section of a line",
                statement:
                  "If $AP:PB=m:n$ then $\\overrightarrow{AP}=\\frac{m}{m+n}\\overrightarrow{AB}$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\overrightarrow{AB}$.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 6 \\\\ -4 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$AP$ is one third of $AB$.",
                working:
                  "\\overrightarrow{AP}=\\tfrac13\\begin{pmatrix} 6 \\\\ -4 \\\\ 6 \\end{pmatrix}=\\begin{pmatrix} 2 \\\\ -\\frac43 \\\\ 2 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add to the position vector of $A$.",
                working:
                  "\\boldsymbol{p}=\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}+\\begin{pmatrix} 2 \\\\ -\\frac43 \\\\ 2 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coordinates.",
                working: "P=\\left(3,\\tfrac23,1\\right)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P=\\left(3,\\frac23,1\\right)$",
            commonErrors: [
              "Using $\\frac12$ or $\\frac23$ of $\\overrightarrow{AB}$ instead of $\\frac13$.",
              "Subtracting $\\overrightarrow{AP}$ from $\\boldsymbol{a}$ instead of adding.",
            ],
            examinerNote:
              "Check: $\\overrightarrow{PB}=\\begin{pmatrix} 4 \\\\ -\\frac{10}{3} \\\\ 4 \\end{pmatrix}$ is twice $\\overrightarrow{AP}$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 9,
          stem: "The points $A$ and $B$ have coordinates $A(1,-1,2)$ and $B(4,3,14)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\overrightarrow{AB}$ and show that $|\\overrightarrow{AB}|=13$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the unit vector in the direction of $\\overrightarrow{AB}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the coordinates of the midpoint $M$ of $AB$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The point $P$ lies on $AB$ such that $AP:PB=2:1$. Find the coordinates of $P$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
              {
                kind: "formula",
                name: "Unit vector",
                statement: "$\\frac{\\boldsymbol{v}}{|\\boldsymbol{v}|}$.",
              },
              {
                kind: "principle",
                name: "Section of a line",
                statement:
                  "If $AP:PB=m:n$ then $\\overrightarrow{AP}=\\frac{m}{m+n}\\overrightarrow{AB}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract position vectors.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Find the magnitude.",
                working: "\\sqrt{9+16+144}=\\sqrt{169}=13\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Divide by the magnitude $13$.",
                working:
                  "\\tfrac{1}{13}\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the components.",
                working:
                  "\\begin{pmatrix} \\frac{3}{13} \\\\ \\frac{4}{13} \\\\ \\frac{12}{13} \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Average the coordinates.",
                working:
                  "M=\\left(\\tfrac{1+4}{2},\\tfrac{-1+3}{2},\\tfrac{2+14}{2}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $M$.",
                working: "M=\\left(\\tfrac52,1,8\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$AP$ is two thirds of $AB$.",
                working:
                  "\\overrightarrow{AP}=\\tfrac23\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}=\\begin{pmatrix} 2 \\\\ \\frac83 \\\\ 8 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Add to the position vector of $A$.",
                working:
                  "\\boldsymbol{p}=\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}+\\begin{pmatrix} 2 \\\\ \\frac83 \\\\ 8 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State $P$.",
                working: "P=\\left(3,\\tfrac53,10\\right)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}$, magnitude $13$ (b) $\\frac1{13}\\begin{pmatrix} 3 \\\\ 4 \\\\ 12 \\end{pmatrix}$ (c) $M=\\left(\\frac52,1,8\\right)$ (d) $P=\\left(3,\\frac53,10\\right)$",
            commonErrors: [
              "Using $\\frac13$ instead of $\\frac23$ of $\\overrightarrow{AB}$ in (d).",
              "Averaging position vectors component-wise incorrectly in (c).",
            ],
            examinerNote:
              "Check (d): $\\overrightarrow{PB}=\\begin{pmatrix} 1 \\\\ \\frac43 \\\\ 4 \\end{pmatrix}$ is half of $\\overrightarrow{AP}$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the magnitude of the vector $\\boldsymbol{v}=\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sqrt{7}$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Square each component and add.",
                working: "|\\boldsymbol{v}|=\\sqrt{1+4+4}=\\sqrt{9}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "3", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(c)** $3$",
            commonErrors: [
              "Writing $\\sqrt{1-4+4}=1$ by mishandling the sign.",
              "Forgetting the square root ($9$).",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the vector of magnitude $10$ that has the same direction as $\\boldsymbol{v}=\\begin{pmatrix} -3 \\\\ 0 \\\\ 4 \\end{pmatrix}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: -6 },
              { label: "$y$", answer: 0 },
              { label: "$z$", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Vector of given magnitude",
                statement:
                  "A vector of magnitude $m$ in the direction of $\\boldsymbol{v}$ is $m\\frac{\\boldsymbol{v}}{|\\boldsymbol{v}|}$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the magnitude of $\\boldsymbol{v}$.",
                working: "|\\boldsymbol{v}|=\\sqrt{9+0+16}=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Scale $\\boldsymbol{v}$ by $\\frac{10}{5}=2$.",
                working: "2\\begin{pmatrix} -3 \\\\ 0 \\\\ 4 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the components.",
                working: "\\begin{pmatrix} -6 \\\\ 0 \\\\ 8 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\begin{pmatrix} -6 \\\\ 0 \\\\ 8 \\end{pmatrix}$",
            commonErrors: [
              "Scaling by $\\frac{5}{10}$ instead of $2$.",
              "Answering the unit vector $\\begin{pmatrix} -\\frac35 \\\\ 0 \\\\ \\frac45 \\end{pmatrix}$ instead of magnitude $10$.",
            ],
            examinerNote:
              "Check: $\\sqrt{36+0+64}=\\sqrt{100}=10$ and the direction is unchanged.",
          },
        },
        {
          id: "aahl-u3-magnitude-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Let $k>0$. Given that the vector $\\boldsymbol{v}=\\begin{pmatrix} k \\\\ 3 \\\\ 4 \\end{pmatrix}$ has magnitude $13$, find the value of $k$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$" },
              { id: "b", text: "$13$" },
              { id: "c", text: "$-12$" },
              { id: "d", text: "$11$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}=13$.",
              },
            ],
            steps: [
              {
                reasoning: "Set up the magnitude equation and square.",
                working: "k^2+9+16=169\\Rightarrow k^2=144",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reject $k=-12$ since $k>0$.",
                working: "k=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $k=12$",
            commonErrors: [
              "Keeping $k=-12$ despite $k>0$ (option b).",
              "Computing $169-9-16$ incorrectly.",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 9,
          stem: "The points $A$, $B$ and $C$ have coordinates $A(2,1,0)$, $B(4,4,6)$ and $C(0,-1,4)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\overrightarrow{AB}$ and show that $|\\overrightarrow{AB}|=7$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the unit vector in the direction of $\\overrightarrow{AB}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The point $P$ lies on $AB$ such that $AP:PB=3:1$. Find the coordinates of $P$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "The quadrilateral $ABCD$ is a parallelogram. Find the coordinates of $D$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
              {
                kind: "principle",
                name: "Section of a line",
                statement:
                  "If $AP:PB=m:n$ then $\\overrightarrow{AP}=\\frac{m}{m+n}\\overrightarrow{AB}$.",
              },
              {
                kind: "property",
                name: "Parallelogram",
                statement:
                  "$ABCD$ is a parallelogram if and only if $\\overrightarrow{AB}=\\overrightarrow{DC}$ (equivalently $\\boldsymbol{d}=\\boldsymbol{a}+\\boldsymbol{c}-\\boldsymbol{b}$).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract position vectors.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Find the magnitude.",
                working: "\\sqrt{4+9+36}=\\sqrt{49}=7\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Divide by the magnitude $7$.",
                working:
                  "\\tfrac17\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the components.",
                working:
                  "\\begin{pmatrix} \\frac27 \\\\ \\frac37 \\\\ \\frac67 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$AP$ is three quarters of $AB$.",
                working:
                  "\\overrightarrow{AP}=\\tfrac34\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}=\\begin{pmatrix} \\frac32 \\\\ \\frac94 \\\\ \\frac92 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add to the position vector of $A$.",
                working:
                  "\\boldsymbol{p}=\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}+\\begin{pmatrix} \\frac32 \\\\ \\frac94 \\\\ \\frac92 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $P$.",
                working: "P=\\left(\\tfrac72,\\tfrac{13}{4},\\tfrac92\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "In parallelogram $ABCD$, $\\boldsymbol{d}=\\boldsymbol{a}+\\boldsymbol{c}-\\boldsymbol{b}$.",
                working:
                  "\\boldsymbol{d}=\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}+\\begin{pmatrix} 0 \\\\ -1 \\\\ 4 \\end{pmatrix}-\\begin{pmatrix} 4 \\\\ 4 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State $D$.",
                working: "D=(-2,-4,-2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$, magnitude $7$ (b) $\\frac17\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$ (c) $P=\\left(\\frac72,\\frac{13}{4},\\frac92\\right)$ (d) $D=(-2,-4,-2)$",
            commonErrors: [
              "Using $\\frac14$ of $\\overrightarrow{AB}$ instead of $\\frac34$ in (c).",
              "Computing $\\boldsymbol{d}=\\boldsymbol{b}+\\boldsymbol{c}-\\boldsymbol{a}$ (a different vertex order).",
            ],
            examinerNote:
              "Check (d): $\\overrightarrow{DC}=\\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}=\\overrightarrow{AB}$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "The points $A$ and $B$ have fixed position vectors $\\boldsymbol{a}$ and $\\boldsymbol{b}$. A point $P$ divides $AB$ so that $AP:PB=m:n$ where $m,n>0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Prove that the position vector of $P$ is $\\boldsymbol{p}=\\frac{n\\boldsymbol{a}+m\\boldsymbol{b}}{m+n}$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "For $A(1,2,0)$ and $B(5,10,8)$, find the coordinates of $P$ when $AP:PB=1:3$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "For the same points, find the coordinates of the point $Q$ on $AB$ such that $AQ:QB=3:1$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Show that the midpoint of $PQ$ is the midpoint of $AB$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Section of a line",
                statement:
                  "$\\overrightarrow{AP}=\\frac{m}{m+n}\\overrightarrow{AB}$ when $AP:PB=m:n$.",
              },
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "The midpoint of $PQ$ has position vector $\\frac12(\\boldsymbol{p}+\\boldsymbol{q})$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$\\overrightarrow{AP}=\\frac{m}{m+n}(\\boldsymbol{b}-\\boldsymbol{a})$.",
                working:
                  "\\overrightarrow{AP}=\\tfrac{m}{m+n}\\overrightarrow{AB}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Add $\\boldsymbol{a}$ to both sides as a position vector.",
                working:
                  "\\boldsymbol{p}=\\boldsymbol{a}+\\tfrac{m}{m+n}(\\boldsymbol{b}-\\boldsymbol{a})",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify to a single fraction.",
                working:
                  "\\boldsymbol{p}=\\frac{n\\boldsymbol{a}+m\\boldsymbol{b}}{m+n}\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the formula with $m=1$, $n=3$.",
                working:
                  "\\boldsymbol{p}=\\tfrac{3\\boldsymbol{a}+\\boldsymbol{b}}{4}=\\tfrac14\\begin{pmatrix} 3+5 \\\\ 6+10 \\\\ 0+8 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State $P$.",
                working: "P=(2,4,2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Apply the formula with $m=3$, $n=1$.",
                working:
                  "\\boldsymbol{q}=\\tfrac{\\boldsymbol{a}+3\\boldsymbol{b}}{4}=\\tfrac14\\begin{pmatrix} 1+15 \\\\ 2+30 \\\\ 0+24 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $Q$.",
                working: "Q=(4,8,6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Midpoint of $PQ$.",
                working:
                  "\\tfrac12(\\boldsymbol{p}+\\boldsymbol{q})=\\tfrac12\\begin{pmatrix} 6 \\\\ 12 \\\\ 8 \\end{pmatrix}=\\begin{pmatrix} 3 \\\\ 6 \\\\ 4 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Midpoint of $AB$.",
                working:
                  "\\tfrac12(\\boldsymbol{a}+\\boldsymbol{b})=\\tfrac12\\begin{pmatrix} 6 \\\\ 12 \\\\ 8 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "The midpoints coincide.",
                working:
                  "\\tfrac12(\\boldsymbol{a}+\\boldsymbol{b})=\\tfrac12(\\boldsymbol{p}+\\boldsymbol{q})\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) proved (b) $P=(2,4,2)$ (c) $Q=(4,8,6)$ (d) common midpoint $(3,6,4)$",
            commonErrors: [
              "Swapping $m$ and $n$ in the formula.",
              "Finding the midpoint of $AB$ as $\\boldsymbol{a}+\\boldsymbol{b}$ without the factor $\\frac12$.",
            ],
            examinerNote:
              "General fact: points dividing $AB$ in reciprocal ratios are symmetric about the midpoint of $AB$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the magnitude of the vector $\\boldsymbol{v}=\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$11$" },
              { id: "b", text: "$\\sqrt{29}$" },
              { id: "c", text: "$\\sqrt{5}$" },
              { id: "d", text: "$7$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Square each component and add.",
                working: "|\\boldsymbol{v}|=\\sqrt{4+9+36}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\sqrt{49}=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $7$",
            commonErrors: [
              "Adding components without squaring ($2-3+6=5$).",
              "Squaring $-3$ as $-9$.",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The points $A$ and $B$ have coordinates $(1,2,-1)$ and $(4,-2,11)$. Find the distance $AB$.",
          response: { type: "numeric", parts: [{ label: "$AB$", answer: 13 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Displacement and magnitude",
                statement:
                  "$\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}$ and $AB=|\\overrightarrow{AB}|$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the position vectors (end minus start).",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 3 \\\\ -4 \\\\ 12 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find the magnitude.",
                working: "AB=\\sqrt{9+16+144}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\sqrt{169}=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$13$",
            commonErrors: [
              "Subtracting in the wrong order and mis-signing, e.g. $-3, 4, -12$ (still gives 13 but with wrong vector).",
              "Adding coordinates instead of subtracting.",
            ],
          },
        },
        {
          id: "aahl-u3-magnitude-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The points $A$ and $B$ have coordinates $(1,-2,4)$ and $(7,4,-5)$. The point $P$ lies on $AB$ such that $AP:PB=2:1$. Find the coordinates of $P$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 5 },
              { label: "$y$", answer: 2 },
              { label: "$z$", answer: -2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Section of a line",
                statement:
                  "If $AP:PB=m:n$ then $\\overrightarrow{AP}=\\frac{m}{m+n}\\overrightarrow{AB}$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\overrightarrow{AB}$.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 6 \\\\ 6 \\\\ -9 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$AP$ is two thirds of $AB$.",
                working:
                  "\\overrightarrow{AP}=\\tfrac23\\begin{pmatrix} 6 \\\\ 6 \\\\ -9 \\end{pmatrix}=\\begin{pmatrix} 4 \\\\ 4 \\\\ -6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add to the position vector of $A$.",
                working:
                  "\\boldsymbol{p}=\\begin{pmatrix} 1 \\\\ -2 \\\\ 4 \\end{pmatrix}+\\begin{pmatrix} 4 \\\\ 4 \\\\ -6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coordinates.",
                working: "P=(5,2,-2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P=(5,2,-2)$",
            commonErrors: [
              "Using $\\frac12$ or $\\frac13$ of $\\overrightarrow{AB}$ instead of $\\frac23$.",
              "Forgetting to add $\\boldsymbol{a}$ after finding $\\overrightarrow{AP}$.",
            ],
            examinerNote:
              "Check: $\\overrightarrow{PB}=\\begin{pmatrix} 2 \\\\ 2 \\\\ -3 \\end{pmatrix}$, half of $\\overrightarrow{AP}$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "The points $A$, $B$ and $C$ have coordinates $A(1,2,0)$, $B(3,-1,6)$ and $C(4,1,2)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\overrightarrow{AB}$ and show that $|\\overrightarrow{AB}|=7$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the unit vector in the direction of $\\overrightarrow{AB}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The quadrilateral $ABCD$ is a parallelogram. Find the coordinates of $D$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Hence show that the diagonals $AC$ and $BD$ bisect each other.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$|\\boldsymbol{v}|=\\sqrt{x^2+y^2+z^2}$.",
              },
              {
                kind: "property",
                name: "Parallelogram",
                statement:
                  "$ABCD$ is a parallelogram if and only if $\\overrightarrow{AB}=\\overrightarrow{DC}$ (equivalently $\\overrightarrow{AD}=\\overrightarrow{BC}$).",
              },
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "The midpoint of $PQ$ has position vector $\\frac12(\\boldsymbol{p}+\\boldsymbol{q})$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract position vectors.",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Find the magnitude.",
                working: "\\sqrt{4+9+36}=\\sqrt{49}=7\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Divide by the magnitude.",
                working:
                  "\\tfrac17\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the components.",
                working:
                  "\\begin{pmatrix} \\frac27 \\\\ -\\frac37 \\\\ \\frac67 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "In a parallelogram $\\overrightarrow{AD}=\\overrightarrow{BC}$. Find $\\overrightarrow{BC}$.",
                working:
                  "\\overrightarrow{BC}=\\begin{pmatrix} 1 \\\\ 2 \\\\ -4 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add $\\overrightarrow{BC}$ to $\\boldsymbol{a}$.",
                working:
                  "\\boldsymbol{d}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}+\\begin{pmatrix} 1 \\\\ 2 \\\\ -4 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $D$.",
                working: "D=(2,4,-4)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Midpoints of $AC$ and $BD$.",
                working:
                  "M_{AC}=\\left(\\tfrac52,\\tfrac32,1\\right),\\quad M_{BD}=\\left(\\tfrac{3+2}{2},\\tfrac{-1+4}{2},\\tfrac{6-4}{2}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The midpoints coincide, so the diagonals bisect each other.",
                working: "M_{BD}=\\left(\\tfrac52,\\tfrac32,1\\right)",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}$, magnitude $7$ (b) $\\frac17\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}$ (c) $D=(2,4,-4)$ (d) common midpoint $\\left(\\frac52,\\frac32,1\\right)$",
            commonErrors: [
              "Using $\\overrightarrow{AB}=\\overrightarrow{BC}$ to find $D$.",
              "Placing $D$ using $\\overrightarrow{AD}=\\overrightarrow{CB}$ (wrong direction).",
            ],
            examinerNote:
              "Check: $\\overrightarrow{DC}=\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}=\\overrightarrow{AB}$.",
          },
        },
        {
          id: "aahl-u3-magnitude-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 5,
          stem: "Points $A$, $B$ and $P$ are shown in the diagram. $A$ has position vector $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}$, $B$ has position vector $\\boldsymbol{b}=\\begin{pmatrix} 7 \\\\ 8 \\\\ 0 \\end{pmatrix}$, and $P$ lies on $AB$ with $AP:PB=1:2$.",
          figure: vectorFigure({
            points: { A: [0, 0], B: [6, 3], P: [2, 1] },
            arrows: [
              { from: [0, 0], to: [6, 3], label: "$\\overrightarrow{AB}$" },
              { from: [0, 0], to: [2, 1], label: "$\\overrightarrow{AP}$" },
            ],
            caption:
              "$P$ divides $AB$ in the ratio $AP:PB=1:2$ (diagram not to scale).",
          }),
          parts: [
            {
              label: "a",
              prompt: "Find the position vector $\\boldsymbol{p}$ of $P$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the position vector of the midpoint of $PB$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Section formula",
                statement:
                  "$\\boldsymbol{p}=\\boldsymbol{a}+\\frac{m}{m+n}\\overrightarrow{AB}$ when $AP:PB=m:n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the section formula with $m=1$, $n=2$: $\\boldsymbol{p}=\\boldsymbol{a}+\\frac13\\overrightarrow{AB}$.",
                working:
                  "\\boldsymbol{p}=\\boldsymbol{a}+\\frac13(\\boldsymbol{b}-\\boldsymbol{a})",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Compute $\\overrightarrow{AB}=\\boldsymbol{b}-\\boldsymbol{a}=(6,6,0)^T$ and add one third.",
                working:
                  "\\frac13\\overrightarrow{AB}=\\begin{pmatrix} 2 \\\\ 2 \\\\ 0 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add to $\\boldsymbol{a}$.",
                working:
                  "\\boldsymbol{p}=\\begin{pmatrix} 3 \\\\ 4 \\\\ 0 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The midpoint of $PB$ averages the two position vectors.",
                working: "\\frac12(\\boldsymbol{p}+\\boldsymbol{b})",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Add and halve: $\\boldsymbol{p}+\\boldsymbol{b}=(10,12,0)^T$.",
                working: "\\begin{pmatrix} 5 \\\\ 6 \\\\ 0 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\boldsymbol{p}=\\begin{pmatrix} 3 \\\\ 4 \\\\ 0 \\end{pmatrix}$ (b) $\\begin{pmatrix} 5 \\\\ 6 \\\\ 0 \\end{pmatrix}$",
            commonErrors: [
              "Using $\\frac{m}{n}$ instead of $\\frac{m}{m+n}$ in the section formula.",
              "Finding the midpoint of $AB$ instead of $PB$ in part (b).",
            ],
          },
        },
      ],
    },
    {
      id: "aahl-u3-scalar-product",
      title: "The scalar product, angles and perpendicularity",
      skill:
        "Use the scalar product to find angles between vectors, test perpendicularity and prove geometric results.",
      lesson: {
        sections: [
          {
            heading: "Two forms of the scalar product",
            body: "Algebraically, $\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$. Geometrically, $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$ where $\\theta\\in[0^\\circ,180^\\circ]$ is the angle between the vectors when placed tail to tail. Equating the two forms gives $\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$. The product is negative exactly when $\\theta$ is obtuse.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 4], y: [-1, 4] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 1],
                  arrow: true,
                  label: "$\\boldsymbol{a}$",
                  labelOffset: [0.2, 0.4],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [1, 3],
                  arrow: true,
                  label: "$\\boldsymbol{b}$",
                  labelOffset: [0.4, 0.2],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [3, 1],
                  to: [1, 3],
                  radius: 0.8,
                  label: "$\\theta$",
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "$O$",
                  labelOffset: [0.3, -0.4],
                },
              ],
              caption:
                "Place $\\boldsymbol{a}$ and $\\boldsymbol{b}$ tail to tail; $\\theta$ is the angle between them.",
            },
          },
          {
            heading: "Properties",
            body: "The scalar product is commutative and distributive, and $\\boldsymbol{a}\\cdot\\boldsymbol{a}=|\\boldsymbol{a}|^2$. Expanding $|\\boldsymbol{a}\\pm\\boldsymbol{b}|^2=(\\boldsymbol{a}\\pm\\boldsymbol{b})\\cdot(\\boldsymbol{a}\\pm\\boldsymbol{b})=|\\boldsymbol{a}|^2\\pm2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$ links lengths with angles. For angles at a vertex of a triangle, use the two vectors pointing away from that vertex.",
          },
        ],
        keyFormulas: [
          {
            name: "Angle between vectors",
            statement:
              "$\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$",
          },
          {
            name: "Perpendicular",
            statement: "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$",
          },
          {
            name: "Square of a magnitude",
            statement:
              "$|\\boldsymbol{a}\\pm\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2\\pm2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$",
          },
        ],
        workedExample: {
          problem:
            "Find the angle between $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
          solution:
            "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=0+0+1=1$, $|\\boldsymbol{a}|=|\\boldsymbol{b}|=\\sqrt2$. So $\\cos\\theta=\\frac{1}{2}$ and $\\theta=60^\\circ$.",
        },
      },
      questions: [
        {
          id: "aahl-u3-scalar-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 1 \\\\ 4 \\\\ -2 \\end{pmatrix}$. Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$-8$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$, a scalar.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply corresponding components and add.",
                working: "2(1)+(-1)(4)+3(-2)=2-4-6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate; the product is negative so the angle is obtuse.",
                working: "-8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $-8$",
            commonErrors: [
              "Ignoring the sign of $-2$ in the third product (giving $0$).",
              "Adding the products as $2+4+6=12$.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} -2 \\\\ 5 \\\\ 1 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 3 \\\\ 1 \\\\ -4 \\end{pmatrix}$. Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\boldsymbol{a}\\cdot\\boldsymbol{b}$", answer: -5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply corresponding components and add.",
                working: "(-2)(3)+5(1)+1(-4)=-6+5-4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-5$",
            commonErrors: [
              "Dropping the minus signs and obtaining $15$.",
              "Leaving the answer as a vector of products.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the angle between the vectors $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$, in degrees.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$45^\\circ$" },
              { id: "b", text: "$60^\\circ$" },
              { id: "c", text: "$90^\\circ$" },
              { id: "d", text: "$30^\\circ$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the scalar product and magnitudes.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=1,\\quad |\\boldsymbol{a}|=|\\boldsymbol{b}|=\\sqrt2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\cos\\theta=\\frac{1}{2}$, so $\\theta=60^\\circ$.",
                working: "60^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $60^\\circ$",
            commonErrors: [
              "Using $\\sin\\theta$ and obtaining $45^\\circ$ or $90^\\circ$.",
              "Forgetting that the magnitudes are $\\sqrt2$, not $1$.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the angle between the vectors $\\boldsymbol{a}=\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 1 \\\\ 3 \\\\ -1 \\end{pmatrix}$, in degrees correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle",
                answer: 107.55,
                tolerance: 0.02,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$, with $\\theta\\in[0^\\circ,180^\\circ]$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the scalar product and magnitudes.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=2-3-2=-3,\\quad |\\boldsymbol{a}|=3,\\quad |\\boldsymbol{b}|=\\sqrt{11}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Substitute into the angle formula; the negative product gives an obtuse angle.",
                working:
                  "\\cos\\theta=\\frac{-3}{3\\sqrt{11}}=-\\frac{1}{\\sqrt{11}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse cosine.",
                working: "\\theta=107.5^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$107.5^\\circ$ (obtuse)",
            commonErrors: [
              "Taking the acute angle $72.5^\\circ$ by using $|\\boldsymbol{a}\\cdot\\boldsymbol{b}|$ (that formula is for lines, not vectors placed tail to tail).",
              "Calculator in radian mode.",
            ],
            examinerNote:
              "The angle between two vectors is defined in $[0^\\circ,180^\\circ]$; only the angle between two LINES uses the acute value.",
          },
        },
        {
          id: "aahl-u3-scalar-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} k \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 1 \\\\ -1 \\\\ 3 \\end{pmatrix}$. Given that $\\boldsymbol{a}$ and $\\boldsymbol{b}$ are perpendicular, find the value of $k$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$-4$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$-2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular vectors",
                statement:
                  "Non-zero vectors are perpendicular if and only if $\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set the scalar product equal to zero.",
                working: "k(1)+2(-1)+2(3)=0\\Rightarrow k+4=0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Solve.", working: "k=-4", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(b)** $k=-4$",
            commonErrors: [
              "Sign error giving $k=4$ (option a).",
              "Setting the vectors equal component-wise instead of using the scalar product.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 4 \\\\ k \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 3 \\\\ -2 \\\\ 1 \\end{pmatrix}$. Given that $\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$, find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular vectors",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$ if and only if the vectors are perpendicular.",
              },
            ],
            steps: [
              {
                reasoning: "Write the scalar product in terms of $k$.",
                working: "1(3)+4(-2)+k(1)=3-8+k=k-5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to zero and solve.",
                working: "k-5=0\\Rightarrow k=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "k=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=5$",
            commonErrors: [
              "Forgetting that $4(-2)=-8$ and writing $3+8+k=0$.",
              "Solving $k-5=0$ as $k=-5$.",
            ],
            examinerNote: "Check: $3-8+5=0$.",
          },
        },
        {
          id: "aahl-u3-scalar-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 11,
          stem: "The points $A$, $B$ and $C$ have coordinates $A(1,0,1)$, $B(4,2,0)$ and $C(1,3,2)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ and $\\overrightarrow{BC}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the size of the angle $BAC$, in degrees correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the size of the angle $ABC$, in degrees correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Find the size of the angle $BCA$ and hence verify that the angles of the triangle sum to $180^\\circ$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\boldsymbol{u}\\cdot\\boldsymbol{v}}{|\\boldsymbol{u}||\\boldsymbol{v}|}$ using vectors pointing away from the vertex.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract position vectors (end minus start).",
                working:
                  "\\overrightarrow{AB}=\\begin{pmatrix} 3 \\\\ 2 \\\\ -1 \\end{pmatrix},\\ \\overrightarrow{AC}=\\begin{pmatrix} 0 \\\\ 3 \\\\ 1 \\end{pmatrix},\\ \\overrightarrow{BC}=\\begin{pmatrix} -3 \\\\ 1 \\\\ 2 \\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "All three vectors stated correctly.",
                working:
                  "\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}=\\begin{pmatrix} -3 \\\\ 1 \\\\ 2 \\end{pmatrix}\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Scalar product and magnitudes at $A$.",
                working:
                  "\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0+6-1=5,\\quad |\\overrightarrow{AB}|=\\sqrt{14},\\quad |\\overrightarrow{AC}|=\\sqrt{10}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the angle formula.",
                working: "\\cos\\theta=\\frac{5}{\\sqrt{140}}=0.4226",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\theta=65.0^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use $\\overrightarrow{BA}$ and $\\overrightarrow{BC}$ (both pointing away from $B$).",
                working:
                  "\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=9-2+2=9,\\quad |\\overrightarrow{BA}|=|\\overrightarrow{BC}|=\\sqrt{14}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Apply the angle formula.",
                working: "\\cos\\theta=\\frac{9}{14}=0.6429",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\theta=50.0^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Scalar product and magnitudes at $C$.",
                working:
                  "\\overrightarrow{CA}\\cdot\\overrightarrow{CB}=0+3+2=5,\\quad |\\overrightarrow{CA}|=\\sqrt{10},\\quad |\\overrightarrow{CB}|=\\sqrt{14}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate the angle.",
                working:
                  "\\cos\\theta=\\frac{5}{\\sqrt{140}}\\Rightarrow\\theta=65.0^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Check the sum.",
                working: "65.0+50.0+65.0=180.0^\\circ\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $(3,2,-1)$, $(0,3,1)$, $(-3,1,2)$ (b) $65.0^\\circ$ (c) $50.0^\\circ$ (d) $65.0^\\circ$, sum $180^\\circ$",
            commonErrors: [
              "Using $\\overrightarrow{AB}$ and $\\overrightarrow{CB}$ at vertex $B$ (vectors must both point away from the vertex).",
              "Forgetting that $|\\overrightarrow{BC}|=\\sqrt{14}$, not $\\sqrt{10}$.",
            ],
            examinerNote:
              "The triangle is isosceles since $|AB|=|BC|=\\sqrt{14}$, so angles $A$ and $C$ are equal.",
          },
        },
        {
          id: "aahl-u3-scalar-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which vector is perpendicular to $\\boldsymbol{a}=\\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$",
              },
              {
                id: "b",
                text: "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
              },
              {
                id: "c",
                text: "$\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
              },
              {
                id: "d",
                text: "$\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular vectors",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$ if and only if the vectors are perpendicular.",
              },
            ],
            steps: [
              {
                reasoning: "Test each candidate with the scalar product.",
                working:
                  "\\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}\\cdot\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}=2+0-2=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The others give $3$, $1$ and $-1$ respectively, all non-zero.",
                working: "0\\Rightarrow\\text{perpendicular}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** $\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$",
            commonErrors: [
              "Checking only one or two components of the scalar product.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 2 \\\\ 0 \\\\ 3 \\end{pmatrix}$. Find $|\\boldsymbol{a}+\\boldsymbol{b}|^2$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$|\\boldsymbol{a}+\\boldsymbol{b}|^2$", answer: 17 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Square of a magnitude",
                statement:
                  "$|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $|\\boldsymbol{a}|^2$, $|\\boldsymbol{b}|^2$ and $\\boldsymbol{a}\\cdot\\boldsymbol{b}$.",
                working:
                  "|\\boldsymbol{a}|^2=6,\\quad |\\boldsymbol{b}|^2=13,\\quad \\boldsymbol{a}\\cdot\\boldsymbol{b}=2+0-3=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the expansion.",
                working: "6+13+2(-1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$17$",
            commonErrors: [
              "Writing $|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2=19$ and omitting the cross term.",
              "Computing $\\boldsymbol{a}\\cdot\\boldsymbol{b}=5$ by a sign error.",
            ],
            examinerNote:
              "Check directly: $\\boldsymbol{a}+\\boldsymbol{b}=(3,2,2)$, so $|\\boldsymbol{a}+\\boldsymbol{b}|^2=9+4+4=17$.",
          },
        },
        {
          id: "aahl-u3-scalar-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Find the value of $t$ for which the vectors $\\begin{pmatrix} t \\\\ 1 \\\\ 1 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ -2 \\\\ t \\end{pmatrix}$ are perpendicular.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$-1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular vectors",
                statement:
                  "$\\boldsymbol{u}\\cdot\\boldsymbol{v}=0$ if and only if the vectors are perpendicular.",
              },
            ],
            steps: [
              {
                reasoning: "Set the scalar product equal to zero.",
                working: "t(1)+1(-2)+1(t)=2t-2=0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Solve.", working: "t=1", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(b)** $t=1$",
            commonErrors: [
              "Writing $t-2+t=t-2$ and obtaining $t=2$.",
              "Forgetting the $t$ in the third component contributes $+t$, not $-t$.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 10,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$, $\\boldsymbol{b}=\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ and $\\boldsymbol{c}=\\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$, $|\\boldsymbol{a}|$ and $|\\boldsymbol{b}|$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the acute angle between $\\boldsymbol{a}$ and $\\boldsymbol{b}$, in degrees correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the value of $\\lambda$ for which $\\boldsymbol{a}\\cdot(\\boldsymbol{b}+\\lambda\\boldsymbol{c})=0$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Show that $(\\boldsymbol{a}+\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\boldsymbol{a}\\cdot\\boldsymbol{c}+\\boldsymbol{b}\\cdot\\boldsymbol{c}$ for these vectors.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$.",
              },
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$.",
              },
              {
                kind: "property",
                name: "Distributivity",
                statement:
                  "$\\boldsymbol{u}\\cdot(\\boldsymbol{v}+\\boldsymbol{w})=\\boldsymbol{u}\\cdot\\boldsymbol{v}+\\boldsymbol{u}\\cdot\\boldsymbol{w}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Compute the scalar product.",
                working: "\\boldsymbol{a}\\cdot\\boldsymbol{b}=2-2+3=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Compute the magnitudes.",
                working:
                  "|\\boldsymbol{a}|=\\sqrt{14},\\quad |\\boldsymbol{b}|=\\sqrt{6}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the angle formula.",
                working: "\\cos\\theta=\\frac{3}{\\sqrt{84}}=0.3273",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Take the inverse cosine.",
                working: "\\theta=70.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the angle to 3 s.f.",
                working: "70.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Expand using distributivity: $\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\lambda\\,\\boldsymbol{a}\\cdot\\boldsymbol{c}=0$.",
                working: "3+\\lambda(\\boldsymbol{a}\\cdot\\boldsymbol{c})=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Compute $\\boldsymbol{a}\\cdot\\boldsymbol{c}=0+2-3=-1$.",
                working: "3-\\lambda=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Solve.",
                working: "\\lambda=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Compute the left side directly.",
                working:
                  "(\\boldsymbol{a}+\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\begin{pmatrix} 3 \\\\ 1 \\\\ 4 \\end{pmatrix}\\cdot\\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}=1-4=-3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Compute the right side: $\\boldsymbol{a}\\cdot\\boldsymbol{c}=-1$ and $\\boldsymbol{b}\\cdot\\boldsymbol{c}=-2$, sum $-3$.",
                working: "-1+(-2)=-3\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3$, $\\sqrt{14}$, $\\sqrt{6}$ (b) $70.9^\\circ$ (c) $\\lambda=3$ (d) both sides equal $-3$",
            commonErrors: [
              "Using $\\boldsymbol{c}\\cdot\\boldsymbol{a}$ incorrectly — the scalar product is commutative so this is fine, but sign errors in $\\boldsymbol{a}\\cdot\\boldsymbol{c}$ are common.",
              "Forgetting the distributive step in (c) and trying to find $\\boldsymbol{b}+\\lambda\\boldsymbol{c}$ explicitly (which also works).",
            ],
            examinerNote:
              "Alternative for (c): $\\boldsymbol{b}+3\\boldsymbol{c}=(2,2,-2)$ and $\\boldsymbol{a}\\cdot(2,2,-2)=2+4-6=0$.",
          },
        },
        {
          id: "aahl-u3-scalar-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "In this question you investigate the angle between vectors of fixed length.",
          parts: [
            {
              label: "a",
              prompt:
                "For $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 3 \\\\ -1 \\\\ 2 \\end{pmatrix}$, find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$, $|\\boldsymbol{a}|$, $|\\boldsymbol{b}|$ and hence $\\cos\\theta$ where $\\theta$ is the angle between them.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find the unit vectors $\\hat{\\boldsymbol{a}}$ and $\\hat{\\boldsymbol{b}}$, and verify that $\\hat{\\boldsymbol{a}}\\cdot\\hat{\\boldsymbol{b}}=\\cos\\theta$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Prove that for any unit vectors $\\hat{\\boldsymbol{u}}$ and $\\hat{\\boldsymbol{v}}$, $\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}=\\cos\\theta$ where $\\theta$ is the angle between them, and that $|\\hat{\\boldsymbol{u}}-\\hat{\\boldsymbol{v}}|^2=2-2\\cos\\theta$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Given $|\\boldsymbol{a}|=3$, $|\\boldsymbol{b}|=4$ and the angle between them is $60^\\circ$, find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$ and $|\\boldsymbol{a}+\\boldsymbol{b}|^2$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$.",
              },
              {
                kind: "property",
                name: "Unit vectors",
                statement:
                  "A unit vector has magnitude $1$, so for unit vectors $\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}=\\cos\\theta$.",
              },
              {
                kind: "property",
                name: "Square of a magnitude",
                statement:
                  "$|\\boldsymbol{u}-\\boldsymbol{v}|^2=|\\boldsymbol{u}|^2-2\\boldsymbol{u}\\cdot\\boldsymbol{v}+|\\boldsymbol{v}|^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Compute the scalar product.",
                working: "\\boldsymbol{a}\\cdot\\boldsymbol{b}=3-2+0=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Compute the magnitudes.",
                working:
                  "|\\boldsymbol{a}|=\\sqrt5,\\quad |\\boldsymbol{b}|=\\sqrt{14}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Apply the angle formula.",
                working: "\\cos\\theta=\\frac{1}{\\sqrt{70}}=0.1195",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Write the unit vectors.",
                working:
                  "\\hat{\\boldsymbol{a}}=\\tfrac{1}{\\sqrt5}\\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix},\\quad \\hat{\\boldsymbol{b}}=\\tfrac{1}{\\sqrt{14}}\\begin{pmatrix} 3 \\\\ -1 \\\\ 2 \\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute their scalar product.",
                working:
                  "\\hat{\\boldsymbol{a}}\\cdot\\hat{\\boldsymbol{b}}=\\frac{3-2}{\\sqrt{70}}=\\frac{1}{\\sqrt{70}}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "This equals $\\cos\\theta$ from (a).",
                working: "=\\cos\\theta\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For unit vectors $|\\hat{\\boldsymbol{u}}|=|\\hat{\\boldsymbol{v}}|=1$, so $\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}=\\cos\\theta$ directly from the geometric form.",
                working:
                  "\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}=1\\cdot1\\cdot\\cos\\theta",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Expand the square using distributivity.",
                working:
                  "|\\hat{\\boldsymbol{u}}-\\hat{\\boldsymbol{v}}|^2=\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{u}}-2\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}+\\hat{\\boldsymbol{v}}\\cdot\\hat{\\boldsymbol{v}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Use $\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{u}}=1$ and $\\hat{\\boldsymbol{u}}\\cdot\\hat{\\boldsymbol{v}}=\\cos\\theta$.",
                working: "=1-2\\cos\\theta+1=2-2\\cos\\theta\\quad\\text{(AG)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use $\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=3\\times4\\times\\cos60^\\circ=6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Expand $|\\boldsymbol{a}+\\boldsymbol{b}|^2$.",
                working: "|\\boldsymbol{a}+\\boldsymbol{b}|^2=9+16+2(6)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "=37",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\boldsymbol{a}\\cdot\\boldsymbol{b}=1$, $|\\boldsymbol{a}|=\\sqrt5$, $|\\boldsymbol{b}|=\\sqrt{14}$, $\\cos\\theta=\\frac{1}{\\sqrt{70}}$ (b) verified (c) proved (d) $\\boldsymbol{a}\\cdot\\boldsymbol{b}=6$, $|\\boldsymbol{a}+\\boldsymbol{b}|^2=37$",
            commonErrors: [
              "Using degrees where radians are needed or vice versa in (a).",
              "Writing $|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2$ without the cross term in (d).",
            ],
            examinerNote:
              "In (d), $|\\boldsymbol{a}+\\boldsymbol{b}|=\\sqrt{37}\\approx6.08$, consistent with the parallelogram law.",
          },
        },
        {
          id: "aahl-u3-scalar-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 4 \\\\ -5 \\\\ 2 \\end{pmatrix}$. Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20$" },
              {
                id: "b",
                text: "$\\begin{pmatrix} 4 \\\\ -10 \\\\ 6 \\end{pmatrix}$",
              },
              { id: "c", text: "$0$" },
              { id: "d", text: "$-12$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$, a scalar.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply corresponding components and add.",
                working: "1(4)+2(-5)+3(2)=4-10+6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate; the vectors are perpendicular.",
                working: "0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $0$",
            commonErrors: [
              "Ignoring the sign of $-5$ (giving 20).",
              "Leaving the answer as a vector of products.",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Find the acute angle between the vectors $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 2 \\\\ -3 \\\\ 6 \\end{pmatrix}$. Give your answer in degrees correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle",
                answer: 67.6,
                tolerance: 0.05,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{a}||\\boldsymbol{b}|}$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the scalar product and magnitudes.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=2-6+12=8,\\quad |\\boldsymbol{a}|=3,\\quad |\\boldsymbol{b}|=7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the angle formula.",
                working: "\\cos\\theta=\\frac{8}{21}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse cosine.",
                working: "\\theta=67.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$67.6^\\circ$",
            commonErrors: [
              "Using $\\sin\\theta$ in place of $\\cos\\theta$.",
              "Calculator in radian mode (giving $1.18$).",
            ],
          },
        },
        {
          id: "aahl-u3-scalar-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Let $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} k \\\\ 0 \\\\ 1 \\end{pmatrix}$, where $k>0$. The angle between $\\boldsymbol{a}$ and $\\boldsymbol{b}$ is $60^\\circ$. Find the value of $k$.",
          response: { type: "numeric", parts: [{ label: "$k$", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the scalar product and magnitudes.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=k,\\quad |\\boldsymbol{a}|=\\sqrt2,\\quad |\\boldsymbol{b}|=\\sqrt{k^2+1}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use $\\cos60^\\circ=\\frac12$.",
                working: "k=\\tfrac12\\sqrt2\\sqrt{k^2+1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Square both sides.",
                working: "k^2=\\tfrac12(k^2+1)\\Rightarrow k^2=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reject $k=-1$ since $k>0$.",
                working: "k=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k=1$",
            commonErrors: [
              "Retaining $k=-1$, which gives an angle of $120^\\circ$.",
              "Forgetting to square the whole right-hand side.",
            ],
            examinerNote:
              "Check: $k=1$ gives $\\cos\\theta=\\frac{1}{\\sqrt2\\sqrt2}=\\frac12$.",
          },
        },
        {
          id: "aahl-u3-scalar-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "In this question you investigate the diagonals of a parallelogram with adjacent sides represented by vectors $\\boldsymbol{a}$ and $\\boldsymbol{b}$. The diagonals are $\\boldsymbol{a}+\\boldsymbol{b}$ and $\\boldsymbol{a}-\\boldsymbol{b}$.",
          parts: [
            {
              label: "a",
              prompt:
                "For $\\boldsymbol{a}=\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\boldsymbol{b}=\\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$, calculate $|\\boldsymbol{a}+\\boldsymbol{b}|^2$ and $|\\boldsymbol{a}-\\boldsymbol{b}|^2$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Show that for these vectors $|\\boldsymbol{a}+\\boldsymbol{b}|^2+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2|\\boldsymbol{a}|^2+2|\\boldsymbol{b}|^2$.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Prove that $|\\boldsymbol{a}+\\boldsymbol{b}|^2+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2|\\boldsymbol{a}|^2+2|\\boldsymbol{b}|^2$ for all vectors $\\boldsymbol{a},\\boldsymbol{b}$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Show that $(\\boldsymbol{a}+\\boldsymbol{b})\\cdot(\\boldsymbol{a}-\\boldsymbol{b})=|\\boldsymbol{a}|^2-|\\boldsymbol{b}|^2$, and hence prove that the diagonals of a parallelogram are perpendicular if and only if it is a rhombus.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "For vectors with $|\\boldsymbol{a}|=2$, $|\\boldsymbol{b}|=3$ and $|\\boldsymbol{a}+\\boldsymbol{b}|=4$, find $|\\boldsymbol{a}-\\boldsymbol{b}|$ and the angle between $\\boldsymbol{a}$ and $\\boldsymbol{b}$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Self scalar product",
                statement:
                  "$\\boldsymbol{v}\\cdot\\boldsymbol{v}=|\\boldsymbol{v}|^2$.",
              },
              {
                kind: "property",
                name: "Distributivity",
                statement:
                  "$\\boldsymbol{u}\\cdot(\\boldsymbol{v}+\\boldsymbol{w})=\\boldsymbol{u}\\cdot\\boldsymbol{v}+\\boldsymbol{u}\\cdot\\boldsymbol{w}$ and $\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\boldsymbol{b}\\cdot\\boldsymbol{a}$.",
              },
              {
                kind: "formula",
                name: "Angle formula",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\boldsymbol{a}+\\boldsymbol{b}=(3,0,3)$.",
                working: "|\\boldsymbol{a}+\\boldsymbol{b}|^2=9+0+9=18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "$\\boldsymbol{a}-\\boldsymbol{b}=(-1,4,1)$.",
                working: "|\\boldsymbol{a}-\\boldsymbol{b}|^2=1+16+1=18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$|\\boldsymbol{a}|^2=|\\boldsymbol{b}|^2=9$, so the right side is $18+18=36$, equal to $18+18$.",
                working: "18+18=36=2(9)+2(9)",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Expand each square using the scalar product.",
                working:
                  "|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Similarly for the difference.",
                working:
                  "|\\boldsymbol{a}-\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2-2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add: the cross terms cancel.",
                working:
                  "\\text{Sum}=2|\\boldsymbol{a}|^2+2|\\boldsymbol{b}|^2\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Expand the product.",
                working:
                  "(\\boldsymbol{a}+\\boldsymbol{b})\\cdot(\\boldsymbol{a}-\\boldsymbol{b})=\\boldsymbol{a}\\cdot\\boldsymbol{a}-\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{a}-\\boldsymbol{b}\\cdot\\boldsymbol{b}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Commutativity cancels the middle terms.",
                working:
                  "=|\\boldsymbol{a}|^2-|\\boldsymbol{b}|^2\\quad\\text{(AG)}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "The diagonals are perpendicular iff the product is $0$ iff $|\\boldsymbol{a}|=|\\boldsymbol{b}|$, that is all sides are equal (a rhombus).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "Use the identity from (c): $16+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2(4)+2(9)=26$.",
                working:
                  "|\\boldsymbol{a}-\\boldsymbol{b}|^2=10,\\quad |\\boldsymbol{a}-\\boldsymbol{b}|=\\sqrt{10}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$ from $|\\boldsymbol{a}+\\boldsymbol{b}|^2=4+9+2\\boldsymbol{a}\\cdot\\boldsymbol{b}=16$.",
                working: "\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\tfrac32",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Apply the angle formula: $\\cos\\theta=\\frac{3/2}{6}=\\frac14$.",
                working: "\\theta=75.5^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $18$, $18$ (b) shown (c) proved (d) proved (e) $|\\boldsymbol{a}-\\boldsymbol{b}|=\\sqrt{10}$, $\\theta=75.5^\\circ$",
            commonErrors: [
              "Writing $|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2$ (omitting the cross term).",
              "Stating the converse without proving both directions in (d).",
            ],
            examinerNote:
              "Consistency in (e): $\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\frac32$ gives $|\\boldsymbol{a}-\\boldsymbol{b}|^2=4+9-3=10$.",
          },
        },
        {
          id: "aahl-u3-scalar-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Vectors $\\boldsymbol{a}$ and $\\boldsymbol{b}$ are shown tail to tail in the diagram, with $|\\boldsymbol{a}|=3$ and $|\\boldsymbol{b}|=4$. The angle between them is marked in the diagram.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 4], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "segment",
                from: [0, 0],
                to: [3, 0],
                arrow: true,
                label: "$\\boldsymbol{a}$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2, 3.46],
                arrow: true,
                label: "$\\boldsymbol{b}$",
                labelOffset: [0.3, 0.2],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [2, 3.46],
                radius: 0.9,
                label: "$60^\\circ$",
              },
              {
                t: "point",
                at: [0, 0],
                label: "$O$",
                labelOffset: [0.3, -0.4],
              },
            ],
            caption:
              "The angle $60^\\circ$ is the angle between $\\boldsymbol{a}$ and $\\boldsymbol{b}$ when placed tail to tail.",
          },
          parts: [
            {
              label: "a",
              prompt: "Find $\\boldsymbol{a}\\cdot\\boldsymbol{b}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $|\\boldsymbol{a}+\\boldsymbol{b}|$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scalar product",
                statement:
                  "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$ and $|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the scalar product formula with $\\theta=60^\\circ$.",
                working:
                  "\\boldsymbol{a}\\cdot\\boldsymbol{b}=3\\cdot4\\cdot\\cos60^\\circ=6",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Expand the squared length of the sum.",
                working: "|\\boldsymbol{a}+\\boldsymbol{b}|^2=9+2(6)+16=37",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Take the positive root.",
                working: "|\\boldsymbol{a}+\\boldsymbol{b}|=\\sqrt{37}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6$ (b) $\\sqrt{37}$",
            commonErrors: [
              "Using degrees incorrectly — $\\cos60^\\circ=\\frac12$, not $\\cos60\\approx-0.95$.",
              "Writing $|\\boldsymbol{a}+\\boldsymbol{b}|=|\\boldsymbol{a}|+|\\boldsymbol{b}|=7$ — lengths do not add like that when the vectors are not parallel.",
            ],
          },
        },
      ],
    },
  ],
};
