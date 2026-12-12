import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson11: Lesson = {
  id: "aasl-u1-lesson-1-1",
  code: "1-1",
  title: "Sequences and Series",
  goal: "I CAN find terms and sums of arithmetic and geometric sequences, use sigma notation, and find the sum to infinity of a convergent geometric series.",
  standards: ["SL 1.2", "SL 1.3", "SL 1.8"],
  vocabulary: [
    {
      term: "Arithmetic sequence",
      definition:
        "A sequence in which each term is found by adding a constant common difference $d$ to the previous term.",
    },
    {
      term: "Geometric sequence",
      definition:
        "A sequence in which each term is found by multiplying the previous term by a constant common ratio $r$.",
    },
    { term: "Series", definition: "The sum of the terms of a sequence." },
    {
      term: "Sigma notation",
      definition:
        "The notation $\\sum_{k=1}^{n} u_k$ for the sum $u_1+u_2+\\dots+u_n$.",
    },
    {
      term: "Convergent series",
      definition:
        "A geometric series whose sum approaches a finite limit as the number of terms grows; this happens exactly when $|r|<1$.",
    },
    {
      term: "Sum to infinity",
      definition:
        "The limit $S_\\infty=\\frac{u_1}{1-r}$ of a convergent geometric series.",
    },
  ],
  concepts: [
    {
      id: "aasl-u1-arithmetic",
      title: "Arithmetic sequences and series",
      skill:
        "Use $u_n=u_1+(n-1)d$ and $S_n=\\frac n2(2u_1+(n-1)d)$ and sigma notation.",
      lesson: {
        sections: [
          {
            heading: "The nth term and the sum",
            body: "In an arithmetic sequence the gap between consecutive terms is constant, $d$. The nth term is $u_n=u_1+(n-1)d$. The sum of the first $n$ terms is $S_n=\\frac n2\\left(2u_1+(n-1)d\\right)=\\frac n2(u_1+u_n)$. Both are in the formula booklet, but you must know when to use each: use the second form when the last term is known.",
          },
          {
            heading: "Sigma notation and simultaneous equations",
            body: "The sum $\\sum_{k=1}^{n}(ak+b)$ is arithmetic with first term $a+b$ and common difference $a$. When two terms are given, such as $u_3$ and $u_8$, write each using the nth term formula and subtract: the difference of the two terms equals $(8-3)d$.",
          },
        ],
        keyFormulas: [
          { name: "nth term", statement: "$u_n=u_1+(n-1)d$" },
          {
            name: "Sum of n terms",
            statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
          },
        ],
        workedExample: {
          problem:
            "An arithmetic sequence has $u_1=7$ and $u_5=19$. Find $d$ and $S_{10}$.",
          solution:
            "$u_5=7+4d=19$ so $d=3$. Then $S_{10}=\\frac{10}{2}(2\\times7+9\\times3)=5\\times41=205$.",
          figure: graphFigure({
            x: [0, 11],
            y: [0, 22],
            series: [
              {
                kind: "points",
                points: [
                  [1, 7],
                  [2, 10],
                  [3, 13],
                  [4, 16],
                  [5, 19],
                ],
                label: "$u_n$",
              },
            ],
            caption:
              "The terms $7,10,13,16,19$ lie on a straight line: the common difference is the constant gradient $d=3$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u1-arithmetic-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The first term of an arithmetic sequence is $5$ and the common difference is $3$. Find $u_{20}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$59$" },
              { id: "b", text: "$300$" },
              { id: "c", text: "$65$" },
              { id: "d", text: "$62$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term of an arithmetic sequence",
                statement: "$u_n=u_1+(n-1)d$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $n=20$, $u_1=5$, $d=3$ into the nth term formula.",
                working: "u_{20}=5+(20-1)\\times3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "u_{20}=5+57=62",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $62$",
            commonErrors: [
              "Using $n$ instead of $n-1$, giving $5+20\\times3=65$.",
              "Using $n-2$, giving $59$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An arithmetic series has first term $3$ and common difference $4$. Find the sum of the first $20$ terms.",
          response: {
            type: "numeric",
            parts: [{ label: "$S_{20}$", answer: 820 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum of an arithmetic series",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute the values into the sum formula.",
                working: "S_{20}=\\frac{20}{2}\\left(2(3)+19(4)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the bracket.",
                working: "=10(6+76)=10\\times82",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "S_{20}=820",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S_{20}=820$",
            commonErrors: [
              "Forgetting the factor $\\frac n2$.",
              "Using $d$ in place of $(n-1)d$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "In an arithmetic sequence, $u_3=11$ and $u_8=31$. Find (a) the common difference $d$, (b) the first term $u_1$, (c) the sum of the first $10$ terms $S_{10}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $d$", answer: 4 },
              { label: "(b) $u_1$", answer: 3 },
              { label: "(c) $S_{10}$", answer: 210 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Write two equations and subtract: $u_8-u_3=5d$.",
                working: "5d=31-11=20 \\Rightarrow d=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $u_1$ from $u_3=u_1+2d$.",
                working: "u_1=11-2(4)=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_{10}=\\frac{10}{2}(2(3)+9(4))",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_{10}=5\\times42=210",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $d=4$ (b) $u_1=3$ (c) $S_{10}=210$",
            commonErrors: ["Dividing by $8-3+1=6$ or by $8$ instead of $5$."],
            examinerNote:
              "Follow-through is awarded for (b) and (c) from an incorrect $d$.",
          },
        },
        {
          id: "aasl-u1-arithmetic-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A theatre has rows of seats. Row $1$ has $12$ seats and each following row has $3$ more seats than the row before it.",
          parts: [
            {
              label: "a",
              prompt: "Find the number of seats in row $10$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the total number of seats in the first $10$ rows.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Show that the total number of seats in the first $n$ rows is $\\frac{n(3n+21)}{2}$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "The theatre must hold more than $1000$ people in total. Find the least number of rows needed.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use the nth term formula with $u_1=12$, $d=3$.",
                working: "u_{10}=12+9(3)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "u_{10}=39",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $S_n=\\frac n2(u_1+u_n)$ with the answer to (a).",
                working: "S_{10}=\\frac{10}{2}(12+39)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "S_{10}=255",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Substitute $u_1=12$, $d=3$ into the general sum formula.",
                working: "S_n=\\frac n2\\left(2(12)+(n-1)3\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Expand the bracket.",
                working: "=\\frac n2(24+3n-3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Simplify to reach the given result (AG).",
                working: "=\\frac{n(3n+21)}{2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Form an inequality from the result of (c).",
                working: "\\frac{n(3n+21)}{2}>1000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Test integer values with a GDC: $S_{22}=957$ and $S_{23}=1035$.",
                working:
                  "S_{22}=\\frac{22\\times87}{2}=957,\\quad S_{23}=\\frac{23\\times90}{2}=1035",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The least integer for which the total exceeds $1000$.",
                working: "n=23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $39$ (b) $255$ (c) shown (d) $23$ rows",
            commonErrors: [
              "Giving $n=22.7$ without rounding up to a whole number of rows.",
            ],
            examinerNote:
              "In (c) every step must be shown because the result is given.",
          },
        },
        {
          id: "aasl-u1-arithmetic-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An arithmetic sequence has first term $-4$ and common difference $5$. Find $u_7$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$26$" },
              { id: "b", text: "$21$" },
              { id: "c", text: "$-14$" },
              { id: "d", text: "$31$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=7$, $u_1=-4$, $d=5$.",
                working: "u_7=-4+6(5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "u_7=26",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $26$",
            commonErrors: ["Using $n$ instead of $n-1$: $-4+7(5)=31$."],
          },
        },
        {
          id: "aasl-u1-arithmetic-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the sum of the first $15$ terms of the arithmetic series $3+7+11+\\dots$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$930$" },
              { id: "b", text: "$495$" },
              { id: "c", text: "$450$" },
              { id: "d", text: "$465$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $u_1=3$, $d=4$, $n=15$.",
                working: "S_{15}=\\frac{15}{2}\\left(2(3)+14(4)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_{15}=7.5(6+56)=7.5\\times62=465",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $465$",
            commonErrors: [
              "Using $n(4)=15(4)$ instead of $(n-1)d=14(4)$, giving $495$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\sum_{k=1}^{10}(2k+3)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$65$" },
              { id: "b", text: "$110$" },
              { id: "c", text: "$140$" },
              { id: "d", text: "$120$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum of an arithmetic sequence",
                statement: "$\\sum_{k=1}^{n}(ak+b)$ has $u_1=a+b$ and $d=a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The sum is $2\\sum k+3\\sum1=2\\times55+3\\times10$.",
                working: "2(55)+30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=140",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $140$",
            commonErrors: [
              "Summing $2k+3$ as $2(55)+3=113$ (forgetting ten terms).",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An arithmetic sequence has $u_4=9$ and $u_{10}=27$. Find (a) the common difference $d$, (b) the sum of the first $12$ terms $S_{12}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $d$", answer: 3 },
              { label: "(b) $S_{12}$", answer: 198 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The difference $u_{10}-u_4$ corresponds to $6$ steps.",
                working: "6d=27-9=18\\Rightarrow d=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $u_1$ from $u_4=u_1+3d$.",
                working: "u_1=9-9=0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_{12}=\\frac{12}{2}\\left(2(0)+11(3)\\right)",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $d=3$ (b) $S_{12}=198$",
            commonErrors: ["Dividing by $10-4+1=7$ instead of $6$."],
            examinerNote:
              "With $u_1=0$, $S_{12}=6\\times33=198$; check $0+3+\\dots+33=198$.",
          },
        },
        {
          id: "aasl-u1-arithmetic-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The sum of the first $10$ terms of an arithmetic sequence is $155$ and the first term is $2$. Find the common difference $d$.",
          response: { type: "numeric", parts: [{ label: "$d$", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $S_{10}=155$, $u_1=2$, $n=10$.",
                working: "155=\\frac{10}{2}\\left(4+9d\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by $5$.",
                working: "31=4+9d",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $d$.",
                working: "d=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$d=3$",
            commonErrors: ["Using $10d$ instead of $9d$ in the bracket."],
          },
        },
        {
          id: "aasl-u1-arithmetic-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "In an arithmetic sequence, $u_3=14$ and $u_9=32$. Find (a) $d$, (b) $u_1$, (c) $u_{20}$, (d) $S_{20}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $d$", answer: 3 },
              { label: "(b) $u_1$", answer: 8 },
              { label: "(c) $u_{20}$", answer: 65 },
              { label: "(d) $S_{20}$", answer: 730 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "$u_9-u_3=6d$.",
                working: "6d=32-14=18\\Rightarrow d=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Back-substitute into $u_3$.",
                working: "u_1=14-2(3)=8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the nth term formula.",
                working: "u_{20}=8+19(3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and then sum.",
                working:
                  "u_{20}=65;\\ S_{20}=\\frac{20}{2}(8+65)=10\\times73=730",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $3$ (b) $8$ (c) $65$ (d) $730$",
            commonErrors: [
              "Dividing $18$ by $9-3+1=7$ instead of $6$.",
              "Using $u_{20}=8+20(3)=68$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the sum of the first $20$ terms of an arithmetic sequence with first term $8$ and common difference $-2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-440$" },
              { id: "b", text: "$220$" },
              { id: "c", text: "$-220$" },
              { id: "d", text: "$-180$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=20$, $u_1=8$, $d=-2$.",
                working: "S_{20}=10\\left(16+19(-2)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=10(-22)=-220",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $-220$",
            commonErrors: [
              "Ignoring the negative difference and giving $220$.",
              "Dropping the $\\frac n2$ factor.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the sum of the first $30$ terms of the arithmetic series $5+9+13+\\dots$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1890$" },
              { id: "b", text: "$3780$" },
              { id: "c", text: "$1950$" },
              { id: "d", text: "$1830$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $u_1=5$, $d=4$, $n=30$.",
                working: "S_{30}=15\\left(10+29(4)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=15\\times126=1890",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $1890$",
            commonErrors: [
              "Using $30(4)$ in the bracket, giving $15\\times130=1950$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An arithmetic sequence has first term $1$ and common difference $8$. Find the value of $n$ for which $u_n=97$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$" },
              { id: "b", text: "$12.5$" },
              { id: "c", text: "$13$" },
              { id: "d", text: "$96$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
            ],
            steps: [
              {
                reasoning: "Set up $1+8(n-1)=97$.",
                working: "8(n-1)=96",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $n$.",
                working: "n-1=12\\Rightarrow n=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $n=13$",
            commonErrors: ["Forgetting to add $1$ back: $n=12$."],
          },
        },
        {
          id: "aasl-u1-arithmetic-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "An arithmetic sequence has $u_5=22$ and $u_{11}=46$. Find (a) $d$, (b) $u_1$, (c) $S_{25}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $d$", answer: 4 },
              { label: "(b) $u_1$", answer: 6 },
              { label: "(c) $S_{25}$", answer: 1350 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "$u_{11}-u_5=6d$.",
                working: "6d=46-22=24\\Rightarrow d=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Back-substitute into $u_5$.",
                working: "u_1=22-4(4)=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_{25}=\\frac{25}{2}\\left(2(6)+24(4)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=\\frac{25}{2}\\times108=1350",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $d=4$ (b) $u_1=6$ (c) $S_{25}=1350$",
            commonErrors: [
              "Dividing by $11-5+1=7$.",
              "Using $u_1=22-11(4)$ instead of $u_5=u_1+4d$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "The sum of the first $n$ terms of an arithmetic sequence is given by $S_n=3n^2+5n$.",
          parts: [
            { label: "a", prompt: "Find the first term $u_1$.", marks: 1 },
            {
              label: "b",
              prompt:
                "Find $u_2$, and hence show that the common difference is $d=10$.",
              marks: 3,
            },
            { label: "c", prompt: "Find $u_{10}$.", marks: 2 },
            {
              label: "d",
              prompt: "Find the value of $n$ for which $u_n=128$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Term from partial sums",
                statement: "$u_n=S_n-S_{n-1}$ for $n>1$, and $u_1=S_1$.",
              },
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$u_1=S_1$.",
                working: "u_1=S_1=3+5=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $u_2=S_2-S_1$.",
                working: "S_2=12+10=22",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Subtract.",
                working: "u_2=22-8=14",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$d=u_2-u_1$ (AG).",
                working: "d=14-8=10",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Apply the nth term formula.",
                working: "u_{10}=8+9(10)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "u_{10}=98",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set up the equation.",
                working: "8+(n-1)10=128\\Rightarrow 10(n-1)=120",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve.",
                working: "n-1=12\\Rightarrow n=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $8$ (b) $u_2=14$, $d=10$ (c) $98$ (d) $13$",
            commonErrors: [
              "Writing $u_2=S_2$ instead of $S_2-S_1$.",
              "Using $u_{10}=3(100)+5(10)$ from the sum formula.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "An athlete trains for $8$ weeks. In week $1$ she runs $5$ km, and each week she runs $1.5$ km further than the week before.",
          parts: [
            {
              label: "a",
              prompt: "Find the distance she runs in week $8$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the total distance she runs over the $8$ weeks.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the first week in which she runs more than $15$ km.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term and sum",
                statement:
                  "$u_n=u_1+(n-1)d$, $S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Model the weekly distances with $u_1=5$, $d=1.5$.",
                working: "u_8=5+7(1.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "u_8=15.5\\text{ km}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the sum formula.",
                working: "S_8=\\frac{8}{2}\\left(2(5)+7(1.5)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "S_8=4(10+10.5)=82\\text{ km}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set up the inequality $5+1.5(n-1)>15$.",
                working: "1.5(n-1)>10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve and interpret as a whole week.",
                working: "n-1>6.67\\Rightarrow n>7.67",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Round up.",
                working: "n=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $15.5$ km (b) $82$ km (c) week $8$",
            commonErrors: [
              "Giving $n=7.67$ without rounding up.",
              "Using $1.5n$ instead of $1.5(n-1)$ in the nth term.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The points on the graph show $u_1,u_2,\\dots,u_5$ of an arithmetic sequence. Find $u_{10}$.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 55],
            series: [
              {
                kind: "points",
                points: [
                  [1, 4],
                  [2, 9],
                  [3, 14],
                  [4, 19],
                  [5, 24],
                ],
                label: "$u_n$",
              },
            ],
            caption: "The first five terms of the arithmetic sequence.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$44$" },
              { id: "b", text: "$49$" },
              { id: "c", text: "$54$" },
              { id: "d", text: "$59$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1+(n-1)d$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read $u_1=4$ and find the common difference from the graph: $d=9-4=5$.",
                working: "d=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the nth term formula.",
                working: "u_{10}=4+9(5)=49",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $u_{10}=49$",
            commonErrors: [
              "Using $n$ instead of $n-1$, giving $u_{10}=4+10(5)=54$.",
            ],
          },
        },
        {
          id: "aasl-u1-arithmetic-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the first four partial sums of an arithmetic series. Find $S_{10}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Partial sums",
                columns: ["$n$", "$S_n$"],
                rows: [
                  ["1", "5"],
                  ["2", "12"],
                  ["3", "21"],
                  ["4", "32"],
                ],
              },
            ],
            caption:
              "The terms are the differences of consecutive partial sums: $u_n=S_n-S_{n-1}$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$S_{10}$", answer: 140 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Term from partial sums",
                statement: "$u_n=S_n-S_{n-1}$ for $n>1$, and $u_1=S_1$.",
              },
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n=\\frac n2\\left(2u_1+(n-1)d\\right)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Recover the terms: $u_1=5$ and $u_n=S_n-S_{n-1}$ gives $u_2=7$, $u_3=9$, $u_4=11$, so $d=2$.",
                working: "u_1=5,\\ d=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_{10}=\\frac{10}{2}\\left(2(5)+9(2)\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_{10}=5\\times28=140",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S_{10}=140$",
            commonErrors: [
              "Using $S_4=32$ as $u_4$ instead of taking differences.",
              "Using $d=3$ instead of the constant first difference $2$.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u1-geometric",
      title: "Geometric sequences, series and sum to infinity",
      skill:
        "Use $u_n=u_1r^{n-1}$, $S_n=\\frac{u_1(r^n-1)}{r-1}$ and $S_\\infty=\\frac{u_1}{1-r}$ for $|r|<1$.",
      lesson: {
        sections: [
          {
            heading: "Terms and finite sums",
            body: "In a geometric sequence, $u_n=u_1r^{n-1}$ where $r=\\frac{u_{n+1}}{u_n}$. The sum of the first $n$ terms is $S_n=\\frac{u_1(r^n-1)}{r-1}=\\frac{u_1(1-r^n)}{1-r}$, $r\\ne1$. If two terms are known, divide them: $\\frac{u_5}{u_2}=r^3$.",
          },
          {
            heading: "Sum to infinity",
            body: "If $|r|<1$ then $r^n\\to0$ as $n\\to\\infty$, so the series converges and $S_\\infty=\\frac{u_1}{1-r}$. If $|r|\\ge1$ the series has no finite sum, so always check $|r|<1$ before using the formula. Contexts such as repeated percentage decreases (a bouncing ball) give geometric models.",
          },
        ],
        keyFormulas: [
          { name: "nth term", statement: "$u_n=u_1r^{n-1}$" },
          { name: "Finite sum", statement: "$S_n=\\frac{u_1(r^n-1)}{r-1}$" },
          {
            name: "Sum to infinity",
            statement: "$S_\\infty=\\frac{u_1}{1-r},\\ |r|<1$",
          },
        ],
        workedExample: {
          problem: "Find the sum to infinity of $9+3+1+\\dots$",
          solution:
            "$r=\\frac13$, and $|r|<1$. $S_\\infty=\\frac{9}{1-\\frac13}=\\frac{9}{\\frac23}=\\frac{27}{2}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$9+3+1+\\frac13+\\frac19+\\dots$",
                columns: ["$n$", "$u_n$", "$S_n$"],
                rows: [
                  ["1", "9", "9"],
                  ["2", "3", "12"],
                  ["3", "1", "13"],
                  ["4", "$\\frac13$", "$13\\frac13$"],
                  ["5", "$\\frac19$", "$13\\frac49$"],
                ],
              },
            ],
            caption: "The partial sums approach $S_\\infty=\\frac{27}{2}$.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u1-geometric-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A geometric sequence has first term $2$ and common ratio $3$. Find $u_5$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$32$" },
              { id: "b", text: "$486$" },
              { id: "c", text: "$54$" },
              { id: "d", text: "$162$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term of a geometric sequence",
                statement: "$u_n=u_1r^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=5$, $u_1=2$, $r=3$.",
                working: "u_5=2\\times3^{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $3^4=81$.",
                working: "u_5=162",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $162$",
            commonErrors: [
              "Using $3^5$ (power $n$ instead of $n-1$), giving $486$.",
              "Giving $u_4=54$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the sum to infinity of the geometric series $12+6+3+\\dots$",
          response: {
            type: "numeric",
            parts: [{ label: "$S_\\infty$", answer: 24 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the common ratio and note $|r|<1$ so the sum exists.",
                working: "r=\\frac{6}{12}=\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the formula.",
                working: "S_\\infty=\\frac{12}{1-\\frac12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_\\infty=24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S_\\infty=24$",
            commonErrors: [
              "Using $r=2$ (inverting the ratio).",
              "Computing $\\frac{12}{\\frac12}$ incorrectly as $6$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A geometric sequence has $u_2=6$ and $u_5=162$, and a real common ratio. Find (a) the common ratio $r$, (b) the first term $u_1$, (c) the sum of the first five terms.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 3 },
              { label: "(b) $u_1$", answer: 2 },
              { label: "(c) $S_5$", answer: 242 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Finite sum",
                statement: "$S_n=\\frac{u_1(r^n-1)}{r-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the two terms: $\\frac{u_5}{u_2}=r^3$.",
                working: "r^3=\\frac{162}{6}=27 \\Rightarrow r=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $u_2=u_1r$.",
                working: "u_1=\\frac63=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_5=\\frac{2(3^5-1)}{3-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_5=3^5-1=242",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=3$ (b) $u_1=2$ (c) $S_5=242$",
            commonErrors: [
              "Writing $r^4=27$ instead of $r^3$.",
              "Adding the terms incorrectly instead of using the formula.",
            ],
            examinerNote: "Check: $2+6+18+54+162=242$.",
          },
        },
        {
          id: "aasl-u1-geometric-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A ball is dropped from a height of $2$ m onto a hard floor. After each bounce it rises to $80\\%$ of the height it fell from.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the height the ball reaches after the third bounce. Give your answer to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "After how many bounces does the ball first rise to a height of less than $0.1$ m?",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the total distance travelled by the ball before it comes to rest.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r},\\ |r|<1$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heights after bounces form a geometric sequence with ratio $0.8$ starting from $2$.",
                working: "h_3=2(0.8)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate to 3 s.f.",
                working: "h_3=1.024\\approx1.02\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set up the inequality.",
                working: "2(0.8)^n<0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Solve using logarithms or a GDC table: $n>\\frac{\\ln0.05}{\\ln0.8}\\approx13.4$.",
                working: "(0.8)^{13}=0.0550>0.05,\\ (0.8)^{14}=0.0440<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Least whole number of bounces.",
                working: "n=14",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The rebound heights $1.6,1.28,\\dots$ form a geometric series with $u_1=1.6$ and $r=0.8$; $|r|<1$ so it converges.",
                working: "|r|=0.8<1",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Apply the sum to infinity formula.",
                working: "S_\\infty=\\frac{1.6}{1-0.8}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate the total of rebound heights.",
                working: "S_\\infty=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each rebound height is travelled up and down, so double it and add the initial drop.",
                working: "d=2+2(8)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "d=18\\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.02$ m (b) $14$ bounces (c) $18$ m",
            commonErrors: [
              "Forgetting the initial $2$ m drop.",
              "Not doubling the rebound heights.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A geometric sequence has first term $4$ and common ratio $2$. Find $u_6$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$24$" },
              { id: "b", text: "$256$" },
              { id: "c", text: "$64$" },
              { id: "d", text: "$128$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term of a geometric sequence",
                statement: "$u_n=u_1r^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=6$, $u_1=4$, $r=2$.",
                working: "u_6=4\\times2^{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "u_6=128",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $128$",
            commonErrors: [
              "Using $2^6$ (power $n$) to get $256$.",
              "Giving $u_5=64$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A geometric sequence has first term $3$ and common ratio $-2$. Find $u_4$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-24$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$-12$" },
              { id: "d", text: "$24$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute.",
                working: "u_4=3(-2)^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate, keeping the sign.",
                working: "u_4=-24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-24$",
            commonErrors: ["Dropping the negative sign of $r$: giving $24$."],
          },
        },
        {
          id: "aasl-u1-geometric-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the sum to infinity of the geometric series $20+10+5+\\dots$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$30$" },
              { id: "b", text: "$60$" },
              { id: "c", text: "$40$" },
              { id: "d", text: "$80$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $r$ and confirm $|r|<1$.",
                working: "r=\\frac{10}{20}=\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute.",
                working: "S_\\infty=\\frac{20}{1-\\frac12}=40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $40$",
            commonErrors: ["Inverting $r$ to get $2$ and dividing by $-1$."],
          },
        },
        {
          id: "aasl-u1-geometric-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A geometric sequence has $u_2=12$ and $u_5=96$, with positive terms. Find (a) $r$, (b) $u_1$, (c) $S_4$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 2 },
              { label: "(b) $u_1$", answer: 6 },
              { label: "(c) $S_4$", answer: 90 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Finite sum",
                statement: "$S_n=\\frac{u_1(r^n-1)}{r-1}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{u_5}{u_2}=r^3$.",
                working: "r^3=\\frac{96}{12}=8\\Rightarrow r=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $u_2=u_1r$.",
                working: "u_1=\\frac{12}{2}=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the sum formula.",
                working: "S_4=\\frac{6(2^4-1)}{2-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_4=90",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=2$ (b) $u_1=6$ (c) $S_4=90$",
            commonErrors: [
              "Writing $r^4=8$ instead of $r^3$.",
              "Adding $6+12+24+48$ incorrectly.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the sum to infinity of $5-2.5+1.25-\\dots$ Give your answer as an exact fraction.",
          response: {
            type: "numeric",
            parts: [{ label: "$S_\\infty$", answer: 3.3333, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the (negative) common ratio.",
                working: "r=\\frac{-2.5}{5}=-\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the formula.",
                working: "S_\\infty=\\frac{5}{1+\\frac12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "S_\\infty=\\frac{10}{3}\\approx3.33",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S_\\infty=\\frac{10}{3}$",
            commonErrors: [
              "Using $1-r=1-(-\\frac12)=\\frac32$ incorrectly as $\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A geometric sequence has first term $3$ and common ratio $2$. Find the smallest value of $n$ for which $u_n>500$.",
          response: { type: "numeric", parts: [{ label: "$n$", answer: 9 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the inequality.",
                working: "3(2)^{n-1}>500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify and take logarithms (or use a GDC).",
                working: "2^{n-1}>\\frac{500}{3}\\approx166.7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check powers of $2$: $2^7=128$, $2^8=256$, so $n-1=8$.",
                working: "n=9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$n=9$",
            commonErrors: ["Using $2^n$ instead of $2^{n-1}$, giving $n=8$."],
          },
        },
        {
          id: "aasl-u1-geometric-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following geometric series has a finite sum to infinity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1-1+1-\\dots$ with $r=-1$" },
              { id: "b", text: "$5+4+3.2+\\dots$ with $r=0.8$" },
              { id: "c", text: "$3+6+12+\\dots$ with $r=2$" },
              { id: "d", text: "$7+7+7+\\dots$ with $r=1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convergent series",
                statement: "A geometric series converges exactly when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Check each common ratio against $|r|<1$.",
                working: "|0.8|<1,\\ |2|>1,\\ |-1|=1,\\ |1|=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only the first satisfies the condition.",
                working: "\\text{answer: (a)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Forgetting that $|r|=1$ also diverges."],
          },
        },
        {
          id: "aasl-u1-geometric-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A geometric series has first term $6$ and sum to infinity $15$. Find the common ratio $r$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.5$" },
              { id: "b", text: "$0.6$" },
              { id: "c", text: "$0.4$" },
              { id: "d", text: "$-0.6$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Set $\\frac{6}{1-r}=15$ and solve.",
                working: "1-r=\\frac{6}{15}=0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange.",
                working: "r=0.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $r=0.6$",
            commonErrors: [
              "Rearranging to $r=1-\\frac{u_1}{S_\\infty}$ incorrectly and giving $-0.6$.",
              "Giving $\\frac{u_1}{S_\\infty}=0.4$ as $r$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Find the sum of the first $6$ terms of the geometric series $2-6+18-54+\\dots$",
          response: {
            type: "numeric",
            parts: [{ label: "$S_6$", answer: -364 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Finite sum",
                statement: "$S_n=\\frac{u_1(r^n-1)}{r-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $u_1=2$, $r=-3$.",
                working: "S_6=\\frac{2\\left((-3)^6-1\\right)}{-3-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $(-3)^6=729$.",
                working: "=\\frac{2\\times728}{-4}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "S_6=-364",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S_6=-364$",
            commonErrors: [
              "Forgetting the negative ratio gives a negative sum.",
              "Using $(-3)^5$ instead of $(-3)^6$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A geometric series has first term $8$ and sum to infinity $32$. Find $r$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.25$" },
              { id: "b", text: "$0.75$" },
              { id: "c", text: "$-0.75$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Set $\\frac{8}{1-r}=32$.",
                working: "1-r=\\frac{8}{32}=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange.",
                working: "r=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $r=0.75$",
            commonErrors: [
              "Gives $r=0.25$ by forgetting to subtract from $1$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A ball is dropped from a height of $1.5$ m. After each bounce it rises to $70\\%$ of the height from which it fell.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the height reached after the fourth bounce, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the total distance travelled by the ball before it comes to rest.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find the number of the bounce after which the ball first rises to less than $0.05$ m.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rebound heights form a geometric sequence with $u_1=1.5$, $r=0.7$.",
                working: "h_4=1.5(0.7)^4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate to 3 s.f.",
                working: "h_4=0.36015\\approx0.360\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The rebound heights $1.05,0.735,\\dots$ form a series with $u_1=1.5\\times0.7=1.05$ and $r=0.7$; $|r|<1$ so it converges.",
                working: "u_1=1.05,\\ r=0.7",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Apply the sum to infinity.",
                working: "S_\\infty=\\frac{1.05}{1-0.7}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate the rebound total.",
                working: "S_\\infty=3.5\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each rebound is travelled up and down; add the initial drop.",
                working: "d=1.5+2(3.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Set up the inequality.",
                working: "1.5(0.7)^n<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Solve using logs or a GDC: $n>\\frac{\\ln(1/30)}{\\ln0.7}\\approx9.52$.",
                working: "(0.7)^{10}=0.0282<\\frac{0.05}{1.5}=0.0333",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Least whole number.",
                working: "n=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.360$ m (b) $8.5$ m (c) $10$",
            commonErrors: [
              "Forgetting the initial $1.5$ m drop.",
              "Starting the rebound series at $1.5$ instead of $1.05$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A geometric sequence has $u_2=18$ and $u_4=8$, with a positive common ratio.",
          parts: [
            { label: "a", prompt: "Find the common ratio $r$.", marks: 2 },
            { label: "b", prompt: "Find the first term $u_1$.", marks: 2 },
            {
              label: "c",
              prompt:
                "Show that the series converges, and find its sum to infinity.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\frac{u_4}{u_2}=r^2$.",
                working: "r^2=\\frac{8}{18}=\\frac49",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Since $r>0$, take the positive root.",
                working: "r=\\frac23",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $u_2=u_1r$.",
                working: "u_1=\\frac{18}{\\frac23}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "u_1=27",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the convergence condition and verify it.",
                working: "|r|=\\frac23<1\\ \\text{so the series converges}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Substitute into the formula.",
                working:
                  "S_\\infty=\\frac{27}{1-\\frac23}=\\frac{27}{\\frac13}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "S_\\infty=81",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $r=\\frac23$ (b) $u_1=27$ (c) $|r|<1$, $S_\\infty=81$",
            commonErrors: [
              "Taking $r=-\\frac23$ ignoring the positive-ratio condition.",
              "Using $u_1=18\\times\\frac23$ instead of dividing.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The points on the graph show the first five terms of a geometric sequence. Find $S_5$.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 90],
            series: [
              {
                kind: "points",
                points: [
                  [1, 5],
                  [2, 10],
                  [3, 20],
                  [4, 40],
                  [5, 80],
                ],
                label: "$u_n$",
              },
            ],
            caption: "The first five terms of the geometric sequence.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$80$" },
              { id: "b", text: "$155$" },
              { id: "c", text: "$160$" },
              { id: "d", text: "$310$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Finite sum",
                statement: "$S_n=\\frac{u_1(r^n-1)}{r-1}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read $u_1=5$ and find $r=\\frac{10}{5}=2$ from the graph.",
                working: "u_1=5,\\ r=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the sum formula.",
                working: "S_5=\\frac{5(2^5-1)}{2-1}=5\\times31=155",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $S_5=155$",
            commonErrors: [
              "Answering $u_5=80$ instead of the sum.",
              "Using $n=5$ in the exponent to get $5\\times(32-1)=155$ incorrectly as $160$.",
            ],
          },
        },
        {
          id: "aasl-u1-geometric-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows selected terms of a geometric sequence with positive terms. Find (a) the common ratio $r$, (b) the first term $u_1$, (c) the sum to infinity $S_\\infty$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Selected terms",
                columns: ["$n$", "$u_n$"],
                rows: [
                  ["2", "6"],
                  ["4", "1.5"],
                  ["6", "0.375"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 0.5 },
              { label: "(b) $u_1$", answer: 12 },
              { label: "(c) $S_\\infty$", answer: 24 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=u_1r^{n-1}$",
              },
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$S_\\infty=\\frac{u_1}{1-r}$, valid when $|r|<1$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The terms two steps apart differ by a factor $r^2$: $\\frac{u_4}{u_2}=\\frac{1.5}{6}=0.25$.",
                working: "r^2=0.25\\Rightarrow r=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use $u_2=u_1r$.",
                working: "u_1=\\frac{6}{0.5}=12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$|r|=0.5<1$ so the series converges; substitute.",
                working: "S_\\infty=\\frac{12}{1-0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "S_\\infty=24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=0.5$ (b) $u_1=12$ (c) $S_\\infty=24$",
            commonErrors: [
              "Taking $r=0.25$ (forgetting $r^2$).",
              "Not checking $|r|<1$ before using the sum to infinity.",
            ],
          },
        },
      ],
    },
  ],
};
