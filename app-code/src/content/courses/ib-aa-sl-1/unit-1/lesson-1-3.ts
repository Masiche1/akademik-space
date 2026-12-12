import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "aasl-u1-lesson-1-3",
  code: "1-3",
  title: "Binomial Theorem and Proof",
  goal: "I CAN expand binomials, find specific terms, construct simple deductive proofs, and work with standard form and percentage error.",
  standards: ["SL 1.1", "SL 1.6", "SL 1.9"],
  vocabulary: [
    {
      term: "Binomial coefficient",
      definition:
        "The number $\\binom nr=\\frac{n!}{r!(n-r)!}$ of ways to choose $r$ items from $n$.",
    },
    {
      term: "Binomial theorem",
      definition:
        "$(a+b)^n=\\sum_{r=0}^{n}\\binom nr a^{n-r}b^r$ for a non-negative integer $n$.",
    },
    {
      term: "General term",
      definition:
        "The term $T_{r+1}=\\binom nr a^{n-r}b^r$ in the expansion of $(a+b)^n$.",
    },
    {
      term: "Proof",
      definition:
        "A logical argument, starting from known facts, showing a statement is true in every case.",
    },
    {
      term: "Standard form",
      definition:
        "A number written as $a\\times10^k$ with $1\\le a<10$ and $k\\in\\mathbb Z$.",
    },
    {
      term: "Percentage error",
      definition:
        "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$, where $v_A$ is the approximate and $v_E$ the exact value.",
    },
  ],
  concepts: [
    {
      id: "aasl-u1-binomial",
      title: "Binomial expansion and specific terms",
      skill:
        "Use $\\binom nr$ and the general term to expand $(a+b)^n$ and find particular coefficients.",
      lesson: {
        sections: [
          {
            heading: "The expansion",
            body: "$(a+b)^n=a^n+\\binom n1a^{n-1}b+\\binom n2a^{n-2}b^2+\\dots+b^n$. The coefficients are the entries of row $n$ of Pascal's triangle. Treat $a$ and $b$ as whole terms: in $(3x-2)^4$, take $a=3x$ and $b=-2$, and apply the power to the coefficient too.",
          },
          {
            heading: "Finding a specific term",
            body: "The general term is $\\binom nr a^{n-r}b^r$. To find the coefficient of $x^k$, write the power of $x$ in the general term and choose $r$ so it equals $k$. For terms such as $\\left(x+\\frac2x\\right)^6$, the power of $x$ is $6-2r$, so the constant term has $r=3$.",
          },
        ],
        keyFormulas: [
          {
            name: "General term",
            statement:
              "$\\binom nr a^{n-r}b^r,\\quad \\binom nr=\\frac{n!}{r!(n-r)!}$",
          },
        ],
        workedExample: {
          problem: "Find the coefficient of $x^2$ in $(1+2x)^4$.",
          solution:
            "$r=2$: $\\binom42(2x)^2=6\\times4x^2=24x^2$. The coefficient is $24$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Coefficients in $(1+x)^4$",
                columns: ["$r$", "Coefficient of $x^r$"],
                rows: [
                  ["0", "1"],
                  ["1", "4"],
                  ["2", "6"],
                  ["3", "4"],
                  ["4", "1"],
                ],
              },
            ],
            caption:
              "The coefficient of $x^2$ in $(1+2x)^4$ is $6\\times2^2=24$.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u1-binomial-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the coefficient of $x^2$ in the expansion of $(1+x)^5$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$5$" },
              { id: "d", text: "$20$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "General term $\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning: "Take $r=2$ in the general term.",
                working: "\\binom52(1)^3x^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\binom52=\\frac{5\\times4}{2}$.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $10$",
            commonErrors: [
              "Using $\\binom51=5$ or $5\\times4=20$ without dividing by $2!$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coefficient of $x^3$ in the expansion of $(2+x)^5$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 40 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The $x^3$ term has $b=x$, $r=3$, $a=2$ to power $2$.",
                working: "\\binom53 2^2x^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate each factor.",
                working: "10\\times4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply.",
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$",
            commonErrors: ["Using $2^3$ instead of $2^{5-3}=2^2$."],
          },
        },
        {
          id: "aasl-u1-binomial-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Find the term independent of $x$ (the constant term) in the expansion of $\\left(x+\\frac2x\\right)^6$.",
          response: {
            type: "numeric",
            parts: [{ label: "Constant term", answer: 160 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "General term",
                statement: "$T_{r+1}=\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning: "Write the general term.",
                working:
                  "\\binom6r x^{6-r}\\left(\\frac2x\\right)^r=\\binom6r2^rx^{6-2r}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The constant term needs power $0$.",
                working: "6-2r=0\\Rightarrow r=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $r=3$.",
                working: "\\binom63 2^3=20\\times8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$160$",
            commonErrors: [
              "Forgetting to raise $2$ to the power $r$.",
              "Setting $6-r=0$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q4",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 9,
          stem: "Consider the expansion of $(1+kx)^6$, where $k>0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the first three terms of the expansion in ascending powers of $x$, in terms of $k$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "The coefficient of $x^2$ is $135$. Show that $k=3$.",
              marks: 2,
            },
            { label: "c", prompt: "Find the coefficient of $x^3$.", marks: 2 },
            {
              label: "d",
              prompt:
                "Hence find the coefficient of $x^3$ in the expansion of $(2-x)(1+kx)^6$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$(1+y)^6=1+6y+15y^2+20y^3+\\dots$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use $\\binom60=1$, $\\binom61=6$, $\\binom62=15$.",
                working: "1+6kx+15k^2x^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All three terms correct.",
                working: "1+6kx+15k^2x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Equate the coefficient to $135$.",
                working: "15k^2=135\\Rightarrow k^2=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Since $k>0$ (AG).",
                working: "k=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $\\binom63=20$ and $k^3=27$.",
                working: "20k^3=20\\times27",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "540",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$x^3$ arises from $2\\times(x^3\\text{ term})$ and $(-x)\\times(x^2\\text{ term})$.",
                working: "2(540)+(-1)(135)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate each product.",
                working: "1080-135",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Final value.",
                working: "945",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1+6kx+15k^2x^2$ (b) shown (c) $540$ (d) $945$",
            commonErrors: [
              "Using only $2\\times540$ and missing the second contribution.",
              "Giving $k=\\pm3$ ignoring $k>0$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the coefficient of $x$ in the expansion of $(1+x)^7$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$21$" },
              { id: "d", text: "$\\binom71=7!$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "General term $\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning: "The $x$ term has $r=1$.",
                working: "\\binom71(1)^6x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\binom71=7$.",
                working: "7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $7$",
            commonErrors: ["Using $\\binom72=21$."],
          },
        },
        {
          id: "aasl-u1-binomial-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the coefficient of $x^2$ in the expansion of $(2x+3)^4$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$216$" },
              { id: "b", text: "$96$" },
              { id: "c", text: "$144$" },
              { id: "d", text: "$54$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Take $a=2x$, $b=3$; the $x^2$ term needs $(2x)^2$, so $r=2$ and $a$-power $=2$.",
                working: "\\binom42(2x)^2(3)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "6\\times4x^2\\times9=216x^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $216$",
            commonErrors: [
              "Using $2^4$ instead of $(2x)^2(3)^2$ correctly, or forgetting to raise $3$ to the power $r$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the term independent of $x$ in the expansion of $\\left(x+\\frac1x\\right)^4$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$6$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "General term",
                statement: "$T_{r+1}=\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning:
                  "General term: $x^{4-r}(\\frac1x)^r=x^{4-2r}$; need $4-2r=0$, so $r=2$.",
                working: "r=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\binom42=6$.",
                working: "\\binom42=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $6$",
            commonErrors: ["Setting $4-r=0$ instead of $4-2r=0$."],
          },
        },
        {
          id: "aasl-u1-binomial-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coefficient of $x^3$ in the expansion of $(1+2x)^5$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 80 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The $x^3$ term has $r=3$, so $(2x)^3$ contributes $2^3$.",
                working: "\\binom53(2x)^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the binomial coefficient and power.",
                working: "10\\times8x^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply.",
                working: "80x^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$",
            commonErrors: [
              "Using $2^5$ or forgetting to raise $2$ to the power $r$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coefficient of $x^2$ in the expansion of $(3-x)^6$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 1215 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$ with $a=3$, $b=-x$",
              },
            ],
            steps: [
              {
                reasoning: "The $x^2$ term has $r=2$.",
                working: "\\binom62(3)^{4}(-x)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the coefficient factors.",
                working: "15\\times81\\times1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply; note $(-x)^2=+x^2$.",
                working: "1215",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1215$",
            commonErrors: [
              "Giving $-1215$ by mishandling the sign of $(-x)^2$.",
              "Using $3^2$ instead of $3^{6-2}=3^4$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coefficient of $x^3$ in the expansion of $(2+x)^4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning: "The $x^3$ term has $r=3$, $a=2$ to power $1$.",
                working: "\\binom43(2)^{1}x^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\binom43=4$.",
                working: "4\\times2",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Multiply.", working: "8", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$8$",
            commonErrors: [
              "Using $2^3$ instead of $2^{4-3}=2$.",
              "Using $\\binom44=1$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Find the term independent of $x$ in the expansion of $\\left(2x+\\frac{1}{x^2}\\right)^6$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$480$" },
              { id: "b", text: "$240$" },
              { id: "c", text: "$15$" },
              { id: "d", text: "$60$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "General term",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning:
                  "General term: $(2x)^{6-r}(\\frac{1}{x^2})^r=2^{6-r}x^{6-3r}$; need $6-3r=0$, so $r=2$.",
                working: "r=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\binom62\\times2^{4}=15\\times16=240",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $240$",
            commonErrors: [
              "Setting $6-2r=0$ to get $r=3$, giving $\\binom63\\times2^3=160$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the coefficient of $x^4$ in the expansion of $(x^2+1)^5$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20$" },
              { id: "b", text: "$40$" },
              { id: "c", text: "$10$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "General term",
                statement: "Power of $x$ is $2(5-r)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The general term is $\\binom5r(x^2)^{5-r}=\\binom5rx^{10-2r}$; need $10-2r=4$, so $r=3$.",
                working: "r=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\binom53=10$.",
                working: "\\binom53=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $10$",
            commonErrors: [
              "Setting $10-r=4$ or using the wrong binomial index.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coefficient of $x$ in the expansion of $(3+2x)^4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 216 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                reasoning: "The $x$ term has $r=1$.",
                working: "\\binom41(3)^{3}(2x)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the factors.",
                working: "4\\times27\\times2x",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply.",
                working: "216x",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$216$",
            commonErrors: ["Using $3^1$ instead of $3^{4-1}=3^3$."],
          },
        },
        {
          id: "aasl-u1-binomial-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Consider the expansion of $(2x-3)^5$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the general term of the expansion.",
              marks: 2,
            },
            { label: "b", prompt: "Find the coefficient of $x^3$.", marks: 2 },
            {
              label: "c",
              prompt: "Find the term independent of $x$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$\\binom nr a^{n-r}b^r$ with $a=2x$, $b=-3$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Identify $a=2x$ and $b=-3$.",
                working: "T_{r+1}=\\binom5r(2x)^{5-r}(-3)^r",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All parts correct including the sign.",
                working: "T_{r+1}=\\binom5r2^{5-r}(-3)^rx^{5-r}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The $x^3$ term needs $5-r=3$, so $r=2$.",
                working: "r=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working:
                  "\\binom52\\times2^3\\times(-3)^2=10\\times8\\times9=720",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "The constant term needs $5-r=0$, so $r=5$.",
                working: "r=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "(-3)^5=-243",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $T_{r+1}=\\binom5r2^{5-r}(-3)^rx^{5-r}$ (b) $720x^3$ (c) $-243$",
            commonErrors: [
              "Dropping the sign of $(-3)^r$.",
              "Using $r=3$ for the $x^3$ term.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Consider the expansion of $(1+kx)^7$, where $k>0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the first three terms of the expansion in ascending powers of $x$, in terms of $k$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "The coefficient of $x^2$ is $189$. Show that $k=3$.",
              marks: 2,
            },
            { label: "c", prompt: "Find the coefficient of $x^3$.", marks: 2 },
            {
              label: "d",
              prompt:
                "Hence find the coefficient of $x^3$ in the expansion of $(x-1)(1+kx)^7$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "$(1+y)^7=1+7y+21y^2+35y^3+\\dots$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use $\\binom70=1$, $\\binom71=7$, $\\binom72=21$.",
                working: "1+7kx+21k^2x^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All three terms correct.",
                working: "1+7kx+21k^2x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Equate the coefficient of $x^2$.",
                working: "21k^2=189\\Rightarrow k^2=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Since $k>0$ (AG).",
                working: "k=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $\\binom73=35$ and $k^3=27$.",
                working: "35k^3=35\\times27",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "945",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$x^3$ arises from $x\\times(x^2\\text{ term})$ and $(-1)\\times(x^3\\text{ term})$.",
                working: "1(189)+(-1)(945)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate each product.",
                working: "189-945",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Final value.",
                working: "-756",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1+7kx+21k^2x^2$ (b) shown (c) $945$ (d) $-756$",
            commonErrors: [
              "Forgetting the $(-1)$ contribution in (d).",
              "Using $\\binom73=21$ instead of $35$.",
            ],
          },
        },
        {
          id: "aasl-u1-binomial-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Consider the expansion of $\\left(x+\\frac{2}{x}\\right)^5$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the general term of the expansion.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the value of $r$ for which the term is independent of $x$, and state whether such a term exists.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Hence find the coefficient of the $x$ term.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "General term",
                statement: "$T_{r+1}=\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Identify $a=x$ and $b=\\frac2x$.",
                working: "T_{r+1}=\\binom5r x^{5-r}\\left(\\frac2x\\right)^r",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify to $\\binom5r2^rx^{5-2r}$.",
                working: "T_{r+1}=\\binom5r2^rx^{5-2r}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set the power of $x$ to zero.",
                working: "5-2r=0\\Rightarrow r=2.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "No integer $r$ satisfies this, so there is no constant term.",
                working: "r\\notin\\mathbb Z",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "The $x$ term needs $5-2r=1$, so $r=2$.",
                working: "5-2r=1\\Rightarrow r=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate $\\binom52\\times2^2$.",
                working: "10\\times4=40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\binom5r2^rx^{5-2r}$ (b) $r=2.5$, so no constant term exists (c) $40x$",
            commonErrors: [
              "Forcing $r=2$ or $r=3$ for the constant term and reporting a wrong coefficient.",
            ],
            examinerNote:
              "This question tests recognition that a constant term need not exist; a correct 'no solution' earns full marks.",
          },
        },
        {
          id: "aasl-u1-binomial-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The table shows the coefficients in the expansion of $(1+x)^6$. Use the table to write down the coefficient of $x^3$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Coefficients in $(1+x)^6$",
                columns: ["$r$", "Coefficient of $x^r$"],
                rows: [
                  ["0", "1"],
                  ["1", "6"],
                  ["2", "15"],
                  ["3", "20"],
                  ["4", "15"],
                  ["5", "6"],
                  ["6", "1"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$15$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$20$" },
              { id: "d", text: "$10$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement:
                  "The coefficient of $x^r$ in $(1+x)^n$ is $\\binom nr$.",
              },
            ],
            steps: [
              {
                reasoning: "Read the row $r=3$ from the table: $\\binom63=20$.",
                working: "\\binom63=20",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $20$",
            commonErrors: ["Reading row $r=4$ (also $15$) instead of $r=3$."],
          },
        },
        {
          id: "aasl-u1-binomial-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the coefficients in the expansion of $(1+x)^6$. (a) Write down the coefficient of $x^4$. (b) Find the coefficient of $x^2$ in the expansion of $(1+2x)^6$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Coefficients in $(1+x)^6$",
                columns: ["$r$", "Coefficient of $x^r$"],
                rows: [
                  ["0", "1"],
                  ["1", "6"],
                  ["2", "15"],
                  ["3", "20"],
                  ["4", "15"],
                  ["5", "6"],
                  ["6", "1"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Coefficient", answer: 15 },
              { label: "(b) Coefficient", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Binomial theorem",
                statement: "General term $\\binom nr a^{n-r}b^r$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Read the row $r=4$ from the table.",
                working: "\\binom64=15",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "For $(1+2x)^6$ the $x^2$ term has $r=2$: $\\binom62(2x)^2$.",
                working: "15\\times4x^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate the coefficient.",
                working: "60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $15$ (b) $60$",
            commonErrors: ["In (b) forgetting to square the $2$, giving $30$."],
          },
        },
      ],
    },
    {
      id: "aasl-u1-proof-approx",
      title: "Simple proof, standard form and approximation",
      skill:
        "Prove identities from LHS to RHS, divisibility results, and use standard form and percentage error.",
      lesson: {
        sections: [
          {
            heading: "Deductive proof",
            body: "To prove an identity, start with one side (usually the more complicated) and transform it using valid algebra until it equals the other side; do not work on both sides at once. For divisibility results, express general integers algebraically: an even number is $2n$, an odd number $2n+1$, and consecutive integers $n,\\ n+1$. State the conclusion clearly. A single example is never a proof.",
          },
          {
            heading: "Standard form and error",
            body: "Numbers in standard form $a\\times10^k$ are multiplied by multiplying the $a$ parts and adding the $k$ parts. Always renormalise so $1\\le a<10$. The percentage error of an approximation is $\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Standard form conversions",
                  columns: ["Number", "Standard form"],
                  rows: [
                    ["62\\,000", "$6.2\\times10^{4}$"],
                    ["0.008", "$8\\times10^{-3}$"],
                    ["540", "$5.4\\times10^{2}$"],
                    ["0.00062", "$6.2\\times10^{-4}$"],
                  ],
                },
              ],
              caption:
                "The exponent counts how many places the decimal point moves; it is negative for numbers less than $1$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Percentage error",
            statement:
              "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$",
          },
          {
            name: "Standard form",
            statement: "$a\\times10^k,\\ 1\\le a<10,\\ k\\in\\mathbb Z$",
          },
        ],
        workedExample: {
          problem: "Prove that the sum of two consecutive integers is odd.",
          solution:
            "Let the integers be $n$ and $n+1$. Their sum is $2n+1$, which is odd for every integer $n$. Hence proved.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Testing a few cases is not a proof",
                columns: ["$n$", "$n+(n+1)$", "Odd?"],
                rows: [
                  ["1", "3", "Yes"],
                  ["2", "5", "Yes"],
                  ["3", "7", "Yes"],
                  ["4", "9", "Yes"],
                ],
              },
            ],
            caption:
              "The table supports the claim for four values of $n$, but only the algebraic argument $2n+1$ proves it for every integer $n$.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u1-proof-approx-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Write $0.00045$ in the form $a\\times10^k$, where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4.5\\times10^{4}$" },
              { id: "b", text: "$4.5\\times10^{-4}$" },
              { id: "c", text: "$4.5\\times10^{-3}$" },
              { id: "d", text: "$45\\times10^{-5}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard form",
                statement: "$a\\times10^k$ with $1\\le a<10$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Move the decimal point $4$ places right to get $4.5$, so the exponent is $-4$.",
                working: "4.5\\times10^{-4}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $4.5\\times10^{-4}$",
            commonErrors: [
              "Counting only three places.",
              "Giving $45\\times10^{-5}$, where $a\\ge10$.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\dfrac{6\\times10^{8}}{2\\times10^{-3}}$, giving your answer in the form $a\\times10^k$, where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 3 },
              { label: "$k$", answer: 11 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Laws of exponents",
                statement: "$\\frac{10^m}{10^n}=10^{m-n}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the coefficients.",
                working: "\\frac62=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the exponents.",
                working: "10^{8-(-3)}=10^{11}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combine.",
                working: "3\\times10^{11}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3\\times10^{11}$",
            commonErrors: ["Computing $8-3=5$ instead of $8-(-3)=11$."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Prove that $(2n+1)^2-1$ is divisible by $8$ for every integer $n$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Consecutive integers",
                statement: "The product of two consecutive integers is even.",
              },
            ],
            steps: [
              {
                reasoning: "Expand the square.",
                working: "(2n+1)^2-1=4n^2+4n+1-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factorise.",
                working: "=4n(n+1)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$n$ and $n+1$ are consecutive, so one is even and $n(n+1)=2m$ for some integer $m$.",
                working: "n(n+1)=2m",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Substitute and conclude.",
                working: "4n(n+1)=8m",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$(2n+1)^2-1=8m$, so it is divisible by $8$. Proved.",
            commonErrors: [
              "Testing a few values of $n$, which is not a proof.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The mass of the Earth is $5.97\\times10^{24}$ kg and the mass of the Sun is $1.99\\times10^{30}$ kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the ratio $\\frac{\\text{mass of Sun}}{\\text{mass of Earth}}$, giving your answer in the form $a\\times10^k$ where $1\\le a<10$ and $k\\in\\mathbb Z$. Give $a$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A student approximates the mass of the Earth as $6\\times10^{24}$ kg. Find the percentage error in this approximation, to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Show that $(a+b)^2-(a-b)^2=4ab$.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Hence find the exact value of $10.5^2-9.5^2$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$",
              },
              {
                kind: "principle",
                name: "Proof from LHS",
                statement:
                  "Transform one side by valid algebra until it matches the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Divide the coefficients and subtract exponents.",
                working:
                  "\\frac{1.99}{5.97}\\times10^{30-24}=0.3333\\times10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Renormalise to standard form.",
                working: "3.33\\times10^5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Substitute into the percentage error formula with $v_A=6$, $v_E=5.97$ (in units of $10^{24}$).",
                working: "\\left|\\frac{6-5.97}{5.97}\\right|\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\frac{0.03}{5.97}\\times100=0.5025",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Round to 3 s.f.",
                working: "0.503\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Expand both squares in the LHS.",
                working: "(a^2+2ab+b^2)-(a^2-2ab+b^2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Remove the brackets carefully.",
                working: "a^2+2ab+b^2-a^2+2ab-b^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Collect like terms to reach the RHS (AG).",
                working: "=4ab",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Use $a=10$, $b=0.5$, so $a+b=10.5$ and $a-b=9.5$.",
                working: "10.5^2-9.5^2=4(10)(0.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3.33\\times10^5$ (b) $0.503\\%$ (c) shown (d) $20$",
            commonErrors: [
              "Dividing the approximate error by the approximate value.",
              "Sign error when subtracting $(a-b)^2$.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write $73000$ in the form $a\\times10^k$, where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.73\\times10^{5}$" },
              { id: "b", text: "$7.3\\times10^{5}$" },
              { id: "c", text: "$7.3\\times10^{4}$" },
              { id: "d", text: "$73\\times10^{3}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard form",
                statement: "$a\\times10^k$ with $1\\le a<10$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Move the decimal point $4$ places left to get $7.3$.",
                working: "7.3\\times10^{4}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the form.",
                working: "a=7.3,\\ k=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $7.3\\times10^{4}$",
            commonErrors: [
              "Counting five places and giving $10^5$.",
              "Giving $73\\times10^3$ where $a\\ge10$.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write $0.0072$ in the form $a\\times10^k$, where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.72\\times10^{-2}$" },
              { id: "b", text: "$7.2\\times10^{-4}$" },
              { id: "c", text: "$7.2\\times10^{-3}$" },
              { id: "d", text: "$72\\times10^{-4}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard form",
                statement: "$a\\times10^k$ with $1\\le a<10$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Move the decimal point $3$ places right to get $7.2$.",
                working: "7.2\\times10^{-3}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the form.",
                working: "a=7.2,\\ k=-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $7.2\\times10^{-3}$",
            commonErrors: ["Counting four places."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $(3.2\\times10^{3})(4\\times10^{-2})$, giving your answer in the form $a\\times10^k$ where $1\\le a<10$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12.8\\times10^{1}$" },
              { id: "b", text: "$1.28\\times10^{5}$" },
              { id: "c", text: "$1.28\\times10^{2}$" },
              { id: "d", text: "$1.28\\times10^{1}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Laws of exponents",
                statement: "$10^m\\times10^n=10^{m+n}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the coefficients and add the exponents.",
                working: "3.2\\times4=12.8,\\ 10^{3+(-2)}=10^1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Renormalise to standard form.",
                working: "12.8\\times10=1.28\\times10^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $1.28\\times10^{2}$",
            commonErrors: ["Leaving $12.8\\times10^1$, where $a\\ge10$."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\dfrac{4.5\\times10^{6}}{9\\times10^{2}}$, giving your answer in the form $a\\times10^k$ where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 5 },
              { label: "$k$", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Laws of exponents",
                statement: "$\\frac{10^m}{10^n}=10^{m-n}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the coefficients.",
                working: "\\frac{4.5}{9}=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the exponents.",
                working: "10^{6-2}=10^4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Renormalise.",
                working: "0.5\\times10^4=5\\times10^4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5\\times10^{4}$",
            commonErrors: ["Giving $0.5\\times10^4$ without renormalising."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $(2\\times10^{-3})^2$, giving your answer in the form $a\\times10^k$ where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 4 },
              { label: "$k$", answer: -6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a product",
                statement: "$(a\\times10^m)^n=a^n\\times10^{mn}$",
              },
            ],
            steps: [
              {
                reasoning: "Square the coefficient.",
                working: "2^2=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Double the exponent.",
                working: "(-3)\\times2=-6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Combine.",
                working: "4\\times10^{-6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4\\times10^{-6}$",
            commonErrors: ["Doubling $-3$ incorrectly to $-5$ or $-9$."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A student approximates a value as $5.1$ when the exact value is $5$. Find the percentage error, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage error ($\\%$)", answer: 2, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the formula.",
                working: "\\left|\\frac{5.1-5}{5}\\right|\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the fraction.",
                working: "\\frac{0.1}{5}=0.02",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Convert to a percentage.",
                working: "2\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\%$",
            commonErrors: ["Dividing by $v_A=5.1$ instead of $v_E=5$."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a valid way to prove that $(n+1)^2=n^2+2n+1$ for all integers $n$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Plot both sides for several values of $n$ and compare the graphs.",
              },
              {
                id: "b",
                text: "Expand the left-hand side using the distributive law and simplify.",
              },
              {
                id: "c",
                text: "Check the identity for $n=1,2,3$ and conclude it holds for all $n$.",
              },
              {
                id: "d",
                text: "Assume $(n+1)^2=n^2+2n+1$ and rearrange to verify.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Proof",
                statement:
                  "A proof must hold for every case; examples alone are not sufficient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A valid proof transforms one side by valid algebra for general $n$.",
                working: "(n+1)^2=n^2+2n+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only expanding the LHS does this.",
                working: "\\text{answer: (a)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Believing a few numerical checks constitute a proof.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following statements is true for every integer $n$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2n+1$ is even" },
              { id: "b", text: "$n^2+1$ is even" },
              { id: "c", text: "$n^2+n$ is even" },
              { id: "d", text: "$n^2$ is odd" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Parity",
                statement:
                  "$n^2+n=n(n+1)$ is a product of consecutive integers, hence even.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Factorise: $n^2+n=n(n+1)$; one of $n$, $n+1$ is even.",
                working: "n(n+1)=2m",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options fail for $n=1$ or are odd expressions.",
                working: "\\text{answer: (a)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Testing only $n=1$ and missing counterexamples."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use the identity $(a+b)^2-(a-b)^2=4ab$ to find the exact value of $10.2^2-9.8^2$.",
          response: { type: "numeric", parts: [{ label: "Value", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Difference of squares identity",
                statement: "$(a+b)^2-(a-b)^2=4ab$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write $10.2=10+0.2$ and $9.8=10-0.2$, so $a=10$, $b=0.2$.",
                working: "a=10,\\ b=0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the identity.",
                working: "10.2^2-9.8^2=4(10)(0.2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$",
            commonErrors: ["Squaring directly and making an arithmetic slip."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\dfrac{1.5\\times10^{8}}{3\\times10^{-2}}$, giving your answer in the form $a\\times10^k$ where $1\\le a<10$ and $k\\in\\mathbb Z$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 5 },
              { label: "$k$", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Laws of exponents",
                statement: "$\\frac{10^m}{10^n}=10^{m-n}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the coefficients.",
                working: "\\frac{1.5}{3}=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the exponents.",
                working: "10^{8-(-2)}=10^{10}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Renormalise.",
                working: "0.5\\times10^{10}=5\\times10^{9}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5\\times10^{9}$",
            commonErrors: ["Computing $8-2=6$ instead of $8-(-2)=10$."],
          },
        },
        {
          id: "aasl-u1-proof-approx-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "Prove that $(2n+1)^2-(2n-1)^2=8n$ for every integer $n$.",
          parts: [
            {
              label: "a",
              prompt: "Expand both squared terms on the left-hand side.",
              marks: 2,
            },
            { label: "b", prompt: "Simplify the left-hand side.", marks: 3 },
            { label: "c", prompt: "State the conclusion.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Proof from LHS",
                statement:
                  "Transform one side by valid algebra until it matches the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Expand $(2n+1)^2$.",
                working: "(2n+1)^2=4n^2+4n+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Expand $(2n-1)^2$.",
                working: "(2n-1)^2=4n^2-4n+1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract the expansions.",
                working: "(4n^2+4n+1)-(4n^2-4n+1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Remove the brackets carefully.",
                working: "4n^2+4n+1-4n^2+4n-1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Collect like terms.",
                working: "=8n",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "State that the LHS equals the RHS for every integer $n$.",
                working: "\\therefore\\ (2n+1)^2-(2n-1)^2=8n",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Conclude the identity is proved.",
                working: "\\blacksquare",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "$(2n+1)^2-(2n-1)^2=8n$ for every integer $n$. Proved.",
            commonErrors: [
              "Writing $-(4n^2-4n+1)$ as $-4n^2-4n-1$ (sign error).",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A student measures a length as $12.5$ m when the exact length is $12.4$ m.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the percentage error in the student's measurement, to 3 significant figures.",
              marks: 3,
            },
            { label: "b", prompt: "Show that $(a+b)(a-b)=a^2-b^2$.", marks: 3 },
            {
              label: "c",
              prompt: "Hence find the exact value of $7.5^2-2.5^2$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$",
              },
              {
                kind: "principle",
                name: "Proof from LHS",
                statement:
                  "Transform one side by valid algebra until it matches the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into the percentage error formula.",
                working: "\\left|\\frac{12.5-12.4}{12.4}\\right|\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate the fraction.",
                working: "\\frac{0.1}{12.4}=0.008065",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Convert to a percentage and round.",
                working: "0.806\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Expand the LHS.",
                working: "(a+b)(a-b)=a^2-ab+ab-b^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "=a^2-b^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the conclusion (AG).",
                working: "(a+b)(a-b)=a^2-b^2\\ \\blacksquare",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Take $a=5$ and $b=2.5$, so $a+b=7.5$ and $a-b=2.5$, and apply the identity from (b).",
                working: "7.5^2-2.5^2=4(5)(2.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alternatively $(7.5-2.5)(7.5+2.5)=5\\times10$.",
                working: "5\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "=50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.806\\%$ (b) shown (c) $50$",
            commonErrors: [
              "Dividing the error by $12.5$ instead of $12.4$.",
              "Sign error in the expansion of $(a+b)(a-b)$.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The table shows numbers written in standard form. Which row is written incorrectly?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Numbers in standard form",
                columns: ["Number", "Standard form"],
                rows: [
                  ["(a) $72\\,000$", "$7.2\\times10^{4}$"],
                  ["(b) $0.00062$", "$6.2\\times10^{-4}$"],
                  ["(c) $950$", "$9.5\\times10^{-2}$"],
                  ["(d) $0.072$", "$7.2\\times10^{-2}$"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Row (a)" },
              { id: "b", text: "Row (b)" },
              { id: "c", text: "Row (c)" },
              { id: "d", text: "Row (d)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard form",
                statement:
                  "$a\\times10^k$ with $1\\le a<10$ and $k\\in\\mathbb Z$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$950=9.5\\times10^{2}$, not $9.5\\times10^{-2}$: the exponent has the wrong sign.",
                working: "9.5\\times10^{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Row (c)",
            commonErrors: [
              "Checking only that $1\\le a<10$ and ignoring the sign of $k$.",
            ],
          },
        },
        {
          id: "aasl-u1-proof-approx-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows exact and measured values. (a) Find the percentage error in the length, correct to 3 significant figures. (b) Find the percentage error in the mass.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Measurements",
                columns: ["Quantity", "Exact value", "Measured value"],
                rows: [
                  ["Length (m)", "12.4", "12.5"],
                  ["Mass (g)", "250", "248"],
                  ["Time (s)", "8.0", "7.6"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Length error (%)",
                answer: 0.806,
                tolerance: 0.005,
              },
              { label: "(b) Mass error (%)", answer: 0.8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\varepsilon=\\left|\\frac{v_A-v_E}{v_E}\\right|\\times100\\%$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute the length values.",
                working:
                  "\\varepsilon=\\left|\\frac{12.5-12.4}{12.4}\\right|\\times100\\%",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate to 3 s.f.",
                working: "\\varepsilon=0.806\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute the mass values.",
                working:
                  "\\varepsilon=\\left|\\frac{248-250}{250}\\right|\\times100\\%",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\varepsilon=0.8\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.806\\%$ (b) $0.8\\%$",
            commonErrors: [
              "Dividing by the measured value instead of the exact value.",
              "Forgetting to multiply by $100$ or dropping the absolute value.",
            ],
          },
        },
      ],
    },
  ],
};
