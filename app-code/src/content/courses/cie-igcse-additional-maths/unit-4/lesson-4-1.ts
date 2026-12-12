import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "ciam-u4-lesson-4-1",
  code: "4-1",
  title: "Arithmetic and Geometric Series",
  goal: "I CAN find terms and sums of arithmetic and geometric series.",
  standards: ["0606: series"],
  vocabulary: [
    {
      term: "Arithmetic series",
      definition: "Constant difference $d$ between terms.",
    },
    {
      term: "Geometric series",
      definition: "Constant ratio $r$ between terms.",
    },
    { term: "nth term", definition: "$u_n=u_1+(n-1)d$ or $u_n=u_1 r^{n-1}$." },
    {
      term: "Sum to n terms",
      definition:
        "$S_n=\\frac{n}{2}(2a+(n-1)d)$ or $S_n=\\frac{a(1-r^n)}{1-r}$.",
    },
  ],
  concepts: [
    {
      id: "ciam-u4-s1-arithmetic",
      title: "Arithmetic series",
      skill: "Use arithmetic series formulae at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Recognising the pattern",
            body: "An arithmetic series has a constant difference $d$ between consecutive terms — like 3, 7, 11, 15 where each term is 4 more than the last. Real-world examples: monthly savings of fixed amount, seats in rows increasing by a fixed number. The nth term is $u_n=a+(n-1)d$ where $a$ is the first term; notice the $(n-1)$ because the first term itself has no difference added. The sum of the first $n$ terms is $S_n=\\frac{n}{2}(a+l)=\\frac{n}{2}[2a+(n-1)d]$ — the 'average of first and last times number of terms' idea makes it intuitive.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "First terms of $5,9,13,\\dots$",
                  columns: ["$n$", "$u_n$"],
                  rows: [
                    ["1", "5"],
                    ["2", "9"],
                    ["3", "13"],
                    ["4", "17"],
                    ["5", "21"],
                    ["6", "25"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Working backwards",
            body: "Given any two pieces of information you can usually find $a$, $d$ and $n$. Two terms give two equations in $a$ and $d$; a term and a sum give equations linking $n$ as well. When solving for $n$ you often get a quadratic — reject negative or non-integer solutions since $n$ counts terms. Always check your answer by computing a couple of terms or the sum directly.",
          },
        ],
        keyFormulas: [
          { name: "nth term", statement: "$u_n=a+(n-1)d$" },
          {
            name: "Sum",
            statement: "$S_n=\\frac{n}{2}[2a+(n-1)d]=\\frac{n}{2}(a+l)$",
          },
        ],
        workedExample: {
          problem: "Find the 20th term of 5,9,13,…",
          solution:
            "Here $a=5$, $d=4$. $u_{20}=5+(20-1)\\times4=5+76=81$. Alternatively, $u_{20}=a+19d$ — the 20th term has 19 gaps from the first. Check: $u_1=5$, $u_2=9$, ..., $u_{20}=5+19(4)=81$ ✓.",
          figure: {
            kind: "graph",
            x: [0, 6],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [1, 5],
                  [2, 9],
                  [3, 13],
                  [4, 17],
                  [5, 21],
                ],
                label: "terms",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 4,
                  b: 1,
                  c: 0,
                },
                label: "$u_n=4n+1$",
              },
            ],
            caption: "Constant difference $d=4$ gives a straight-line graph.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u4-s1-ar-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows the first five terms of an arithmetic sequence plotted against $n$; they lie on the line $u_n=4n+1$. Find the 10th term.",
          figure: {
            kind: "graph",
            x: [0, 6],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [1, 5],
                  [2, 9],
                  [3, 13],
                  [4, 17],
                  [5, 21],
                ],
                label: "terms",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 4,
                  b: 1,
                  c: 0,
                },
                label: "$u_n=4n+1$",
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "u₁₀", answer: 41 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=a+(n-1)d$; here $a=5$, $d=4$.",
              },
            ],
            steps: [
              {
                reasoning: "Read $a=5$ and $d=4$ from the graph.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$u_{10}=5+9\\times4=41$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "41",
            commonErrors: [
              "Using $u_{10}=5+10\\times4=45$ — off-by-one in the formula.",
            ],
          },
        },
        {
          id: "ciam-u4-s1-ar-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 10th term of 2,5,8,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "30" },
              { id: "b", text: "26" },
              { id: "c", text: "29" },
              { id: "d", text: "32" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$a+(n-1)d$." },
            ],
            steps: [
              {
                reasoning: "$u_{10}=2+9\\times3=29$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "29",
          },
        },
        {
          id: "ciam-u4-s1-ar-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the sum of the first 15 terms of 4,7,10,…",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_n$ formula." },
            ],
            steps: [
              {
                reasoning:
                  "$a=4$, $d=3$; $S_{15}=\\frac{15}{2}[8+14\\times3]=\\frac{15}{2}\\times50=375$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 375.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "375",
          },
        },
        {
          id: "ciam-u4-s1-ar-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "In an arithmetic series, $a=2$, $d=3$, $S_n=77$. Find $n$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solve for n",
                statement: "Quadratic in n.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$77=\\frac{n}{2}[4+3(n-1)]=\\frac{n}{2}(3n+1)$ → $3n^2+n-154=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$(3n+? )$: try $n=7$: $147+7-154=0$ ✓ → $n=7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $S_7=\\frac72[4+18]=\\frac72\\times22=77$. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$n=7$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "The 5th term of an arithmetic series is 17 and the 12th term is 38. Find the first term and common difference.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simultaneous",
                statement: "Two equations.",
              },
            ],
            steps: [
              { reasoning: "$a+4d=17$; $a+11d=38$.", marks: 1, markCode: "M" },
              {
                reasoning: "Subtract: $7d=21$ → $d=3$; then $a=17-12=5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Verify: $u_5=5+12=17$ ✓, $u_{12}=5+33=38$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $a=5$, $d=3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a=5$, $d=3$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 15th term of 7,11,15,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "63" },
              { id: "b", text: "60" },
              { id: "c", text: "67" },
              { id: "d", text: "59" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$a+(n-1)d$." },
            ],
            steps: [
              {
                reasoning: "$u_{15}=7+14\\times4=63$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "63",
          },
        },
        {
          id: "ciam-u4-s1-ar-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the sum of the first 20 terms of 3,7,11,…",
          response: { type: "numeric", parts: [{ label: "a", answer: 820 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_n$ formula." },
            ],
            steps: [
              {
                reasoning:
                  "$a=3$, $d=4$; $S_{20}=10[6+19\\times4]=10\\times82=820$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 820.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "820",
          },
        },
        {
          id: "ciam-u4-s1-ar-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "In an arithmetic series, $u_3=10$ and $u_7=22$. Find $a$ and $d$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simultaneous",
                statement: "Solve for $a,d$.",
              },
            ],
            steps: [
              {
                reasoning: "$a+2d=10$, $a+6d=22$ → $4d=12$ → $d=3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$a=10-6=4$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $a=4$, $d=3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a=4$, $d=3$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The sum of the first 10 terms of 5,9,13,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "250" },
              { id: "b", text: "230" },
              { id: "c", text: "200" },
              { id: "d", text: "180" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_{10}$." },
            ],
            steps: [
              {
                reasoning: "$S_{10}=5[10+9\\times4]=5\\times46=230$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "230",
          },
        },
        {
          id: "ciam-u4-s1-ar-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the 20th term of 1,-2,-5,…",
          response: { type: "numeric", parts: [{ label: "a", answer: -56 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$a+(n-1)d$." },
            ],
            steps: [
              {
                reasoning: "$d=-3$; $u_{20}=1+19(-3)=1-57=-56$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -56.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-56",
          },
        },
        {
          id: "ciam-u4-s1-ar-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find $n$ if $a=3$, $d=2$ and $S_n=120$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solve for n",
                statement: "Quadratic.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{n}{2}[6+2(n-1)]=120$ → $n(n+2)=120$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$n^2+2n-120=0$ → $(n+12)(n-10)=0$ → $n=10$ (reject $-12$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $S_{10}=5[6+18]=120$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $n=10$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$n=10$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which sequence is arithmetic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2,6,18,54" },
              { id: "b", text: "5,5,5,5" },
              { id: "c", text: "1,4,9,16" },
              { id: "d", text: "4,8,12,16" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Arithmetic",
                statement: "Constant difference.",
              },
            ],
            steps: [
              { reasoning: "Constant difference 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4,8,12,16",
          },
        },
        {
          id: "ciam-u4-s1-ar-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the sum of the first 100 terms of 2,4,6,…",
          response: { type: "numeric", parts: [{ label: "a", answer: 10100 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_{100}$." },
            ],
            steps: [
              {
                reasoning:
                  "$a=2$, $d=2$; $S_{100}=50[4+99\\times2]=50\\times202=10100$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 10100.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10100",
          },
        },
        {
          id: "ciam-u4-s1-ar-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $a$ and $d$ if $u_2=7$ and $u_5=19$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simultaneous",
                statement: "Solve for $a,d$.",
              },
            ],
            steps: [
              {
                reasoning: "$a+d=7$, $a+4d=19$ → $3d=12$ → $d=4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$a=7-4=3$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $a=3$, $d=4$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a=3$, $d=4$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The sum of the first $n$ terms can also be written as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{a(1-r^n)}{1-r}$" },
              { id: "b", text: "$\\frac{n}{2}(a+l)$" },
              { id: "c", text: "$ar^{n-1}$" },
              { id: "d", text: "$n(a+l)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "Average times count.",
              },
            ],
            steps: [
              {
                reasoning: "$S_n=\\frac{n}{2}(a+l)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{n}{2}(a+l)$",
          },
        },
        {
          id: "ciam-u4-s1-ar-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "If $u_5=23$ and $d=4$, find the first term $a$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 7 }] },
          markscheme: {
            principles: [
              { kind: "technique", name: "nth term", statement: "Rearrange." },
            ],
            steps: [
              {
                reasoning: "$23=a+4\\times4$ → $a=23-16=7$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 7.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "ciam-u4-s1-ar-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find the sum of the first 10 positive even numbers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Model series", statement: "2,4,6,…" },
            ],
            steps: [
              {
                reasoning: "$a=2$, $d=2$, $n=10$, $l=20$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$S_{10}=5(2+20)=110$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 110.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "110",
          },
        },
      ],
    },
    {
      id: "ciam-u4-s1-geometric",
      title: "Geometric series",
      skill: "Use geometric series formulae at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Constant ratio",
            body: "A geometric series multiplies by a constant ratio $r$ each term — like 2, 6, 18, 54 where each term is 3 times the last. Compound interest, population growth and radioactive decay are all geometric. The nth term is $u_n=ar^{n-1}$ (exponent $n-1$ for the same reason as arithmetic). The sum formula $S_n=\\frac{a(r^n-1)}{r-1}$ works for $r\\neq1$; it is derived by multiplying $S_n$ by $r$ and subtracting, which collapses everything except the end terms.",
            figure: {
              kind: "graph",
              x: [0, 6],
              y: [0, 110],
              series: [
                {
                  kind: "fn",
                  fn: {
                    name: "exp",
                    a: 1.5,
                    b: 0.6931471805599453,
                    c: 0,
                  },
                  label: "$u_n=1.5\\times 2^n$",
                },
              ],
              caption:
                "Geometric growth $3,6,12,\\dots$ plotted against $n$ is exponential.",
            },
          },
          {
            heading: "Sum to infinity",
            body: "When $|r|<1$ the terms shrink towards zero and the sum approaches a finite limit: $S_\\infty=\\frac{a}{1-r}$. This only converges for $|r|<1$ — for $|r|\\geq1$ the series diverges. To find a term given the sum to infinity, use $u_n=S_\\infty-S_{n-1}$ or set up $S_n$ expressions directly.",
          },
        ],
        keyFormulas: [
          { name: "nth term", statement: "$u_n=ar^{n-1}$" },
          {
            name: "Sum",
            statement:
              "$S_n=\\frac{a(r^n-1)}{r-1}$; $S_\\infty=\\frac{a}{1-r}$ for $|r|<1$",
          },
        ],
        workedExample: {
          problem: "Find sum of first 6 terms of 3,6,12,…",
          solution:
            "$a=3$, $r=2$. $S_6=\\frac{3(2^6-1)}{2-1}=3\\times63=189$. Check by listing: 3+6+12+24+48+96=189 ✓.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "First terms of $3,6,12,\\dots$",
                columns: ["$n$", "$u_n$", "$u_{n+1}/u_n$"],
                rows: [
                  ["1", "3", "2"],
                  ["2", "6", "2"],
                  ["3", "12", "2"],
                  ["4", "24", "2"],
                  ["5", "48", "2"],
                ],
                strongRows: [4],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "ciam-u4-s1-ge-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the first four terms of a geometric sequence. Find the 6th term.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Geometric sequence",
                columns: ["$n$", "$u_n$", "ratio $u_{n+1}/u_n$"],
                rows: [
                  ["1", "2", "3"],
                  ["2", "6", "3"],
                  ["3", "18", "3"],
                  ["4", "54", "3"],
                ],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "u₆", answer: 486 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "$u_n=ar^{n-1}$ with $a=2$, $r=3$.",
              },
            ],
            steps: [
              {
                reasoning: "Read $a=2$ and common ratio $r=3$ from the table.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$u_6=2\\times3^5=2\\times243=486$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "486",
            commonErrors: [
              "Computing $2\\times3^6=1458$ — using $n$ instead of $n-1$.",
            ],
          },
        },
        {
          id: "ciam-u4-s1-ge-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The common ratio of 5,15,45,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac13$" },
              { id: "b", text: "10" },
              { id: "c", text: "3" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Ratio", statement: "Term-to-term." },
            ],
            steps: [{ reasoning: "$r=15/5=3$.", marks: 1, markCode: "A" }],
            finalAnswer: "3",
          },
        },
        {
          id: "ciam-u4-s1-ge-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the 6th term of 4,12,36,…",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$ar^{n-1}$." },
            ],
            steps: [
              {
                reasoning: "$a=4$, $r=3$; $u_6=4\\times3^5=4\\times243=972$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 972.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "972",
          },
        },
        {
          id: "ciam-u4-s1-ge-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the sum of the first 8 terms of 2,6,18,…",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_n$ formula." },
            ],
            steps: [
              {
                reasoning:
                  "$a=2$, $r=3$; $S_8=\\frac{2(1-3^8)}{1-3}=\\frac{2(1-6561)}{-2}=6560$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 6560.", marks: 1, markCode: "M" },
              {
                reasoning: "Alternative form: $\\frac{a(r^n-1)}{r-1}$. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6560",
          },
        },
        {
          id: "ciam-u4-s1-ge-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "In a geometric series, $u_3=12$ and $u_6=96$. Find $a$ and $r$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simultaneous",
                statement: "Ratio of terms.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{u_6}{u_3}=r^3=\\frac{96}{12}=8$ → $r=2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$u_3=ar^2=4a=12$ → $a=3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Verify: $u_6=3\\times32=96$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $a=3$, $r=2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a=3$, $r=2$",
          },
        },
        {
          id: "ciam-u4-s1-ge-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The common ratio of 81,27,9,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "-3" },
              { id: "b", text: "3" },
              { id: "c", text: "27" },
              { id: "d", text: "$\\frac13$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Ratio", statement: "Term-to-term." },
            ],
            steps: [
              { reasoning: "$r=27/81=\\frac13$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac13$",
          },
        },
        {
          id: "ciam-u4-s1-ge-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the 7th term of 5,10,20,…",
          response: { type: "numeric", parts: [{ label: "a", answer: 320 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$ar^{n-1}$." },
            ],
            steps: [
              {
                reasoning: "$a=5$, $r=2$; $u_7=5\\times2^6=320$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 320.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "320",
          },
        },
        {
          id: "ciam-u4-s1-ge-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Find the sum of the first 5 terms of 1,-2,4,-8,16.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum",
                statement: "$S_n$ with negative $r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$a=1$, $r=-2$; $S_5=\\frac{1(1-(-2)^5)}{1-(-2)}=\\frac{33}{3}=11$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check by listing: $1-2+4-8+16=11$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 11.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "11",
          },
        },
        {
          id: "ciam-u4-s1-ge-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The sum to infinity of 12,6,3,… is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "24" },
              { id: "b", text: "18" },
              { id: "c", text: "36" },
              { id: "d", text: "12" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$a/(1-r)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=\\frac12$; $S_\\infty=\\frac{12}{1-\\frac12}=24$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24",
          },
        },
        {
          id: "ciam-u4-s1-ge-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the 8th term of 3,-6,12,…",
          response: { type: "numeric", parts: [{ label: "a", answer: -384 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "$ar^{n-1}$." },
            ],
            steps: [
              {
                reasoning: "$a=3$, $r=-2$; $u_8=3(-2)^7=-384$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -384.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-384",
          },
        },
        {
          id: "ciam-u4-s1-ge-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the sum of the first 10 terms of 5,10,20,…",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Sum", statement: "$S_{10}$." },
            ],
            steps: [
              {
                reasoning:
                  "$a=5$, $r=2$; $S_{10}=5(2^{10}-1)=5\\times1023=5115$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check magnitude by listing first terms grows fast. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 5115.", marks: 1, markCode: "M" },
              { reasoning: "Final answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5115",
          },
        },
        {
          id: "ciam-u4-s1-ge-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which sequence is geometric?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1,4,9,16" },
              { id: "b", text: "5,10,20,25" },
              { id: "c", text: "2,6,18,54" },
              { id: "d", text: "3,6,9,12" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Geometric",
                statement: "Constant ratio.",
              },
            ],
            steps: [
              { reasoning: "Ratio 3 throughout.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2,6,18,54",
          },
        },
        {
          id: "ciam-u4-s1-ge-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the sum to infinity of 8,-4,2,…",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5.333, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$a/(1-r)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=-\\frac12$; $S_\\infty=\\frac{8}{1+\\frac12}=\\frac{16}{3}\\approx5.333$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\frac{16}{3}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{16}{3}$",
          },
        },
        {
          id: "ciam-u4-s1-ge-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "In a geometric series with positive ratio, $u_2=6$ and $u_4=54$. Find $r$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio of terms",
                statement: "$u_4/u_2=r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r^2=\\frac{u_4}{u_2}=\\frac{54}{6}=9$ → $r=\\pm3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Positive ratio → $r=3$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $r=3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$r=3$",
          },
        },
        {
          id: "ciam-u4-s1-ge-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The nth term of a geometric series is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$ar^{n-1}$" },
              { id: "b", text: "$\\frac{a(1-r^n)}{1-r}$" },
              { id: "c", text: "$a r^n$" },
              { id: "d", text: "$a+(n-1)d$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "nth term", statement: "Standard." },
            ],
            steps: [{ reasoning: "$u_n=ar^{n-1}$.", marks: 1, markCode: "A" }],
            finalAnswer: "$ar^{n-1}$",
          },
        },
        {
          id: "ciam-u4-s1-ge-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the sum of the first 4 terms of 7,14,28,…",
          response: { type: "numeric", parts: [{ label: "a", answer: 105 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sum by listing",
                statement: "Four terms.",
              },
            ],
            steps: [
              { reasoning: "$7+14+28+56=105$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 105.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "105",
          },
        },
        {
          id: "ciam-u4-s1-ge-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find the sum to infinity of 5,2,0.8,…",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum to infinity",
                statement: "$a/(1-r)$.",
              },
            ],
            steps: [
              { reasoning: "$r=\\frac{2}{5}=0.4$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$S_\\infty=\\frac{5}{1-0.4}=\\frac{5}{0.6}=\\frac{25}{3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\frac{25}{3}$ (≈8.33).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{25}{3}$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u4-s1-series-notes",
      title: "Series — notes",
      summary: "Arithmetic and geometric formulae.",
      sections: [
        {
          heading: "Arithmetic",
          body: "$u_n=a+(n-1)d$; $S_n=\\frac{n}{2}[2a+(n-1)d]$.",
        },
        {
          heading: "Geometric",
          body: "$u_n=ar^{n-1}$; $S_n=\\frac{a(r^n-1)}{r-1}$ ($r\\neq1$).",
        },
      ],
    },
  ],
};
