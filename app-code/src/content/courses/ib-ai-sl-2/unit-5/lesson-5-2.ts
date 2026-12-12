import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "aisl-u5-lesson-5-2",
  code: "5-2",
  title: "Discrete Distributions",
  goal: "I CAN work with discrete random variables, expected value and fair games, and use the binomial distribution with a GDC.",
  standards: ["SL 4.7", "SL 4.8"],
  vocabulary: [
    {
      term: "Discrete random variable",
      definition:
        "A variable $X$ taking separate values $x_i$, each with probability $\\mathrm{P}(X=x_i)$.",
    },
    {
      term: "Probability distribution",
      definition:
        "A table or rule giving $\\mathrm{P}(X=x)$ for every value; the probabilities sum to 1.",
    },
    {
      term: "Expected value",
      definition:
        "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$, the long-run mean of $X$.",
    },
    {
      term: "Fair game",
      definition: "A game whose expected gain for the player is zero.",
    },
    {
      term: "Binomial distribution",
      definition:
        "$X\\sim\\mathrm{B}(n,p)$: the number of successes in $n$ independent trials, each with success probability $p$.",
    },
    {
      term: "Cumulative probability",
      definition:
        "$\\mathrm{P}(X\\le k)$, found with the binomial cdf on a GDC.",
    },
  ],
  concepts: [
    {
      id: "aisl-u5-discrete-rv",
      title: "Discrete random variables, expected value and fair games",
      skill:
        "Complete probability distributions, calculate $\\mathrm{E}(X)$, and decide whether a game is fair.",
      lesson: {
        sections: [
          {
            heading: "Probability distributions",
            body: "For a discrete random variable, every probability satisfies $0\\le\\mathrm{P}(X=x)\\le1$ and $\\sum\\mathrm{P}(X=x)=1$. Use the second condition to find an unknown constant. The expected value is $\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$: multiply each value by its probability and add.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "A probability distribution",
                  columns: ["$x$", "$0$", "$1$", "$2$", "$3$"],
                  rows: [
                    ["$\\mathrm{P}(X=x)$", "$0.4$", "$0.3$", "$0.2$", "$0.1$"],
                    [
                      "$x\\,\\mathrm{P}(X=x)$",
                      "$0$",
                      "$0.3$",
                      "$0.4$",
                      "$0.3$",
                    ],
                  ],
                },
              ],
              caption:
                "The probabilities sum to $1$; the bottom row sums to $\\mathrm{E}(X)$.",
            },
          },
          {
            heading: "Games of chance",
            body: "If $X$ is the prize, the expected gain of a player who pays an entry fee $c$ is $\\mathrm{E}(X)-c$. The game is **fair** when this is zero. A negative expected gain means that, on average, the player loses money each game and the organizer profits; over $n$ games the organizer expects to gain $n$ times the amount per game.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Game analysis",
                  columns: ["Quantity", "Value"],
                  rows: [
                    ["$\\mathrm{E}(X)$ (prize)", "$1.00$"],
                    ["Entry fee $c$", "$1.50$"],
                    ["Expected gain $\\mathrm{E}(X)-c$", "$-0.50$"],
                    [
                      "Verdict",
                      "Unfair — organizer gains $\\$0.50$ per game on average",
                    ],
                  ],
                },
              ],
              caption: "Fair game $\\iff \\mathrm{E}(X) = c$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Sum of probabilities",
            statement: "$\\sum\\mathrm{P}(X=x)=1$",
          },
          {
            name: "Expected value",
            statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
          },
        ],
        workedExample: {
          problem:
            "$X$ takes values 0, 1, 2 with probabilities $0.5$, $0.3$, $0.2$. Find $\\mathrm{E}(X)$.",
          solution: "$\\mathrm{E}(X)=0(0.5)+1(0.3)+2(0.2)=0.7$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Expected value calculation",
                columns: [
                  "$x$",
                  "$\\mathrm{P}(X=x)$",
                  "$x\\,\\mathrm{P}(X=x)$",
                ],
                rows: [
                  ["$0$", "$0.5$", "$0$"],
                  ["$1$", "$0.3$", "$0.3$"],
                  ["$2$", "$0.2$", "$0.4$"],
                  ["Total", "$1.0$", "$\\mathrm{E}(X)=0.7$"],
                ],
              },
            ],
            caption:
              "$\\mathrm{E}(X) = \\sum x\\,\\mathrm{P}(X=x)$ — sum the bottom row.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-discrete-rv-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The random variable $X$ has $\\mathrm{P}(X=1)=0.1$, $\\mathrm{P}(X=2)=0.3$, $\\mathrm{P}(X=3)=k$ and $\\mathrm{P}(X=4)=0.2$. Find $k$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.5$" },
              { id: "b", text: "$0.6$" },
              { id: "c", text: "$0.3$" },
              { id: "d", text: "$0.4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
            ],
            steps: [
              {
                reasoning: "Probabilities sum to 1, so $k=1-(0.1+0.3+0.2)$.",
                working: "k=0.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0.4$",
            commonErrors: ["Subtracting only some of the probabilities."],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The random variable $X$ has the distribution\n\n| $x$ | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| $\\mathrm{P}(X=x)$ | 0.1 | 0.3 | 0.4 | 0.2 |\n\nFind $\\mathrm{E}(X)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{E}(X)$", answer: 2.7, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply each value by its probability and add.",
                working: "1(0.1)+2(0.3)+3(0.4)+4(0.2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.1+0.6+1.2+0.8=2.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{E}(X)=2.7$",
            commonErrors: [
              "Averaging the $x$ values (2.5) without using the probabilities.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "At a fair, a player pays $\\$4$ to roll a fair six-sided die. If the die shows 6 the player wins $\\$12$; if it shows 4 or 5 the player wins $\\$3$; otherwise the player wins nothing.\n\n**(a)** Find the expected prize.\n\n**(b)** Find the player's expected gain per game.\n\n**(c)** The game is played 300 times. Find the organizer's expected profit.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Expected prize ($\\$$)", answer: 3 },
              { label: "(b) Expected gain ($\\$$)", answer: -1 },
              { label: "(c) Organizer's expected profit ($\\$$)", answer: 300 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Prizes $12$, $3$, $0$ occur with probabilities $\\frac16,\\frac26,\\frac36$.",
                working:
                  "12\\left(\\tfrac16\\right)+3\\left(\\tfrac26\\right)+0\\left(\\tfrac36\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "2+1=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the entry fee.",
                working: "3-4=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The organizer gains $\\$1$ per game on average, so over 300 games the expected profit is 300 dollars.",
                working: "300\\times1=300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\$3$ (b) $-\\$1$ (c) $\\$300$",
            commonErrors: ["Ignoring the entry fee when finding the gain."],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A spinner shows the score $X\\in\\{1,2,3,4\\}$ with $\\mathrm{P}(X=x)=k(5-x)$. A player pays $\\$2.50$ to spin once and receives $\\$X$.",
          parts: [
            { label: "a", prompt: "Show that $k=0.1$.", marks: 2 },
            { label: "b", prompt: "Find $\\mathrm{P}(X\\ge2)$.", marks: 1 },
            { label: "c", prompt: "Find $\\mathrm{E}(X)$.", marks: 2 },
            {
              label: "d",
              prompt: "Find the expected gain of the player per spin.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Determine the entry fee that would make the game fair.",
              marks: 1,
            },
            {
              label: "f",
              prompt: "Interpret your answer to (d) in context.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(b) $\\mathrm{P}(X\\ge2)$",
                answer: 0.6,
                tolerance: 0.0005,
              },
              { label: "(c) $\\mathrm{E}(X)$", answer: 2, tolerance: 0.0005 },
              {
                label: "(d) Expected gain ($\\$$)",
                answer: -0.5,
                tolerance: 0.0005,
              },
              {
                label: "(e) Fair entry fee ($\\$$)",
                answer: 2,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
              {
                kind: "definition",
                name: "Fair game",
                statement: "Expected gain is zero.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The probabilities are $4k,3k,2k,k$ and sum to 1.",
                working: "4k+3k+2k+k=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve (AG).",
                working: "10k=1\\Rightarrow k=0.1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract $\\mathrm{P}(X=1)=0.4$ from 1.",
                working: "1-0.4=0.6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Probabilities are $0.4,0.3,0.2,0.1$.",
                working: "1(0.4)+2(0.3)+3(0.2)+4(0.1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.4+0.6+0.6+0.4=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Expected prize minus the fee.",
                working: "2-2.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "-0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "A fair game has expected gain 0, so the fee equals $\\mathrm{E}(X)$.",
                working: "\\$2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "f",
                reasoning: "On average a player loses $\\$0.50$ per spin.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "f",
                reasoning:
                  "Over many spins the organizer makes about 50 cents profit per spin; the game is not fair to the player.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $k=0.1$ (b) 0.6 (c) 2 (d) $-\\$0.50$ (e) $\\$2$ (f) the player loses 50 cents per spin on average",
            commonErrors: [
              "Using $k=1$ because the weights $4,3,2,1$ are treated as probabilities.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The random variable $X$ has $\\mathrm{P}(X=1)=0.2$, $\\mathrm{P}(X=2)=0.3$, $\\mathrm{P}(X=3)=0.1$ and $\\mathrm{P}(X=4)=k$. Find $k$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.6$" },
              { id: "b", text: "$0.4$" },
              { id: "c", text: "$0.5$" },
              { id: "d", text: "$0.3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The probabilities sum to 1, so $k=1-(0.2+0.3+0.1)$.",
                working: "k=0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.4$",
            commonErrors: ["Subtracting only two of the known probabilities."],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The random variable $X$ takes values 1, 2, 3 with probabilities $0.2$, $0.5$, $0.3$ respectively. Find $\\mathrm{E}(X)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.5$" },
              { id: "b", text: "$2.0$" },
              { id: "c", text: "$2.1$" },
              { id: "d", text: "$2.2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply each value by its probability and add.",
                working: "1(0.2)+2(0.5)+3(0.3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.2+1+0.9=2.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $2.1$",
            commonErrors: [
              "Averaging the values (2.0) without using the probabilities.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a valid probability distribution for a random variable $X$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\mathrm{P}(X=0)=0.3$, $\\mathrm{P}(X=1)=0.3$, $\\mathrm{P}(X=2)=0.3$, $\\mathrm{P}(X=3)=0.3$",
              },
              {
                id: "b",
                text: "$\\mathrm{P}(X=0)=0.1$, $\\mathrm{P}(X=1)=0.2$, $\\mathrm{P}(X=2)=0.3$, $\\mathrm{P}(X=3)=0.5$",
              },
              {
                id: "c",
                text: "$\\mathrm{P}(X=0)=0.2$, $\\mathrm{P}(X=1)=0.3$, $\\mathrm{P}(X=2)=0.4$, $\\mathrm{P}(X=3)=0.2$",
              },
              {
                id: "d",
                text: "$\\mathrm{P}(X=0)=0.4$, $\\mathrm{P}(X=1)=0.3$, $\\mathrm{P}(X=2)=0.2$, $\\mathrm{P}(X=3)=0.1$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
            ],
            steps: [
              {
                reasoning: "Check the sum of probabilities in each option.",
                working: "(a)\\ 1.1,\\ (b)\\ 1.1,\\ (c)\\ 1.0,\\ (d)\\ 1.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only option (c) sums to 1.",
                working: "0.4+0.3+0.2+0.1=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Only checking that probabilities are between 0 and 1 and forgetting the sum.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a game a player pays an entry fee and receives a prize $X$. The expected prize is $5$ and the expected gain is zero. Find the entry fee.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$10$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fair game",
                statement: "Expected gain $=\\mathrm{E}(X)-c=0$",
              },
            ],
            steps: [
              {
                reasoning: "Expected gain is expected prize minus fee.",
                working: "\\mathrm{E}(X)-c=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for the fee.",
                working: "c=\\mathrm{E}(X)=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $5$",
            commonErrors: [
              "Adding the fee to the expected prize instead of equating them.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A random variable $X$ has $\\mathrm{E}(X)=3.2$. Which statement best interprets this value?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The most likely value of $X$ is 3.2." },
              { id: "b", text: "$\\mathrm{P}(X=3.2)=1$." },
              {
                id: "c",
                text: "Over many repetitions, the average value of $X$ is 3.2.",
              },
              { id: "d", text: "$X$ always equals 3.2." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)$ is the long-run mean of $X$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expected value is a weighted average, not a guaranteed outcome.",
                working: "\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Option (b) correctly describes the long-run average.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Interpreting $\\mathrm{E}(X)$ as the value $X$ takes most often.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The random variable $X$ has the distribution\n\n| $x$ | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| $\\mathrm{P}(X=x)$ | 0.2 | 0.3 | 0.4 | 0.1 |\n\nFind $\\mathrm{P}(X\\ge2)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.5$" },
              { id: "b", text: "$0.9$" },
              { id: "c", text: "$0.6$" },
              { id: "d", text: "$0.4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "Probabilities of disjoint outcomes add.",
              },
            ],
            steps: [
              {
                reasoning: "Add the probabilities for $x=2$ and $x=3$.",
                working: "0.4+0.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $0.5$",
            commonErrors: ["Including $\\mathrm{P}(X=1)$ and giving $0.9$."],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The random variable $X$ has the distribution\n\n| $x$ | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| $\\mathrm{P}(X=x)$ | 0.2 | 0.3 | 0.35 | 0.15 |\n\nFind $\\mathrm{E}(X)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{E}(X)$", answer: 1.45, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply each value by its probability and add.",
                working: "0(0.2)+1(0.3)+2(0.35)+3(0.15)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.3+0.7+0.45=1.45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{E}(X)=1.45$",
            commonErrors: [
              "Summing the probabilities (1.0) instead of weighting by $x$.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The random variable $X$ takes values 1, 2, 3, 4 with $\\mathrm{P}(X=x)=kx$ for an unknown constant $k$.\n\n**(a)** Find $k$.\n\n**(b)** Find $\\mathrm{E}(X)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $k$", answer: 0.1, tolerance: 0.0005 },
              { label: "(b) $\\mathrm{E}(X)$", answer: 3, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "The probabilities are $k,2k,3k,4k$ and sum to 1.",
                working: "k+2k+3k+4k=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $k$.",
                working: "10k=1\\Rightarrow k=0.1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Probabilities are $0.1,0.2,0.3,0.4$; weight each value by its probability.",
                working: "1(0.1)+2(0.2)+3(0.3)+4(0.4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.1+0.4+0.9+1.6=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $k=0.1$ (b) $\\mathrm{E}(X)=3$",
            commonErrors: [
              "Writing the probabilities as $0.1,0.2,0.3,0.4$ but forgetting they must be multiplied by the $x$ values.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "At a charity stall a player pays 3 dollars to roll a fair six-sided die. If the die shows 6 the player wins 10 dollars; if it shows 4 or 5 the player wins 4 dollars; otherwise the player wins nothing.\n\n**(a)** Find the expected prize.\n\n**(b)** Find the player's expected gain per game.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Expected prize (dollars)", answer: 3 },
              { label: "(b) Expected gain (dollars)", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Prizes 10, 4, 0 occur with probabilities $\\frac16,\\frac26,\\frac36$.",
                working:
                  "10\\left(\\tfrac16\\right)+4\\left(\\tfrac26\\right)+0\\left(\\tfrac36\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{10}{6}+\\frac{8}{6}=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the entry fee from the expected prize.",
                working: "3-3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "0", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 3 dollars (b) 0 dollars — the game is fair",
            commonErrors: [
              "Treating the prize for 4 or 5 as a single outcome with probability $\\frac16$.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The random variable $X$ takes values 0, 1, 2, 3 with $\\mathrm{P}(X=0)=0.1$, $\\mathrm{P}(X=1)=0.2$, $\\mathrm{P}(X=2)=k$ and $\\mathrm{P}(X=3)=0.4$.\n\n**(a)** Find $k$.\n\n**(b)** Find $\\mathrm{E}(X)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $k$", answer: 0.3, tolerance: 0.0005 },
              { label: "(b) $\\mathrm{E}(X)$", answer: 2, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "The probabilities sum to 1.",
                working: "0.1+0.2+k+0.4=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $k$.",
                working: "k=0.3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Weight each value by its probability.",
                working: "0(0.1)+1(0.2)+2(0.3)+3(0.4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.2+0.6+1.2=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $k=0.3$ (b) $\\mathrm{E}(X)=2$",
            commonErrors: [
              "Forgetting the value 0 contributes nothing but still counting its probability in $k$.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A spinner shows the score $X\\in\\{1,2,3,4\\}$ with $\\mathrm{P}(X=x)=k(5-x)$. A player pays 2 dollars to spin once and receives $X$ dollars.",
          parts: [
            { label: "a", prompt: "Show that $k=\\frac1{11}$.", marks: 2 },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(X\\ge3)$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{E}(X)$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the expected gain of the player per spin, to 3 significant figures.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Find the entry fee that would make the game fair.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sum of probabilities",
                statement: "$\\sum\\mathrm{P}(X=x)=1$",
              },
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
              {
                kind: "definition",
                name: "Fair game",
                statement: "Expected gain is zero.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The probabilities are $4k,3k,2k,k$ and sum to 1.",
                working: "4k+3k+2k+k=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve (AG).",
                working: "11k=1\\Rightarrow k=\\frac1{11}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add the probabilities for $x=3$ and $x=4$.",
                working: "\\frac2{11}+\\frac1{11}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\frac3{11}=0.273",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Weight each value by its probability $\\frac{5-x}{11}$.",
                working: "\\frac{4+6+6+4}{11}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\frac{20}{11}=1.82",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Expected prize minus the fee.",
                working: "1.818-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "A fair game has expected gain 0, so the fee equals $\\mathrm{E}(X)$.",
                working: "\\frac{20}{11}=1.82\\text{ dollars}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $k=\\frac1{11}$ (b) 0.273 (c) 1.82 (d) $-0.182$ (e) $1.82$ dollars",
            commonErrors: [
              "Using $k=1$ because the weights $4,3,2,1$ are treated as probabilities.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A game pays out the amount $X$ shown by a spinner, where $X$ takes values 0, 1, 2, 3 with probabilities 0.4, 0.3, 0.2, 0.1 respectively. A player pays 1.5 dollars per game.",
          parts: [
            { label: "a", prompt: "Find $\\mathrm{E}(X)$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the player's expected gain per game.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The game is played 400 times. Find the organizer's expected profit.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$\\mathrm{E}(X)=\\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Multiply each payout by its probability and add.",
                working: "0(0.4)+1(0.3)+2(0.2)+3(0.1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.3+0.4+0.3=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Expected gain is expected prize minus fee.",
                working: "1-1.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "-0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The organizer gains 0.5 dollars per game on average, so over 400 games the expected profit is 200 dollars.",
                working: "400\\times0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1$ (b) $-0.5$ dollars (c) 200 dollars",
            commonErrors: ["Forgetting the entry fee when finding the gain."],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The random variable $X$ has the distribution shown. Find $\\mathrm{E}(X)$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Distribution of $X$",
                columns: ["$x$", "$0$", "$1$", "$2$", "$3$", "$4$"],
                rows: [
                  [
                    "$\\mathrm{P}(X=x)$",
                    "$0.1$",
                    "$0.2$",
                    "$0.3$",
                    "$0.2$",
                    "$k$",
                  ],
                ],
              },
            ],
            caption: "First use $\\sum \\mathrm{P}(X=x) = 1$ to find $k$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\mathrm{E}(X)$", answer: 2.2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sum of probabilities and expected value",
                statement:
                  "$\\sum \\mathrm{P}(X=x) = 1$ and $\\mathrm{E}(X) = \\sum x\\,\\mathrm{P}(X=x)$",
              },
            ],
            steps: [
              {
                reasoning: "Find $k$ from the sum of probabilities.",
                working: "k = 1 - (0.1+0.2+0.3+0.2) = 0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute each $x\\,\\mathrm{P}(X=x)$ term.",
                working:
                  "0(0.1)=0,\\ 1(0.2)=0.2,\\ 2(0.3)=0.6,\\ 3(0.2)=0.6,\\ 4(0.2)=0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the terms.",
                working: "0 + 0.2 + 0.6 + 0.6 + 0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "$\\mathrm{E}(X) = 2.2$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{E}(X) = 2.2$",
            commonErrors: [
              "Forgetting to find $k$ first.",
              "Adding probabilities instead of $x\\,\\mathrm{P}(X=x)$ terms.",
            ],
          },
        },
        {
          id: "aisl-u5-discrete-rv-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A game costs $\\$2$ to play. The table shows the prize $X$ and its probability. Is the game fair for the player?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Prize distribution",
                columns: ["Prize $x$ ($\\$$)", "$0$", "$2$", "$5$", "$10$"],
                rows: [
                  ["$\\mathrm{P}(X=x)$", "$0.5$", "$0.3$", "$0.15$", "$0.05$"],
                ],
              },
            ],
            caption: "Expected prize $\\mathrm{E}(X)$ vs the $\\$2$ entry fee.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fair — $\\mathrm{E}(X) = 2$" },
              {
                id: "b",
                text: "Unfair — $\\mathrm{E}(X) = 2.45 > 2$, player gains on average",
              },
              {
                id: "c",
                text: "Unfair — $\\mathrm{E}(X) = 1.85 < 2$, player loses on average",
              },
              { id: "d", text: "Cannot tell without more games" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fair game",
                statement: "Fair $\\iff \\mathrm{E}(X) = c$ (entry fee).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compute the expected prize: $\\mathrm{E}(X) = 0(0.5) + 2(0.3) + 5(0.15) + 10(0.05) = 0.6 + 0.75 + 0.5$.",
                working: "E(X) = 0.6 + 0.75 + 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate: $\\mathrm{E}(X) = 1.85 < 2$, so expected gain is $-0.15$ — unfair, the player loses on average.",
                working: "E(X) - c = 1.85 - 2 = -0.15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Unfair — player loses $\\$0.15$ on average",
            commonErrors: [
              "Adding probabilities instead of $x\\,\\mathrm{P}(X=x)$ terms.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u5-binomial",
      title: "The binomial distribution",
      skill:
        "Recognise binomial situations and calculate probabilities, including cumulative probabilities, with a GDC.",
      lesson: {
        sections: [
          {
            heading: "When is X binomial?",
            body: "$X\\sim\\mathrm{B}(n,p)$ when there is a fixed number $n$ of trials, each trial has two outcomes (success or failure), the probability $p$ of success is constant, and the trials are independent. Then $\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$, with mean $\\mathrm{E}(X)=np$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Binomial conditions checklist",
                  columns: ["Condition", "Required"],
                  rows: [
                    ["Number of trials", "Fixed $n$"],
                    ["Outcomes per trial", "Exactly two (success/failure)"],
                    ["Success probability", "Constant $p$ every trial"],
                    ["Trials", "Independent of each other"],
                  ],
                },
              ],
              caption:
                "All four conditions must hold for $X \\sim \\mathrm{B}(n,p)$.",
            },
          },
          {
            heading: "Using the GDC",
            body: "Use binomial pdf for $\\mathrm{P}(X=k)$ and binomial cdf for $\\mathrm{P}(X\\le k)$. For 'at least' use the complement: $\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$. Write the model and what is being calculated, then the answer to 3 significant figures.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "GDC binomial commands",
                  columns: ["Quantity wanted", "GDC function"],
                  rows: [
                    ["$\\mathrm{P}(X = k)$", "binomial pdf"],
                    ["$\\mathrm{P}(X \\le k)$", "binomial cdf"],
                    [
                      "$\\mathrm{P}(X \\ge k)$",
                      "$1 - \\mathrm{P}(X \\le k-1)$",
                    ],
                    ["$\\mathrm{E}(X)$", "$np$"],
                  ],
                },
              ],
              caption:
                "Choose pdf for exact values, cdf for cumulative probabilities.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Binomial probability",
            statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
          },
          { name: "Mean", statement: "$\\mathrm{E}(X)=np$" },
        ],
        workedExample: {
          problem: "$X\\sim\\mathrm{B}(10,0.2)$. Find $\\mathrm{P}(X\\ge2)$.",
          solution:
            "$\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)=1-(0.1074+0.2684)=0.624$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Components of the calculation",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\mathrm{P}(X=0)$", "$0.8^{10} = 0.1074$"],
                  ["$\\mathrm{P}(X=1)$", "$10(0.2)(0.8)^9 = 0.2684$"],
                  ["$\\mathrm{P}(X\\le1)$", "$0.3758$"],
                  ["$\\mathrm{P}(X\\ge2)$", "$1 - 0.3758 = 0.624$"],
                ],
              },
            ],
            caption: "'At least 2' is the complement of '0 or 1'.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-binomial-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which situation is best modelled by a binomial distribution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The number of cards drawn from a pack, without replacement, until an ace appears.",
              },
              { id: "b", text: "The time taken for a bus to arrive." },
              {
                id: "c",
                text: "The number of sixes in 15 rolls of a fair die.",
              },
              { id: "d", text: "The heights of 15 students." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial conditions",
                statement:
                  "Fixed $n$, two outcomes, constant $p$, independent trials.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rolling a die 15 times has a fixed number of independent trials with constant success probability $\\frac16$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Choosing (a), where trials are dependent and $n$ is not fixed.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{B}(5,0.4)$. Find $\\mathrm{P}(X=2)$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{P}(X=2)$", answer: 0.346, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $n=5$, $k=2$, $p=0.4$ (or use binomial pdf).",
                working: "\\binom52(0.4)^2(0.6)^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "10\\times0.16\\times0.216=0.3456\\approx0.346",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.346$",
            commonErrors: ["Omitting the binomial coefficient $\\binom52=10$."],
          },
        },
        {
          id: "aisl-u5-binomial-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A seed germinates with probability $0.35$. Twelve seeds are planted and the number that germinate is $X$.\n\n**(a)** Write down the distribution of $X$.\n\n**(b)** Find $\\mathrm{P}(X=4)$.\n\n**(c)** Find $\\mathrm{P}(X\\ge5)$.\n\nGive answers to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(b) $\\mathrm{P}(X=4)$",
                answer: 0.237,
                tolerance: 0.0006,
              },
              {
                label: "(c) $\\mathrm{P}(X\\ge5)$",
                answer: 0.417,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fixed number of independent trials with constant probability.",
                working: "X\\sim\\mathrm{B}(12,0.35)",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Binomial pdf.",
                working: "\\mathrm{P}(X=4)=0.237",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the complement and binomial cdf.",
                working: "1-\\mathrm{P}(X\\le4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "1-0.5833=0.417",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\mathrm{B}(12,0.35)$ (b) 0.237 (c) 0.417",
            commonErrors: [
              "Using $1-\\mathrm{P}(X\\le5)$ for $\\mathrm{P}(X\\ge5)$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A multiple-choice test has 20 questions, each with four options. A student guesses every answer, so the number of correct answers is $X\\sim\\mathrm{B}(20,0.25)$. A pass requires at least 8 correct answers.",
          parts: [
            { label: "a", prompt: "Find $\\mathrm{E}(X)$.", marks: 1 },
            {
              label: "b",
              prompt:
                "Find the probability that the student gets exactly 5 questions correct, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that the student passes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Five students each guess every answer independently. Find the probability that exactly two of them pass. Use the unrounded value of the pass probability and give your answer to 3 significant figures.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "The teacher wants the probability of passing by guessing to be less than $1\\%$. Find the smallest pass mark that achieves this.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\mathrm{E}(X)$", answer: 5 },
              {
                label: "(b) $\\mathrm{P}(X=5)$",
                answer: 0.202,
                tolerance: 0.0006,
              },
              {
                label: "(c) $\\mathrm{P}(X\\ge8)$",
                answer: 0.102,
                tolerance: 0.0006,
              },
              {
                label: "(d) P(exactly two pass)",
                answer: 0.0751,
                tolerance: 0.00006,
              },
              { label: "(e) Smallest pass mark", answer: 11 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean of binomial",
                statement: "$\\mathrm{E}(X)=np$",
              },
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use $np$.",
                working: "20\\times0.25=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Binomial pdf with $n=20$, $p=0.25$, $k=5$.",
                working: "\\binom{20}{5}(0.25)^5(0.75)^{15}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.202",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Complement of $\\mathrm{P}(X\\le7)$.",
                working: "1-\\mathrm{P}(X\\le7)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.102",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Model the number of students passing as $Y\\sim\\mathrm{B}(5,0.10181)$.",
                working: "Y\\sim\\mathrm{B}(5,0.10181)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Substitute.",
                working: "\\binom52(0.10181)^2(0.89819)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.0751",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Find $\\mathrm{P}(X\\ge k)$ for increasing $k$: $\\mathrm{P}(X\\ge10)=0.0139$ is too large, but $\\mathrm{P}(X\\ge11)=0.00394<0.01$.",
                working:
                  "\\mathrm{P}(X\\ge10)=0.0139,\\quad\\mathrm{P}(X\\ge11)=0.00394",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "The smallest pass mark is 11.",
                working: "11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 0.202 (c) 0.102 (d) 0.0751 (e) 11",
            commonErrors: [
              "Using $\\mathrm{P}(X>8)$ instead of $\\mathrm{P}(X\\ge8)$ for 'at least 8'.",
            ],
            examinerNote:
              "In (d), 0.0753 is accepted if the pass probability is rounded to 0.102 (FT).",
          },
        },
        {
          id: "aisl-u5-binomial-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which situation is best modelled by a binomial distribution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The sum of the scores when 10 fair dice are rolled.",
              },
              {
                id: "b",
                text: "The number of aces among 10 cards drawn from a pack without replacement.",
              },
              {
                id: "c",
                text: "The number of defective widgets in a batch of 30, where each widget is independently defective with probability $0.05$.",
              },
              {
                id: "d",
                text: "The number of goals scored in a football match.",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial conditions",
                statement:
                  "Fixed $n$, two outcomes, constant $p$, independent trials.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Option (b) has a fixed number of independent trials with constant success probability $0.05$.",
                working: "n=30,\\ p=0.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Option (a) is without replacement, (c) has more than two outcomes per trial, and (d) is not a fixed number of trials.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Choosing (a), where trials are dependent."],
          },
        },
        {
          id: "aisl-u5-binomial-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A student claims that drawing 10 cards from a pack without replacement and counting the aces can be modelled by $\\mathrm{B}(10,\\frac4{52})$. Which binomial condition fails?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The probability of success is not constant between trials.",
              },
              { id: "b", text: "There are more than two outcomes per trial." },
              { id: "c", text: "The number of trials is not fixed." },
              { id: "d", text: "The trials are not independent." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial conditions",
                statement: "Trials must be independent with constant $p$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without replacement, each draw changes the composition of the pack, so later draws depend on earlier ones.",
                working:
                  "\\mathrm{P}(\\text{ace})\\ \\text{changes after each draw}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The violated condition is independence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** The trials are not independent",
            commonErrors: [
              "Saying the probability is not constant when the deeper issue is dependence between trials.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{B}(15,0.2)$. Find $\\mathrm{E}(X)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$3.5$" },
              { id: "d", text: "$3$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean of binomial",
                statement: "$\\mathrm{E}(X)=np$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the number of trials by the success probability.",
                working: "15\\times0.2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "3", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(d)** $3$",
            commonErrors: ["Using $n+p$ or $np^2$ instead of $np$."],
          },
        },
        {
          id: "aisl-u5-binomial-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{B}(4,0.5)$. Find $\\mathrm{P}(X=0)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.5$" },
              { id: "b", text: "$0.0625$" },
              { id: "c", text: "$0.125$" },
              { id: "d", text: "$0.25$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "No successes means all four trials fail, each with probability $1-p=0.5$.",
                working: "\\mathrm{P}(X=0)=(0.5)^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.0625",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.0625$",
            commonErrors: [
              "Using $p^4$ instead of $(1-p)^4$ for zero successes.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For $X\\sim\\mathrm{B}(10,0.3)$, which expression gives $\\mathrm{P}(X\\ge3)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathrm{P}(X\\le7)$" },
              { id: "b", text: "$1-\\mathrm{P}(X\\le2)$" },
              { id: "c", text: "$1-\\mathrm{P}(X\\le3)$" },
              { id: "d", text: "$\\mathrm{P}(X=3)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$",
              },
            ],
            steps: [
              {
                reasoning: "The complement of at least 3 is at most 2.",
                working: "\\mathrm{P}(X\\ge3)=1-\\mathrm{P}(X\\le2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match the correct expression.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $1-\\mathrm{P}(X\\le2)$",
            commonErrors: [
              "Using $1-\\mathrm{P}(X\\le3)$, which excludes $X=3$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A student guesses all answers on a 20-question test where each question has 5 options. Which model describes the number of correct answers $X$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathrm{B}(20,0.2)$" },
              { id: "b", text: "$\\mathrm{B}(5,0.2)$" },
              { id: "c", text: "$\\mathrm{B}(20,0.04)$" },
              { id: "d", text: "$\\mathrm{B}(20,0.8)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial distribution",
                statement:
                  "$X\\sim\\mathrm{B}(n,p)$ counts successes in $n$ trials with probability $p$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There are 20 fixed independent trials, one per question.",
                working: "n=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each guess is correct with probability $\\frac15=0.2$.",
                working: "p=0.2\\Rightarrow\\mathrm{B}(20,0.2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\mathrm{B}(20,0.2)$",
            commonErrors: [
              "Using $p=0.8$, the probability of an incorrect answer.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{B}(8,0.5)$. Find $\\mathrm{P}(X=3)$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{P}(X=3)$", answer: 0.219, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $n=8$, $k=3$, $p=0.5$ (or use binomial pdf).",
                working: "\\binom83(0.5)^3(0.5)^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "56\\times0.00390625=0.21875\\approx0.219",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.219$",
            commonErrors: ["Omitting the binomial coefficient $\\binom83=56$."],
          },
        },
        {
          id: "aisl-u5-binomial-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{B}(10,0.3)$.\n\n**(a)** Find $\\mathrm{P}(X\\le2)$, to 3 significant figures.\n\n**(b)** Find $\\mathrm{P}(X\\ge8)$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(X\\le2)$",
                answer: 0.383,
                tolerance: 0.0006,
              },
              {
                label: "(b) $\\mathrm{P}(X\\ge8)$",
                answer: 0.00159,
                tolerance: 0.00001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$",
              },
            ],
            steps: [
              {
                reasoning: "Use binomial cdf for $\\mathrm{P}(X\\le2)$.",
                working: "\\mathrm{P}(X\\le2)=0.3828",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 s.f.",
                working: "0.383",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Sum the tail or use the complement.",
                working: "1-\\mathrm{P}(X\\le7)=0.00159",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.00159",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.383 (b) 0.00159",
            commonErrors: [
              "Using $1-\\mathrm{P}(X\\le8)$ for $\\mathrm{P}(X\\ge8)$, which excludes $X=8$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{B}(6,0.4)$.\n\n**(a)** Find $\\mathrm{P}(X\\ge4)$, to 3 significant figures.\n\n**(b)** Find $\\mathrm{E}(X)$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(X\\ge4)$",
                answer: 0.179,
                tolerance: 0.0006,
              },
              { label: "(b) $\\mathrm{E}(X)$", answer: 2.4, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge4)=1-\\mathrm{P}(X\\le3)$",
              },
              {
                kind: "formula",
                name: "Mean of binomial",
                statement: "$\\mathrm{E}(X)=np$",
              },
            ],
            steps: [
              {
                reasoning: "Use the complement and binomial cdf.",
                working: "1-\\mathrm{P}(X\\le3)=1-0.8208",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.179",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply trials by success probability.",
                working: "6\\times0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "2.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.179 (b) 2.4",
            commonErrors: [
              "Using $1-\\mathrm{P}(X\\le4)$, which gives $\\mathrm{P}(X\\ge5)$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{B}(12,0.25)$.\n\n**(a)** Find $\\mathrm{P}(X=3)$, to 3 significant figures.\n\n**(b)** Find $\\mathrm{P}(X\\le2)$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(X=3)$",
                answer: 0.258,
                tolerance: 0.0006,
              },
              {
                label: "(b) $\\mathrm{P}(X\\le2)$",
                answer: 0.391,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
              },
            ],
            steps: [
              {
                reasoning: "Binomial pdf with $n=12$, $k=3$, $p=0.25$.",
                working: "\\binom{12}{3}(0.25)^3(0.75)^9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "220\\times0.015625\\times0.07508=0.258",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Binomial cdf for $\\mathrm{P}(X\\le2)$.",
                working: "\\mathrm{P}(X\\le2)=0.3907",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.391",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.258 (b) 0.391",
            commonErrors: [
              "Using $\\mathrm{P}(X<2)$ instead of $\\mathrm{P}(X\\le2)$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A gardener plants 12 seeds. Each seed germinates independently with probability $0.3$. The number of seeds that germinate is $X$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the distribution of $X$.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(X=3)$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(X\\ge5)$, to 3 significant figures.",
              marks: 2,
            },
            { label: "d", prompt: "Find $\\mathrm{E}(X)$.", marks: 1 },
            {
              label: "e",
              prompt:
                "Find $\\mathrm{P}(X=3\\mid X\\ge3)$, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial distribution",
                statement:
                  "$X\\sim\\mathrm{B}(n,p)$ counts successes in $n$ independent trials.",
              },
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Fixed number of independent trials with constant probability.",
                working: "X\\sim\\mathrm{B}(12,0.3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Binomial pdf with $n=12$, $k=3$, $p=0.3$.",
                working: "\\binom{12}{3}(0.3)^3(0.7)^9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.240",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Complement of $\\mathrm{P}(X\\le4)$.",
                working: "1-\\mathrm{P}(X\\le4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "1-0.7242=0.276",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Use $np$.",
                working: "12\\times0.3=3.6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Restrict to $X\\ge3$: $\\mathrm{P}(X\\ge3)=1-0.01384-0.07118-0.16780=0.7472$.",
                working: "\\frac{0.2397}{0.7472}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "0.321",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\mathrm{B}(12,0.3)$ (b) 0.240 (c) 0.276 (d) 3.6 (e) 0.321",
            commonErrors: [
              "Using $\\mathrm{P}(X\\le4)$ as the numerator in (e).",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A machine produces components, and each component is independently defective with probability $0.08$. A quality inspector checks a batch of 25 components. The number of defective components is $X$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the distribution of $X$.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the probability that no components are defective, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that at least one component is defective, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the probability that exactly two components are defective, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the expected number of defective components in the batch.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Binomial distribution",
                statement:
                  "$X\\sim\\mathrm{B}(n,p)$ counts successes in $n$ independent trials.",
              },
              {
                kind: "formula",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge1)=1-\\mathrm{P}(X=0)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Fixed number of independent trials with constant probability.",
                working: "X\\sim\\mathrm{B}(25,0.08)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "All 25 components are non-defective.",
                working: "(0.92)^{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.124",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Complement of zero defectives.",
                working: "1-0.1244",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.876",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Binomial pdf with $n=25$, $k=2$, $p=0.08$.",
                working: "\\binom{25}{2}(0.08)^2(0.92)^{23}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "300\\times0.0064\\times0.147=0.282",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Use $np$.",
                working: "25\\times0.08=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\mathrm{B}(25,0.08)$ (b) 0.124 (c) 0.876 (d) 0.282 (e) 2",
            commonErrors: [
              "Using $0.08^2$ without the binomial coefficient in (d).",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "$X \\sim \\mathrm{B}(8, 0.25)$. Find $\\mathrm{P}(X = 3)$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Model",
                columns: ["Parameter", "Value"],
                rows: [
                  ["$n$", "$8$"],
                  ["$p$", "$0.25$"],
                  ["$k$", "$3$"],
                ],
              },
            ],
            caption:
              "Use the binomial probability formula or GDC binomial pdf.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{P}(X=3)$", answer: 0.2076, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=k)=\\binom nk p^k(1-p)^{n-k}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $n=8$, $p=0.25$, $k=3$.",
                working: "\\binom{8}{3}(0.25)^3(0.75)^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the binomial coefficient and powers.",
                working: "56 \\times 0.015625 \\times 0.23730",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply (or read binomial pdf on the GDC).",
                working: "$\\mathrm{P}(X=3) \\approx 0.2076$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to 3 significant figures.",
                working: "$0.208$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{P}(X=3) \\approx 0.208$",
            commonErrors: [
              "Using $p = 0.75$ (the failure probability) for the success term.",
              "Omitting $\\binom{8}{3}$.",
            ],
          },
        },
        {
          id: "aisl-u5-binomial-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "$X \\sim \\mathrm{B}(12, 0.2)$. Find $\\mathrm{P}(X \\ge 2)$, giving your answer to 3 significant figures.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Model and strategy",
                columns: ["Quantity", "Value / method"],
                rows: [
                  ["$n$", "$12$"],
                  ["$p$", "$0.2$"],
                  [
                    "Want",
                    "$\\mathrm{P}(X \\ge 2) = 1 - \\mathrm{P}(X \\le 1)$",
                  ],
                ],
              },
            ],
            caption: "Use the complement: 'at least 2' = 'not 0 or 1'.",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(X\\ge2)$",
                answer: 0.725,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Complement for 'at least'",
                statement:
                  "$\\mathrm{P}(X\\ge k) = 1 - \\mathrm{P}(X \\le k-1)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write $\\mathrm{P}(X\\ge2) = 1 - \\mathrm{P}(X\\le1)$.",
                working: "1 - [\\mathrm{P}(X=0) + \\mathrm{P}(X=1)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate $\\mathrm{P}(X=0) = 0.8^{12}$ and $\\mathrm{P}(X=1) = 12(0.2)(0.8)^{11}$ on the GDC.",
                working: "0.0687 + 0.2062 = 0.2749",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract from 1.",
                working: "$1 - 0.2749 = 0.7251$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to 3 significant figures.",
                working: "$0.725$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{P}(X \\ge 2) \\approx 0.725$",
            commonErrors: [
              "Computing $\\mathrm{P}(X\\ge2)$ directly as a long sum and making an arithmetic slip.",
              "Using $1 - \\mathrm{P}(X\\le2)$ — the complement must exclude only $X=0,1$.",
            ],
          },
        },
      ],
    },
  ],
};
