import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "aihl-u5-lesson-5-3",
  code: "5-3",
  title: "Markov Chains",
  goal: "I CAN use transition matrices to find state probabilities, and use eigenvectors to find steady states and long-term behaviour.",
  standards: ["AHL 4.19"],
  vocabulary: [
    {
      term: "Markov chain",
      definition:
        "A sequence of random states in which the probability of the next state depends only on the current state.",
    },
    {
      term: "Transition matrix",
      definition:
        "A square matrix $T$ whose entry $t_{ij}$ is the probability of moving from state $j$ to state $i$. Each column sums to 1.",
    },
    {
      term: "State vector",
      definition:
        "A column vector $\\boldsymbol{s}_n$ of the probabilities of being in each state after $n$ steps. Its entries sum to 1.",
    },
    {
      term: "Steady state",
      definition:
        "A state vector $\\boldsymbol{s}$ with $T\\boldsymbol{s}=\\boldsymbol{s}$, so the probabilities no longer change.",
    },
    {
      term: "Regular chain",
      definition:
        "A chain for which some power of $T$ has all entries positive. Such a chain has a unique steady state, reached from any start.",
    },
    {
      term: "Eigenvalue and eigenvector",
      definition:
        "A scalar $\\lambda$ and non-zero vector $\\boldsymbol{v}$ with $T\\boldsymbol{v}=\\lambda\\boldsymbol{v}$. The steady state is the eigenvector for $\\lambda=1$, scaled so its entries sum to 1.",
    },
  ],
  concepts: [
    {
      id: "aihl-u5-markov-states",
      title: "Transition matrices and state probabilities",
      skill:
        "Build a transition matrix and find the probabilities of being in each state after $n$ steps.",
      lesson: {
        sections: [
          {
            heading: "Building the matrix",
            body: "Each column describes the possible moves **from** one state, so each column sums to 1. If a student walks with probability 0.8 after walking, and walks with probability 0.3 after cycling, the first column is $(0.8,0.2)^T$ and the second is $(0.3,0.7)^T$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Transition matrix $T$ (each column sums to 1)",
                  columns: ["To \\ From", "Walking", "Cycling"],
                  rows: [
                    ["Walking", "$0.8$", "$0.3$"],
                    ["Cycling", "$0.2$", "$0.7$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Evolving the state",
            body: "Multiply: $\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$, so $\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$. Use your GDC for powers. If the start is known for certain, $\\boldsymbol{s}_0$ has a single entry equal to 1.",
          },
          {
            heading: "Checking",
            body: "Every state vector should sum to 1. If it does not, you have probably used the matrix with rows and columns swapped. The entry $(T^n)_{ij}$ is the probability of going from state $j$ to state $i$ in $n$ steps.",
          },
        ],
        keyFormulas: [
          {
            name: "State after $n$ steps",
            statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$",
          },
          { name: "Column sums", statement: "Each column of $T$ sums to 1" },
        ],
        workedExample: {
          problem:
            "With $T=\\begin{pmatrix}0.8&0.3\\\\0.2&0.7\\end{pmatrix}$ and $\\boldsymbol{s}_0=\\begin{pmatrix}1\\\\0\\end{pmatrix}$, find $\\boldsymbol{s}_2$.",
          solution:
            "$\\boldsymbol{s}_1=\\begin{pmatrix}0.8\\\\0.2\\end{pmatrix}$. $\\boldsymbol{s}_2=\\begin{pmatrix}0.8(0.8)+0.3(0.2)\\\\0.2(0.8)+0.7(0.2)\\end{pmatrix}=\\begin{pmatrix}0.70\\\\0.30\\end{pmatrix}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "State vectors $\\boldsymbol{s}_n$",
                columns: ["Step $n$", "Walking", "Cycling"],
                rows: [
                  ["0 (start)", "$1$", "$0$"],
                  ["1", "$0.8$", "$0.2$"],
                  ["2", "$0.70$", "$0.30$"],
                ],
              },
            ],
            caption: "Each row is a state vector; every row sums to 1.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-markov-states-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In a transition matrix $T$ used with $\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$, which statement must be true?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The diagonal entries sum to 1" },
              { id: "b", text: "Every column sums to 1" },
              { id: "c", text: "Every entry is at least 0.5" },
              { id: "d", text: "Every row sums to 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Transition matrix",
                statement:
                  "Column $j$ lists the probabilities of moving from state $j$, so it sums to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From any state the chain must move somewhere, so the probabilities in that column total 1.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Using rows summing to 1, which is the convention for row-vector systems.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A two-state Markov chain has transition matrix $T=\\begin{pmatrix}0.6&0.2\\\\0.4&0.8\\end{pmatrix}$ and initial state $\\boldsymbol{s}_0=\\begin{pmatrix}0.5\\\\0.5\\end{pmatrix}$.\n\nFind the probability of being in the first state after 2 steps.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.36, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\boldsymbol{s}_1$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.6(0.5)+0.2(0.5)\\\\0.4(0.5)+0.8(0.5)\\end{pmatrix}=\\begin{pmatrix}0.4\\\\0.6\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $T$ again, first component.",
                working: "0.6(0.4)+0.2(0.6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.24+0.12=0.36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.36",
            commonErrors: [
              "Multiplying $\\boldsymbol{s}_0$ by $T$ on the wrong side.",
              "Stopping after one step.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A customer uses one of three shops $A,B,C$ each week. The weekly transition matrix, with states in the order $A,B,C$, is\n\n$$T=\\begin{pmatrix}0.5&0.2&0.1\\\\0.3&0.6&0.3\\\\0.2&0.2&0.6\\end{pmatrix}.$$\n\nIn week 0 the customer uses shop $A$. Find the probability that the customer uses shop $C$ in week 3. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.312, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement:
                  "$\\boldsymbol{s}_3=T^3\\boldsymbol{s}_0$ with $\\boldsymbol{s}_0=(1,0,0)^T$.",
              },
            ],
            steps: [
              {
                reasoning: "The first column of $T$ gives $\\boldsymbol{s}_1$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.5\\\\0.3\\\\0.2\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $T$ again.",
                working:
                  "\\boldsymbol{s}_2=\\begin{pmatrix}0.33\\\\0.39\\\\0.28\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Third row of $T$ times $\\boldsymbol{s}_2$.",
                working: "0.2(0.33)+0.2(0.39)+0.6(0.28)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.066+0.078+0.168=0.312",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.312",
            commonErrors: [
              "Using the first row for shop $C$.",
              "Finding $\\boldsymbol{s}_2$ only.",
            ],
            examinerNote:
              "Check: $\\boldsymbol{s}_3=(0.271,0.417,0.312)$, which sums to 1.",
          },
        },
        {
          id: "aihl-u5-markov-states-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A student travels to school either by walking (W) or by cycling (C). If she walks one day, she walks the next day with probability 0.7. If she cycles one day, she walks the next day with probability 0.4. She walks on Monday.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the transition matrix $T$, with states in the order W, C, and state the property of its columns.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the probability that she walks on Wednesday.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Use your GDC to find the probability that she walks on Friday, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Given that she cycles on Monday, find the probability that she cycles on both Tuesday and Wednesday.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(b) Walks on Wednesday",
                answer: 0.61,
                tolerance: 0.0005,
              },
              {
                label: "(c) Walks on Friday",
                answer: 0.575,
                tolerance: 0.0005,
              },
              {
                label: "(d) Cycles Tuesday and Wednesday",
                answer: 0.36,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$.",
              },
              {
                kind: "principle",
                name: "Markov property",
                statement:
                  "The next day depends only on the current day, so successive transitions multiply.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Columns give the probabilities from W and from C.",
                working: "T=\\begin{pmatrix}0.7&0.4\\\\0.3&0.6\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Each column sums to 1.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Monday is $\\boldsymbol{s}_0=(1,0)^T$, so Tuesday is the first column.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.7\\\\0.3\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Wednesday is two steps from Monday.",
                working:
                  "\\boldsymbol{s}_2=\\begin{pmatrix}0.7(0.7)+0.4(0.3)\\\\0.3(0.7)+0.6(0.3)\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\mathrm{P}(\\text{walks})=0.49+0.12=0.61",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Friday is four steps from Monday; compute $T^4\\boldsymbol{s}_0$ on the GDC.",
                working:
                  "\\boldsymbol{s}_4=\\begin{pmatrix}0.5749\\\\0.4251\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Round.",
                working: "0.575",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "From C, the probability of cycling next is 0.6, and again from C is 0.6.",
                working: "0.6\\times0.6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $T$ as above; columns sum to 1 (b) 0.61 (c) 0.575 (d) 0.36",
            commonErrors: [
              "Taking Wednesday as three steps.",
              "In (d), using $T^2$ instead of multiplying two C-to-C probabilities.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A two-state Markov chain has $T=\\begin{pmatrix}0.7&0.1\\\\0.3&0.9\\end{pmatrix}$ and $\\boldsymbol{s}_0=\\begin{pmatrix}1\\\\0\\end{pmatrix}$. Find the probability of being in the first state after 2 steps.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.70$" },
              { id: "b", text: "$0.49$" },
              { id: "c", text: "$0.52$" },
              { id: "d", text: "$0.58$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\boldsymbol{s}_1$ is the first column of $T$, $(0.7,0.3)^T$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.7\\\\0.3\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "First component of $T\\boldsymbol{s}_1$.",
                working: "0.7(0.7)+0.1(0.3)=0.49+0.03=0.52",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 0.52",
            commonErrors: [
              "Stopping after one step (0.70).",
              "Using the first row instead of the first column for $\\boldsymbol{s}_1$.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following could be a state vector $\\boldsymbol{s}_n$ of a two-state Markov chain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\begin{pmatrix}0.5\\\\0.4\\end{pmatrix}$" },
              { id: "b", text: "$\\begin{pmatrix}0\\\\0\\end{pmatrix}$" },
              { id: "c", text: "$\\begin{pmatrix}0.4\\\\0.6\\end{pmatrix}$" },
              { id: "d", text: "$\\begin{pmatrix}1.2\\\\-0.2\\end{pmatrix}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "State vector",
                statement:
                  "Entries are probabilities: each lies between 0 and 1 and they sum to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only $(0.4,0.6)^T$ has non-negative entries summing to 1.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Ignoring that the entries must sum to exactly 1."],
          },
        },
        {
          id: "aihl-u5-markov-states-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A two-state Markov chain has $T=\\begin{pmatrix}0.5&0.25\\\\0.5&0.75\\end{pmatrix}$ and $\\boldsymbol{s}_0=\\begin{pmatrix}0.6\\\\0.4\\end{pmatrix}$. Find the probability of being in the first state after 2 steps.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.35, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $\\boldsymbol{s}_1$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.5(0.6)+0.25(0.4)\\\\0.5(0.6)+0.75(0.4)\\end{pmatrix}=\\begin{pmatrix}0.4\\\\0.6\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "First component of $T\\boldsymbol{s}_1$.",
                working: "0.5(0.4)+0.25(0.6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.20+0.15=0.35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.35",
            commonErrors: ["Stopping after one step."],
          },
        },
        {
          id: "aihl-u5-markov-states-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A customer chooses one of three shops $A,B,C$ each week. The weekly transition matrix, with states in the order $A,B,C$, is\n\n$$T=\\begin{pmatrix}0.7&0.2&0.1\\\\0.2&0.6&0.3\\\\0.1&0.2&0.6\\end{pmatrix}.$$\n\nIn week 0 the customer uses shop $B$. Find the probability that the customer uses shop $C$ in week 2. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.26, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement:
                  "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$; the entry $(T^n)_{ij}$ is the probability of going from state $j$ to state $i$ in $n$ steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The second column of $T$ gives $\\boldsymbol{s}_1$ since the customer starts at $B$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.2\\\\0.6\\\\0.2\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The probability of $C$ is the third component of $T\\boldsymbol{s}_1$.",
                working: "0.1(0.2)+0.2(0.6)+0.6(0.2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.02+0.12+0.12=0.26",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Check that $\\boldsymbol{s}_2=(0.28,0.46,0.26)$ sums to 1, confirming no arithmetic slip.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.260",
            commonErrors: [
              "Using the third row of $T$ on $\\boldsymbol{s}_0$ instead of $\\boldsymbol{s}_1$.",
              "Reading shop $C$ from the wrong row.",
            ],
            examinerNote: "Check: $\\boldsymbol{s}_2=(0.28,0.46,0.26)$.",
          },
        },
        {
          id: "aihl-u5-markov-states-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A two-state Markov chain has $T=\\begin{pmatrix}0.8&0.4\\\\0.2&0.6\\end{pmatrix}$. Find the probability of moving from state 2 to state 1 in two steps.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.56, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Entries of $T^n$",
                statement:
                  "$(T^n)_{ij}$ is the probability of going from state $j$ to state $i$ in $n$ steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The two-step probability from state 2 to state 1 is the (1,2) entry of $T^2$: row 1 of $T$ dotted with column 2 of $T$.",
                working: "(T^2)_{12}=T_{11}T_{12}+T_{12}T_{22}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the entries.",
                working: "0.8(0.4)+0.4(0.6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.32+0.24=0.56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.56",
            commonErrors: [
              "Computing $(T^2)_{21}$ instead, which is the probability from state 1 to state 2.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A machine is either working (W) or idle (I) each day. If it works today it works tomorrow with probability 0.9; if it is idle today it works tomorrow with probability 0.3. Today the machine is working.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the transition matrix $T$ with states in the order W, I, and state the property of its columns.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that the machine is working the day after tomorrow.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write down the state vector $\\boldsymbol{s}_2$ after two days.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$.",
              },
              {
                kind: "property",
                name: "Transition matrix",
                statement:
                  "Each column lists the probabilities of the next state from one current state, so columns sum to 1.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Columns give the probabilities from W and from I.",
                working: "T=\\begin{pmatrix}0.9&0.3\\\\0.1&0.7\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each column sums to 1.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Tomorrow is $\\boldsymbol{s}_1$, the first column.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.9\\\\0.1\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Working probability two days ahead: first component of $T\\boldsymbol{s}_1$.",
                working: "0.9(0.9)+0.3(0.1)=0.81+0.03=0.84",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Second component of $T\\boldsymbol{s}_1$.",
                working: "0.1(0.9)+0.7(0.1)=0.09+0.07=0.16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the vector.",
                working:
                  "\\boldsymbol{s}_2=\\begin{pmatrix}0.84\\\\0.16\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $T$ as above; columns sum to 1 (b) 0.84 (c) $(0.84,0.16)^T$",
            commonErrors: [
              "Swapping rows and columns when building the transition matrix.",
            ], //$T"."],
          },
        },
        {
          id: "aihl-u5-markov-states-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For a transition matrix $T$ used with $\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$, what does the entry $(T^n)_{ij}$ represent?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The probability of moving from state $i$ to state $j$ in $n$ steps",
              },
              {
                id: "b",
                text: "The probability of moving from state $j$ to state $i$ in $n$ steps",
              },
              {
                id: "c",
                text: "The expected number of visits to state $i$ in $n$ steps",
              },
              { id: "d", text: "The steady-state probability of state $i$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Entries of $T^n$",
                statement:
                  "$(T^n)_{ij}$ is the probability of going from state $j$ to state $i$ in $n$ steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The column index $j$ is the starting state and the row index $i$ is the destination.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Reversing the roles of row and column indices."],
          },
        },
        {
          id: "aihl-u5-markov-states-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A vector $\\boldsymbol{s}$ can be a state vector of a Markov chain only if:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its entries sum to 0" },
              { id: "b", text: "Its entries lie between 0 and 1 and sum to 1" },
              { id: "c", text: "All its entries are equal" },
              { id: "d", text: "Exactly one entry equals 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "State vector",
                statement:
                  "A state vector holds probabilities, so entries are in $[0,1]$ and sum to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A general state vector may have several non-zero entries, but they must be valid probabilities summing to 1.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking only certainty vectors $(1,0)^T$ are allowed.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For a regular two-state Markov chain, as $n\\to\\infty$ the state vector $\\boldsymbol{s}_n$:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "oscillates between two states forever" },
              { id: "b", text: "returns to the initial state vector" },
              { id: "c", text: "approaches the zero vector" },
              {
                id: "d",
                text: "approaches the steady state, whatever the starting state",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Long-term behaviour",
                statement:
                  "A regular chain has a unique steady state reached from every starting state.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Regularity guarantees convergence to a single steady state independent of the start.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Thinking the chain forgets probabilities — the entries still sum to 1.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q14",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 9,
          stem: "A two-state Markov chain has transition matrix\n\n$$T=\\begin{pmatrix}0.7&0.2\\\\0.3&0.8\\end{pmatrix}$$\n\nand starts in state 1, so $\\boldsymbol{s}_0=\\begin{pmatrix}1\\\\0\\end{pmatrix}$.",
          parts: [
            { label: "a", prompt: "Find $\\boldsymbol{s}_1$.", marks: 2 },
            { label: "b", prompt: "Find $\\boldsymbol{s}_2$.", marks: 2 },
            {
              label: "c",
              prompt: "Find the steady state of the chain.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the smallest $n$ for which the probability of being in state 1 after $n$ steps is within 0.01 of its long-term value.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_{n+1}=T\\boldsymbol{s}_n$.",
              },
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "$T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\boldsymbol{s}_1$ is the first column of $T$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0.7\\\\0.3\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the vector.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Multiply $T$ by $\\boldsymbol{s}_1$.",
                working:
                  "\\boldsymbol{s}_2=\\begin{pmatrix}0.7(0.7)+0.2(0.3)\\\\0.3(0.7)+0.8(0.3)\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working:
                  "\\boldsymbol{s}_2=\\begin{pmatrix}0.55\\\\0.45\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with $a+b=1$.",
                working: "0.7a+0.2b=a\\Rightarrow a=\\tfrac23 b",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Normalise.",
                working:
                  "\\boldsymbol{s}=\\begin{pmatrix}0.4\\\\0.6\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "From state 1, the probability of state 1 after $n$ steps is $0.4+0.6(0.5)^n$ (the second eigenvalue is $0.5$).",
                working: "0.4+0.6(0.5)^n-0.4=0.6(0.5)^n",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Require $0.6(0.5)^n<0.01$, so $(0.5)^n<\\frac{1}{60}$.",
                working: "n>\\frac{\\ln(1/60)}{\\ln0.5}=5.91",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Check: $n=5$ gives $0.0188$, $n=6$ gives $0.0094$.",
                working: "n=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $(0.7,0.3)^T$ (b) $(0.55,0.45)^T$ (c) $(0.4,0.6)^T$ (d) $n=6$",
            commonErrors: [
              "Rounding 5.91 down to 5.",
              "Using the wrong component of $\\boldsymbol{s}_n$ for state 1.",
            ],
            examinerNote:
              "The formula $0.4+0.6(0.5)^n$ follows from diagonalising $T$; a GDC power computation of $T^n\\boldsymbol{s}_0$ is also acceptable.",
          },
        },
        {
          id: "aihl-u5-markov-states-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the state vectors $\\boldsymbol{s}_0$, $\\boldsymbol{s}_1$ and $\\boldsymbol{s}_2$ for a two-state Markov chain with states Walking and Cycling. Find the probability that the chain is in the Cycling state after 2 steps, given that it started in the Walking state.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "State vectors $\\boldsymbol{s}_n$",
                columns: ["Step $n$", "Walking", "Cycling"],
                rows: [
                  ["0 (start)", "$1$", "$0$"],
                  ["1", "$0.9$", "$0.1$"],
                  ["2", "$0.85$", "$0.15$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State evolution",
                statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the Cycling entry of $\\boldsymbol{s}_2$ from the table.",
                working: "0.15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check via the matrix: $\\boldsymbol{s}_2$ is the second column combination $0.9\\boldsymbol{s}_1$-style update giving $(0.85,0.15)^T$.",
                working: "s_2=(0.85,\\ 0.15)^T",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the probability.",
                working: "0.15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.15$",
            commonErrors: [
              "Reading the Walking entry $0.85$ instead of the Cycling entry.",
            ],
          },
        },
        {
          id: "aihl-u5-markov-states-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "For the walking–cycling chain with $T=\\begin{pmatrix}0.8&0.3\\\\0.2&0.7\\end{pmatrix}$, the table shows $T^2$. Find the probability that a student who cycles today will be walking two days from now.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$T^2$ for the walking–cycling chain",
                columns: ["To \\ From", "Walking", "Cycling"],
                rows: [
                  ["Walking", "$0.70$", "$0.45$"],
                  ["Cycling", "$0.30$", "$0.55$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.45 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Two-step probability",
                statement:
                  "The entry $(T^2)_{ij}$ is the probability of moving from state $j$ to state $i$ in 2 steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From Cycling (column 2) to Walking (row 1) in 2 steps is the entry $0.45$.",
                working: "(T^2)_{12}=0.45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Verify: $0.3(0.8)+0.7(0.3)=0.24+0.21=0.45$.",
                working: "0.24+0.21=0.45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the probability.",
                working: "0.45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.45$",
            commonErrors: [
              "Reading row 2 column 1 ($0.30$), which is the reverse transition.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u5-steady-state",
      title: "Steady states and long-term behaviour",
      skill:
        "Find steady states by solving $T\\boldsymbol{s}=\\boldsymbol{s}$, and use eigenvalues to describe convergence.",
      lesson: {
        sections: [
          {
            heading: "Steady states",
            body: "For a regular chain, $\\boldsymbol{s}_n$ approaches a vector $\\boldsymbol{s}$ whatever the start. It satisfies $T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1, so it is an eigenvector of $T$ for eigenvalue 1. Solve $(T-I)\\boldsymbol{s}=\\boldsymbol{0}$ together with the sum condition.",
          },
          {
            heading: "Eigenvalues and convergence",
            body: "A transition matrix always has eigenvalue 1. If $T=PDP^{-1}$ then $T^n=PD^nP^{-1}$, and the other eigenvalues satisfy $|\\lambda|<1$ for a regular chain, so their powers vanish. This is why the chain forgets its start; the closer $|\\lambda|$ is to 1, the slower the convergence.",
          },
          {
            heading: "Interpreting",
            body: 'The steady state gives the long-run proportion of time spent in each state. State it in context, for example "in the long run 60% of days are walking days".',
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Interpreting the steady state $(0.6,\\ 0.4)^T$",
                  columns: ["State", "Long-run probability", "Interpretation"],
                  rows: [
                    ["Walking", "$0.6$", "60% of days are walking days"],
                    ["Cycling", "$0.4$", "40% of days are cycling days"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "Steady state",
            statement: "$T\\boldsymbol{s}=\\boldsymbol{s}$, entries sum to 1",
          },
          { name: "Diagonalisation", statement: "$T^n=PD^nP^{-1}$" },
        ],
        workedExample: {
          problem:
            "Find the steady state of $T=\\begin{pmatrix}0.8&0.3\\\\0.2&0.7\\end{pmatrix}$.",
          solution:
            "Let $\\boldsymbol{s}=(a,b)^T$. $0.8a+0.3b=a$ gives $0.3b=0.2a$, so $a=1.5b$. With $a+b=1$: $b=0.4$, $a=0.6$. Steady state $(0.6,0.4)^T$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Convergence to the steady state",
                columns: ["Step $n$", "Walking", "Cycling"],
                rows: [
                  ["0 (start)", "$1$", "$0$"],
                  ["1", "$0.8$", "$0.2$"],
                  ["2", "$0.70$", "$0.30$"],
                  ["3", "$0.65$", "$0.35$"],
                  ["$\\infty$", "$0.6$", "$0.4$"],
                ],
              },
            ],
            caption:
              "Whatever the start, $\\boldsymbol{s}_n$ approaches $(0.6,0.4)^T$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-steady-state-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which equation does a steady state vector $\\boldsymbol{s}$ of a transition matrix $T$ satisfy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$T\\boldsymbol{s}=\\boldsymbol{s}$" },
              { id: "b", text: "$T\\boldsymbol{s}=T^{-1}\\boldsymbol{s}$" },
              { id: "c", text: "$T\\boldsymbol{s}=2\\boldsymbol{s}$" },
              { id: "d", text: "$T\\boldsymbol{s}=\\boldsymbol{0}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Steady state",
                statement:
                  "A state vector unchanged by a transition: $T\\boldsymbol{s}=\\boldsymbol{s}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No change after one step means $T\\boldsymbol{s}=\\boldsymbol{s}$, an eigenvector for $\\lambda=1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: ["Choosing (a), the equation for eigenvalue 0."],
          },
        },
        {
          id: "aihl-u5-steady-state-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the steady state vector of $T=\\begin{pmatrix}0.9&0.2\\\\0.1&0.8\\end{pmatrix}$. Give each component to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "First component", answer: 0.667, tolerance: 0.0005 },
              { label: "Second component", answer: 0.333, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with the components summing to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write the first equation of $T\\boldsymbol{s}=\\boldsymbol{s}$ for $\\boldsymbol{s}=(a,b)^T$.",
                working: "0.9a+0.2b=a\\ \\Rightarrow\\ a=2b",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $a+b=1$.",
                working: "3b=1,\\ b=\\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $a$.",
                working: "a=\\tfrac23=0.667,\\ b=0.333",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(0.667,\\,0.333)^T$",
            commonErrors: [
              "Forgetting the condition that the components sum to 1.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A customer's weekly choice among shops $A,B,C$ follows the transition matrix\n\n$$T=\\begin{pmatrix}0.5&0.2&0.1\\\\0.3&0.6&0.3\\\\0.2&0.2&0.6\\end{pmatrix}.$$\n\nFind the long-term probability that the customer uses each of shops $A$ and $B$. Give your answers to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Shop A", answer: 0.238, tolerance: 0.0005 },
              { label: "Shop B", answer: 0.429, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with $a+b+c=1$; equivalently find the eigenvector for $\\lambda=1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The third row of $(T-I)\\boldsymbol{s}=\\boldsymbol{0}$ gives a relation between the components.",
                working: "0.2a+0.2b-0.4c=0\\ \\Rightarrow\\ a+b=2c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "With $a+b+c=1$, so $3c=1$.",
                working: "c=\\tfrac13",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the first row with $b=\\frac23-a$.",
                working:
                  "-0.5a+0.2\\left(\\tfrac23-a\\right)+\\tfrac{0.1}{3}=0\\ \\Rightarrow\\ 0.7a=\\tfrac16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "a=\\tfrac{5}{21}=0.238,\\ b=\\tfrac{9}{21}=0.429",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$A$: 0.238, $B$: 0.429 (and $C$: 0.333)",
            commonErrors: [
              "Not normalising the eigenvector so that the entries sum to 1.",
            ],
            examinerNote:
              "A GDC eigenvector solution is acceptable if normalised correctly.",
          },
        },
        {
          id: "aihl-u5-steady-state-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**A general two-state chain.** A Markov chain has two states with transition matrix\n\n$$T=\\begin{pmatrix}1-p&q\\\\p&1-q\\end{pmatrix},\\qquad 0<p,q<1.$$",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the steady state is $\\boldsymbol{s}=\\dfrac{1}{p+q}\\begin{pmatrix}q\\\\p\\end{pmatrix}$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Show that the eigenvalues of $T$ are $1$ and $1-p-q$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Now let $p=0.2$ and $q=0.3$. Find eigenvectors of $T$, write $T=PDP^{-1}$, and hence show that $T^n=\\begin{pmatrix}0.6+0.4(0.5)^n&0.6-0.6(0.5)^n\\\\0.4-0.4(0.5)^n&0.4+0.6(0.5)^n\\end{pmatrix}$.",
              marks: 4,
            },
            {
              label: "d",
              prompt:
                "The chain starts in state 1. Find the smallest $n$ for which the probability of being in state 1 after $n$ steps is within 0.001 of its long-term value.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Steady state",
                statement:
                  "$T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1.",
              },
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(T-\\lambda I)=0$.",
              },
              {
                kind: "theorem",
                name: "Diagonalisation",
                statement: "If $T=PDP^{-1}$ then $T^n=PD^nP^{-1}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Let $\\boldsymbol{s}=(a,b)^T$ and use the first row of $T\\boldsymbol{s}=\\boldsymbol{s}$.",
                working: "(1-p)a+qb=a",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rearrange to $qb=pa$ and use $a+b=1$.",
                working: "qb=p(1-b)\\ \\Rightarrow\\ b(p+q)=p",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve for $b$, then $a=1-b$ (AG).",
                working: "b=\\frac{p}{p+q},\\ a=\\frac{q}{p+q}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Expand the characteristic equation.",
                working:
                  "(1-p-\\lambda)(1-q-\\lambda)-pq=\\lambda^2-(2-p-q)\\lambda+(1-p-q)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Factorise.",
                working: "(\\lambda-1)(\\lambda-(1-p-q))=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Here $T=\\begin{pmatrix}0.8&0.3\\\\0.2&0.7\\end{pmatrix}$ with eigenvalues 1 and 0.5. Eigenvector for 1: $(3,2)^T$; for 0.5: $(1,-1)^T$.",
                working:
                  "P=\\begin{pmatrix}3&1\\\\2&-1\\end{pmatrix},\\ D=\\begin{pmatrix}1&0\\\\0&0.5\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Inverse of $P$ (determinant $-5$).",
                working:
                  "P^{-1}=\\begin{pmatrix}0.2&0.2\\\\0.4&-0.6\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Form $PD^n$.",
                working:
                  "PD^n=\\begin{pmatrix}3&(0.5)^n\\\\2&-(0.5)^n\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Multiply by $P^{-1}$ (AG).",
                working:
                  "T^n=\\begin{pmatrix}0.6+0.4(0.5)^n&0.6-0.6(0.5)^n\\\\0.4-0.4(0.5)^n&0.4+0.6(0.5)^n\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "From state 1, the probability of state 1 is the first entry of the first column, with long-term value 0.6.",
                working: "0.6+0.4(0.5)^n-0.6=0.4(0.5)^n",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve $0.4(0.5)^n<0.001$, so $(0.5)^n<0.0025$.",
                working: "n>\\frac{\\ln0.0025}{\\ln0.5}=8.64",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Check: $n=8$ gives $0.00156$, $n=9$ gives $0.00078$.",
                working: "n=9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) shown (c) shown (d) $n=9$",
            commonErrors: [
              "Writing eigenvectors as rows.",
              "Rounding $8.64$ down to 8.",
            ],
            examinerNote:
              "Any non-zero multiples of the eigenvectors are acceptable in (c) provided $P^{-1}$ is consistent.",
          },
        },
        {
          id: "aihl-u5-steady-state-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Every transition matrix $T$ has which eigenvalue?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "It has no fixed eigenvalue" },
              { id: "c", text: "$-1$" },
              { id: "d", text: "$0$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eigenvalue 1",
                statement:
                  "Since each column of $T$ sums to 1, $T\\boldsymbol{1}=\\boldsymbol{1}$ up to the steady-state scaling, so $\\lambda=1$ is always an eigenvalue.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A transition matrix always has eigenvalue 1, corresponding to the steady state.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 1",
            commonErrors: [
              "Thinking eigenvalue 1 is special to particular matrices.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the steady state vector of $T=\\begin{pmatrix}0.8&0.5\\\\0.2&0.5\\end{pmatrix}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\begin{pmatrix}0.8\\\\0.2\\end{pmatrix}$" },
              {
                id: "b",
                text: "$\\begin{pmatrix}0.714\\\\0.286\\end{pmatrix}$",
              },
              { id: "c", text: "$\\begin{pmatrix}0.5\\\\0.5\\end{pmatrix}$" },
              {
                id: "d",
                text: "$\\begin{pmatrix}0.286\\\\0.714\\end{pmatrix}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with the components summing to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First row gives $0.8a+0.5b=a$, so $0.5b=0.2a$ and $a=2.5b$; with $a+b=1$, $b=\\frac{2}{7}$, $a=\\frac{5}{7}$.",
                working: "a=2.5b,\\ a+b=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore choice (a) is correct: $(\\frac57,\\frac27)^T\\approx(0.714,0.286)^T$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $(0.714,0.286)^T$",
            commonErrors: [
              "Swapping the components.",
              "Forgetting to normalise so the entries sum to 1.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the steady state vector of $T=\\begin{pmatrix}0.7&0.4\\\\0.3&0.6\\end{pmatrix}$. Give each component to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "First component", answer: 0.571, tolerance: 0.0005 },
              { label: "Second component", answer: 0.429, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with the components summing to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First row of $T\\boldsymbol{s}=\\boldsymbol{s}$ for $\\boldsymbol{s}=(a,b)^T$.",
                working: "0.7a+0.4b=a\\Rightarrow 3a=4b",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $a+b=1$.",
                working: "a+b=1,\\ a=\\tfrac43 b\\Rightarrow \\tfrac73 b=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "b=\\tfrac37=0.429,\\ a=\\tfrac47=0.571",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(0.571,\\,0.429)^T$",
            commonErrors: [
              "Using row 2 and getting a different (inconsistent) relation — only two independent equations exist.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A three-state Markov chain has transition matrix\n\n$$T=\\begin{pmatrix}0.6&0.2&0.2\\\\0.3&0.5&0.3\\\\0.1&0.3&0.5\\end{pmatrix}.$$\n\nFind the steady state probabilities of the three states, each to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "First state", answer: 0.333, tolerance: 0.0005 },
              { label: "Second state", answer: 0.375, tolerance: 0.0005 },
              { label: "Third state", answer: 0.292, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with $a+b+c=1$; equivalently find the eigenvector for $\\lambda=1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First row of $(T-I)\\boldsymbol{s}=\\boldsymbol{0}$.",
                working: "-0.4a+0.2b+0.2c=0\\Rightarrow b+c=2a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "With $a+b+c=1$, so $3a=1$.",
                working: "a=\\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second row gives $0.3a-0.5b+0.3c=0$; substitute $c=\\frac23-b$.",
                working: "5b-3c=1\\Rightarrow b=\\tfrac38,\\ c=\\tfrac{7}{24}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the probabilities.",
                working: "a=0.333,\\ b=0.375,\\ c=0.292",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(0.333,\\,0.375,\\,0.292)$",
            commonErrors: ["Forgetting to normalise so the entries sum to 1."],
          },
        },
        {
          id: "aihl-u5-steady-state-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A two-state chain has $T=\\begin{pmatrix}0.7&0.1\\\\0.3&0.9\\end{pmatrix}$ (so $p=0.3$, $q=0.1$ in the general form $\\begin{pmatrix}1-p&q\\\\p&1-q\\end{pmatrix}$). Find the steady state probabilities, each to 2 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "First state", answer: 0.25 },
              { label: "Second state", answer: 0.75 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "For $T=\\begin{pmatrix}1-p&q\\\\p&1-q\\end{pmatrix}$ the steady state is $\\frac{1}{p+q}\\begin{pmatrix}q\\\\p\\end{pmatrix}$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $p=0.3$, $q=0.1$.",
                working:
                  "\\frac{1}{0.4}\\begin{pmatrix}0.1\\\\0.3\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide each component by $p+q=0.4$.",
                working: "0.1/0.4=0.25,\\ 0.3/0.4=0.75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answers.",
                working: "(0.25,\\,0.75)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(0.25,\\,0.75)$",
            commonErrors: ["Swapping $p$ and $q$ in the formula."],
          },
        },
        {
          id: "aihl-u5-steady-state-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A student walks or cycles to school each day. After a walking day she walks the next day with probability 0.85; after a cycling day she walks the next day with probability 0.3.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why, for this regular chain, the long-term probabilities do not depend on the first day.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the steady state probabilities of walking and cycling.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Interpret the steady state in context.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Convergence",
                statement:
                  "For a regular chain the second eigenvalue satisfies $|\\lambda|<1$, so $T^n\\boldsymbol{s}_0$ approaches the steady state from any start.",
              },
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The non-unit eigenvalue has modulus less than 1, so its contribution $\\lambda^n$ vanishes as $n\\to\\infty$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Whatever $\\boldsymbol{s}_0$ is, $\\boldsymbol{s}_n$ approaches the same limit.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "First row of $T\\boldsymbol{s}=\\boldsymbol{s}$ for $\\boldsymbol{s}=(a,b)^T$.",
                working: "0.85a+0.3b=a\\Rightarrow a=2b",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Normalise.",
                working: "a=\\tfrac23=0.667,\\ b=\\tfrac13=0.333",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the walking proportion in context.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "In the long run she walks on about two thirds of days and cycles on one third.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $|\\lambda_2|<1$ so the start is forgotten (b) $(0.667,0.333)$ (c) walks $\\frac23$ of days, cycles $\\frac13$.",
            commonErrors: [
              "Quoting the steady state without interpreting it in context.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A regular two-state chain has eigenvalues $1$ and $\\lambda$. Compared with $\\lambda=0.1$, the chain with $\\lambda=0.9$:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "does not converge" },
              { id: "b", text: "converges to its steady state more slowly" },
              { id: "c", text: "converges to its steady state faster" },
              { id: "d", text: "converges immediately" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Convergence rate",
                statement:
                  "The term $\\lambda^n$ decays slowly when $|\\lambda|$ is close to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$0.9^n$ decreases much more slowly than $0.1^n$, so convergence is slower.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking a larger eigenvalue speeds convergence — it is the decay of $\\lambda^n$ that matters.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For a regular chain, as $n\\to\\infty$ the matrix $T^n$ approaches a matrix whose:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "diagonal entries are all 1" },
              {
                id: "b",
                text: "columns are all equal to the steady state vector",
              },
              { id: "c", text: "entries are all equal" },
              { id: "d", text: "rows sum to 0" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Diagonalisation",
                statement:
                  "$T^n=PD^nP^{-1}$; as $n\\to\\infty$ only the eigenvalue 1 survives, giving identical columns equal to the steady state.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Every column of the limiting matrix is the steady state, since $T^n\\boldsymbol{s}_0$ tends to $\\boldsymbol{s}$ for every $\\boldsymbol{s}_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Confusing the limiting matrix with the identity matrix.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A Markov chain is called regular if:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "all entries of its transition matrix are positive",
              },
              {
                id: "b",
                text: "some power of its transition matrix has all entries positive",
              },
              { id: "c", text: "its transition matrix is symmetric" },
              { id: "d", text: "its diagonal entries are all positive" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Regular chain",
                statement:
                  "Some power $T^k$ has all entries positive; such a chain has a unique steady state reached from any start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Regularity requires a power of $T$, not $T$ itself, to have all positive entries.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Requiring $T$ itself to have all positive entries — a weaker condition suffices.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q14",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "A two-state Markov chain has $T=\\begin{pmatrix}1-p&q\\\\p&1-q\\end{pmatrix}$ with $p=0.4$ and $q=0.6$, so $T=\\begin{pmatrix}0.6&0.6\\\\0.4&0.4\\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt: "Find the steady state of the chain.",
              marks: 2,
            },
            { label: "b", prompt: "Find the eigenvalues of $T$.", marks: 2 },
            { label: "c", prompt: "Show that $T^2=T$.", marks: 3 },
            {
              label: "d",
              prompt:
                "Show that after one step the state vector is $\\begin{pmatrix}0.6\\\\0.4\\end{pmatrix}$ whatever the starting state.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Steady state",
                statement:
                  "Solve $T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1.",
              },
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(T-\\lambda I)=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Let $\\boldsymbol{s}=(a,b)^T$; first row of $T\\boldsymbol{s}=\\boldsymbol{s}$ gives $0.6a+0.6b=a$.",
                working: "0.6(a+b)=a",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Since $a+b=1$, $a=0.6$ and $b=0.4$.",
                working:
                  "\\boldsymbol{s}=\\begin{pmatrix}0.6\\\\0.4\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Trace is 1 and determinant is $0.6(0.4)-0.6(0.4)=0$.",
                working: "\\lambda^2-\\lambda=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve.",
                working: "\\lambda=1,\\ 0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Diagonal entries of $T^2$: $0.6(0.6)+0.6(0.4)=0.6$ and $0.4(0.6)+0.4(0.4)=0.4$.",
                working: "T^2_{11}=T^2_{22}\\text{ entries as in }T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Off-diagonal entries: $0.6(0.6)+0.6(0.4)=0.6$ and $0.4(0.6)+0.4(0.4)=0.4$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "All four entries match $T$, so $T^2=T$ (AG).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "For $\\boldsymbol{s}_0=(u,v)^T$ with $u+v=1$, the first component of $T\\boldsymbol{s}_0$ is $0.6u+0.6v$.",
                working: "0.6(u+v)=0.6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Similarly the second component is $0.4(u+v)=0.4$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Hence $T\\boldsymbol{s}_0=(0.6,0.4)^T$ for every valid $\\boldsymbol{s}_0$ (AG).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $(0.6,0.4)^T$ (b) $1,0$ (c) shown (d) shown",
            commonErrors: [
              "Forgetting that $u+v=1$ is what forces the result.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A two-state Markov chain has transition matrix shown in the table. Find the steady-state vector $\\boldsymbol{s}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Transition matrix $T$",
                columns: ["To \\ From", "State A", "State B"],
                rows: [
                  ["State A", "$0.7$", "$0.2$"],
                  ["State B", "$0.3$", "$0.8$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "State A probability", answer: 0.4 },
              { label: "State B probability", answer: 0.6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Steady state",
                statement:
                  "$T\\boldsymbol{s}=\\boldsymbol{s}$ with entries summing to 1",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let $\\boldsymbol{s}=(a,b)^T$. First row of $T\\boldsymbol{s}=\\boldsymbol{s}$: $0.7a+0.2b=a$.",
                working: "0.2b=0.3a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second row gives $0.3a+0.8b=b$, i.e. $0.3a=0.2b$ — consistent.",
                working: "b=1.5a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $a+b=1$: $a+1.5a=1$, so $a=0.4$.",
                working: "a=0.4,\\ b=0.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the steady-state vector.",
                working: "\\boldsymbol{s}=(0.4,\\ 0.6)^T",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\boldsymbol{s}=(0.4,\\ 0.6)^T$",
            commonErrors: [
              "Forgetting the condition $a+b=1$ and leaving a one-parameter family.",
            ],
          },
        },
        {
          id: "aihl-u5-steady-state-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The table shows the eigenvalues of a $3\\times3$ transition matrix. What can be concluded about the long-term behaviour of the chain?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Eigenvalues of $T$",
                columns: ["Eigenvalue", "Modulus"],
                rows: [
                  ["$1$", "$1$"],
                  ["$0.6$", "$0.6$"],
                  ["$-0.4$", "$0.4$"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The state probabilities oscillate forever" },
              {
                id: "b",
                text: "The state probabilities converge to a steady state",
              },
              { id: "c", text: "The chain diverges" },
              { id: "d", text: "The chain is periodic with period 3" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Convergence of Markov chains",
                statement:
                  "A regular chain has eigenvalue 1 and all other eigenvalues with modulus less than 1, so $T^n$ converges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Every eigenvalue other than 1 has modulus less than 1, so its power tends to 0.",
                working: "|0.6|<1,\\ |-0.4|<1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore the state probabilities converge to a steady state.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking the negative eigenvalue $-0.4$ causes permanent oscillation — its modulus is below 1 so its effect dies out.",
            ],
          },
        },
      ],
    },
  ],
};
