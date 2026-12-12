import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "aisl-u5-lesson-5-3",
  code: "5-3",
  title: "The Normal Distribution",
  goal: "I CAN calculate normal probabilities and find unknown values or parameters using inverse normal with a GDC.",
  standards: ["SL 4.9"],
  vocabulary: [
    {
      term: "Normal distribution",
      definition:
        "A symmetric bell-shaped distribution $X\\sim\\mathrm{N}(\\mu,\\sigma^2)$ with mean $\\mu$ and standard deviation $\\sigma$.",
    },
    {
      term: "Standard normal",
      definition:
        "The distribution $Z\\sim\\mathrm{N}(0,1)$ obtained by $z=\\dfrac{x-\\mu}{\\sigma}$.",
    },
    {
      term: "$z$-score",
      definition:
        "The number of standard deviations a value lies above or below the mean.",
    },
    {
      term: "Normal cdf",
      definition:
        "The GDC function giving $\\mathrm{P}(a<X<b)$ for given $\\mu$ and $\\sigma$.",
    },
    {
      term: "Inverse normal",
      definition:
        "The GDC function that finds $x$ such that $\\mathrm{P}(X<x)$ equals a given probability.",
    },
    {
      term: "Percentile",
      definition:
        "The value below which a stated percentage of the distribution lies.",
    },
  ],
  concepts: [
    {
      id: "aisl-u5-normal-prob",
      title: "Normal probabilities with technology",
      skill:
        "Model data with $\\mathrm{N}(\\mu,\\sigma^2)$ and use normal cdf to find probabilities and expected counts.",
      lesson: {
        sections: [
          {
            heading: "Reading the model",
            body: "$X\\sim\\mathrm{N}(\\mu,\\sigma^2)$ is symmetric about $\\mu$ and the second parameter is the **variance**: $X\\sim\\mathrm{N}(50,16)$ has $\\sigma=4$. About $68\\%$ of values lie within one standard deviation of the mean and $95\\%$ within two. Sketch the bell curve and shade the required region before using the calculator.",
            figure: {
              kind: "graph",
              x: [-4, 4],
              y: [0, 0.45],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [-3.5, 0.001],
                    [-2.5, 0.018],
                    [-1.5, 0.13],
                    [-0.5, 0.35],
                    [0, 0.399],
                    [0.5, 0.35],
                    [1.5, 0.13],
                    [2.5, 0.018],
                    [3.5, 0.001],
                  ],
                  smooth: true,
                  label: "standard normal $\\mathrm{N}(0,1)$",
                },
              ],
              points: [
                { at: [-1, 0], label: "$-\\sigma$" },
                { at: [0, 0], label: "$\\mu$" },
                { at: [1, 0], label: "$+\\sigma$" },
              ],
              caption:
                "The normal curve is symmetric about $\\mu$; about $68\\%$ of the area lies within $\\mu \\pm \\sigma$.",
            },
          },
          {
            heading: "Calculating probabilities",
            body: "Use normal cdf with lower bound, upper bound, $\\mu$ and $\\sigma$. For a one-sided probability use a very large or small bound such as $10^{99}$ or $-10^{99}$. For 'greater than' you can use $1-\\mathrm{P}(X<a)$. Multiply a probability by the sample size to get an expected number. Independent repeated events multiply.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Setting up normal cdf",
                  columns: ["Quantity wanted", "GDC input"],
                  rows: [
                    [
                      "$\\mathrm{P}(a < X < b)$",
                      "lower $a$, upper $b$, $\\mu$, $\\sigma$",
                    ],
                    ["$\\mathrm{P}(X < a)$", "lower $-10^{99}$, upper $a$"],
                    [
                      "$\\mathrm{P}(X > a)$",
                      "lower $a$, upper $10^{99}$ or $1-\\mathrm{P}(X<a)$",
                    ],
                    ["Expected count", "$n \\times \\mathrm{P}$"],
                  ],
                },
              ],
              caption: "Match the bounds to the shaded region on your sketch.",
            },
          },
        ],
        keyFormulas: [
          { name: "Standardizing", statement: "$z=\\dfrac{x-\\mu}{\\sigma}$" },
          {
            name: "Complement",
            statement: "$\\mathrm{P}(X>a)=1-\\mathrm{P}(X<a)$",
          },
        ],
        workedExample: {
          problem: "$X\\sim\\mathrm{N}(60,8^2)$. Find $\\mathrm{P}(X>70)$.",
          solution:
            "$z=\\frac{70-60}{8}=1.25$ and $\\mathrm{P}(Z>1.25)=0.1056$. A GDC gives $0.106$ to 3 s.f.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Standardizing then evaluating",
                columns: ["Step", "Value"],
                rows: [
                  ["$z = \\frac{70-60}{8}$", "$1.25$"],
                  ["$\\mathrm{P}(Z > 1.25)$", "$0.1056$"],
                  ["GDC normal cdf", "$0.106$ (3 s.f.)"],
                ],
              },
            ],
            caption:
              "Standardize first — it reveals how many $\\sigma$ above the mean the bound is.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-normal-prob-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The random variable $X\\sim\\mathrm{N}(50,16)$. Write down the standard deviation of $X$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8$" },
              { id: "b", text: "$16$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Notation",
                statement:
                  "In $\\mathrm{N}(\\mu,\\sigma^2)$ the second parameter is the variance $\\sigma^2$.",
              },
            ],
            steps: [
              {
                reasoning: "The variance is 16, so $\\sigma=\\sqrt{16}=4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 4",
            commonErrors: ["Taking the variance 16 as the standard deviation."],
          },
        },
        {
          id: "aisl-u5-normal-prob-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "The time $T$ minutes for a commuter to reach work is modelled by $T\\sim\\mathrm{N}(60,8^2)$. Find the probability that the journey takes more than 70 minutes, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(T>70)$",
                answer: 0.106,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "$\\mathrm{P}(T>70)=1-\\mathrm{P}(T<70)$ for $T\\sim\\mathrm{N}(60,8^2)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use normal cdf with $\\mu=60$, $\\sigma=8$ (equivalently $z=1.25$).",
                working: "\\mathrm{P}(T>70)=\\mathrm{P}(Z>1.25)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.106",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.106$",
            commonErrors: [
              "Entering the variance 64 as the standard deviation.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The heights of adult women in a city are modelled by $H\\sim\\mathrm{N}(172,7^2)$ cm.\n\n**(a)** Find the probability that a randomly chosen woman is between 165 cm and 180 cm tall.\n\n**(b)** In a sample of 500 women, find the expected number taller than 180 cm.\n\nGive (a) to 3 significant figures and (b) to the nearest whole number.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Probability", answer: 0.715, tolerance: 0.0006 },
              { label: "(b) Expected number", answer: 63, tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected count",
                statement: "Expected number $=n\\times\\mathrm{P}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Normal cdf between 165 and 180 with $\\mu=172$, $\\sigma=7$.",
                working: "\\mathrm{P}(165<H<180)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.715",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Find $\\mathrm{P}(H>180)$, i.e. $\\mathrm{P}(Z>1.143)$, and multiply by 500.",
                working: "500\\times0.1265",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "63.3\\approx63",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.715 (b) 63",
            commonErrors: ["Using $\\mathrm{P}(H<180)$ for 'taller than'."],
          },
        },
        {
          id: "aisl-u5-normal-prob-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The mass of flour in bags filled by a machine is modelled by $M\\sim\\mathrm{N}(502,3^2)$ grams. A bag is underweight if it contains less than 500 g.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a bag is underweight, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that a bag contains more than 505 g, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "In a production run of 4000 bags, find the expected number of underweight bags, to the nearest whole number.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Three bags are chosen at random. Find the probability that none is underweight, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Given that a bag is not underweight, find the probability that it contains more than 505 g, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(underweight)", answer: 0.252, tolerance: 0.0006 },
              {
                label: "(b) $\\mathrm{P}(M>505)$",
                answer: 0.159,
                tolerance: 0.0006,
              },
              {
                label: "(c) Expected underweight bags",
                answer: 1010,
                tolerance: 1,
              },
              {
                label: "(d) P(none underweight)",
                answer: 0.418,
                tolerance: 0.0006,
              },
              {
                label: "(e) Conditional probability",
                answer: 0.212,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "Probabilities for $M\\sim\\mathrm{N}(502,3^2)$ from the GDC.",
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
                reasoning: "Normal cdf with $\\mu=502$, $\\sigma=3$ below 500.",
                working: "\\mathrm{P}(M<500)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.252",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "505 is one standard deviation above the mean.",
                working: "\\mathrm{P}(M>505)=\\mathrm{P}(Z>1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.159",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Multiply the probability by the number of bags.",
                working: "4000\\times0.25249",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "1010",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Bags are independent, each not underweight with probability $1-0.25249$.",
                working: "(0.74751)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.418",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "More than 505 g implies not underweight, so the numerator is $\\mathrm{P}(M>505)$.",
                working: "\\frac{0.15866}{0.74751}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "0.212",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.252 (b) 0.159 (c) 1010 (d) 0.418 (e) 0.212",
            commonErrors: [
              "Using $0.252^3$ in (d), which finds the probability that all three are underweight.",
            ],
            examinerNote: "Accept 1009 or 1010 in (c).",
          },
        },
        {
          id: "aisl-u5-normal-prob-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(40,25)$. Write down the standard deviation of $X$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\pm5$" },
              { id: "b", text: "$12.5$" },
              { id: "c", text: "$25$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Notation",
                statement:
                  "In $\\mathrm{N}(\\mu,\\sigma^2)$ the second parameter is the variance $\\sigma^2$.",
              },
            ],
            steps: [
              {
                reasoning: "The variance is 25, so $\\sigma=\\sqrt{25}$.",
                working: "\\sigma=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A standard deviation is positive.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 5",
            commonErrors: ["Taking the variance 25 as the standard deviation."],
          },
        },
        {
          id: "aisl-u5-normal-prob-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(\\mu,\\sigma^2)$. Find $\\mathrm{P}(X<\\mu)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "It depends on $\\sigma$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$0.5$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement:
                  "A normal distribution is symmetric about its mean $\\mu$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Half the distribution lies below the mean by symmetry.",
                working: "\\mathrm{P}(X<\\mu)=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This holds for any $\\mu$ and $\\sigma$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0.5$",
            commonErrors: [
              "Thinking the probability depends on the value of $\\sigma$.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For $X\\sim\\mathrm{N}(\\mu,\\sigma^2)$, approximately what proportion of values lie within two standard deviations of the mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.90$" },
              { id: "b", text: "$0.99$" },
              { id: "c", text: "$0.68$" },
              { id: "d", text: "$0.95$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Empirical rule",
                statement:
                  "About $68\\%$ within $1\\sigma$, $95\\%$ within $2\\sigma$, $99.7\\%$ within $3\\sigma$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Recall the proportions for the normal distribution.",
                working: "68\\%,\\ 95\\%,\\ 99.7\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two standard deviations corresponds to $95\\%$.",
                working: "0.95",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0.95$",
            commonErrors: [
              "Confusing the $68\\%$ (one $\\sigma$) and $95\\%$ (two $\\sigma$) figures.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(\\mu,\\sigma^2)$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathrm{P}(X<\\mu)=\\mathrm{P}(X>\\mu)$" },
              {
                id: "b",
                text: "$\\mathrm{P}(X>\\mu+\\sigma)=\\mathrm{P}(X<\\mu+\\sigma)$",
              },
              {
                id: "c",
                text: "$\\mathrm{P}(X>\\mu+\\sigma)=\\mathrm{P}(X>\\mu-\\sigma)$",
              },
              {
                id: "d",
                text: "$\\mathrm{P}(X>\\mu)=\\mathrm{P}(X>\\mu+\\sigma)$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement: "A normal distribution is symmetric about $\\mu$.",
              },
            ],
            steps: [
              {
                reasoning: "Symmetry about $\\mu$ makes the two tails equal.",
                working: "\\mathrm{P}(X<\\mu)=\\mathrm{P}(X>\\mu)=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Option (c) states this equality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Confusing the two tails: symmetry gives $\\mathrm{P}(X>\\mu+\\sigma)=\\mathrm{P}(X<\\mu-\\sigma)$, not the equalities in (a) or (b).",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For $X\\sim\\mathrm{N}(50,6^2)$, what does the $z$-score $z=\\frac{x-50}{6}$ represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The variance of $X$." },
              { id: "b", text: "The probability that $X$ equals $x$." },
              {
                id: "c",
                text: "The number of standard deviations $x$ lies above or below the mean.",
              },
              { id: "d", text: "The expected value of $X$." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "$z$-score",
                statement:
                  "$z=\\frac{x-\\mu}{\\sigma}$ measures distance from the mean in standard deviations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dividing by $\\sigma=6$ expresses the distance from 50 in units of standard deviations.",
                working: "z=\\frac{x-\\mu}{\\sigma}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Option (a) states this correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Thinking the $z$-score is a probability."],
          },
        },
        {
          id: "aisl-u5-normal-prob-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(50,7^2)$. Which probability is approximately equal to $0.68$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathrm{P}(36<X<64)$" },
              { id: "b", text: "$\\mathrm{P}(X>57)$" },
              { id: "c", text: "$\\mathrm{P}(X<43)$" },
              { id: "d", text: "$\\mathrm{P}(43<X<57)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Empirical rule",
                statement:
                  "About $68\\%$ of values lie within one standard deviation of the mean.",
              },
            ],
            steps: [
              {
                reasoning: "$\\mu\\pm\\sigma=50\\pm7$, i.e. 43 to 57.",
                working: "50-7=43,\\ 50+7=57",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Within one standard deviation covers about $68\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\mathrm{P}(43<X<57)$",
            commonErrors: [
              "Choosing (b), which is within two standard deviations and covers about $95\\%$.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{N}(50,6^2)$.\n\n**(a)** Find $\\mathrm{P}(44<X<56)$, to 3 significant figures.\n\n**(b)** Find $\\mathrm{P}(X>56)$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(44<X<56)$",
                answer: 0.683,
                tolerance: 0.0006,
              },
              {
                label: "(b) $\\mathrm{P}(X>56)$",
                answer: 0.159,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardizing",
                statement: "$z=\\frac{x-\\mu}{\\sigma}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "44 and 56 are one standard deviation below and above the mean ($z=\\pm1$).",
                working: "\\mathrm{P}(-1<Z<1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with normal cdf.",
                working: "0.6827\\approx0.683",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "By symmetry, $\\mathrm{P}(X>56)=\\frac{1-0.6827}{2}$, or use $\\mathrm{P}(Z>1)$.",
                working: "1-\\mathrm{P}(Z<1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.1587\\approx0.159",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.683 (b) 0.159",
            commonErrors: [
              "Using $36$ (the variance) as the standard deviation.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The temperature $T$ in a greenhouse is modelled by $T\\sim\\mathrm{N}(40,4^2)$ degrees Celsius. Find the probability that the temperature is below 38 degrees, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(T<38)$",
                answer: 0.309,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "$\\mathrm{P}(T<38)=\\mathrm{P}(Z<\\frac{38-40}{4})$",
              },
            ],
            steps: [
              {
                reasoning: "Standardize: $z=\\frac{38-40}{4}=-0.5$.",
                working: "z=-0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with normal cdf.",
                working: "\\mathrm{P}(Z<-0.5)=0.3085\\approx0.309",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.309$",
            commonErrors: [
              "Entering the variance 16 as the standard deviation.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The mass $M$ of flour in bags filled by a machine is modelled by $M\\sim\\mathrm{N}(250,5^2)$ grams.\n\n**(a)** Find the probability that a bag contains more than 260 g, to 3 significant figures.\n\n**(b)** In a production run of 800 bags, find the expected number containing more than 260 g, to the nearest whole number.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(M>260)$",
                answer: 0.0228,
                tolerance: 0.0006,
              },
              { label: "(b) Expected number", answer: 18, tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "Probabilities for $M\\sim\\mathrm{N}(250,5^2)$ from the GDC.",
              },
              {
                kind: "formula",
                name: "Expected count",
                statement: "Expected number $=n\\times\\mathrm{P}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "260 is two standard deviations above the mean ($z=2$).",
                working: "\\mathrm{P}(M>260)=\\mathrm{P}(Z>2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.0228",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply the probability by the number of bags.",
                working: "800\\times0.02275",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "18.2\\approx18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.0228 (b) 18",
            commonErrors: [
              "Using $\\mathrm{P}(M<260)$ instead of $\\mathrm{P}(M>260)$.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Scores on a test are modelled by $X\\sim\\mathrm{N}(70,10^2)$.\n\n**(a)** Find the probability that a score is greater than 85, to 3 significant figures.\n\n**(b)** Find the probability that a score is between 60 and 80, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(X>85)$",
                answer: 0.0668,
                tolerance: 0.0006,
              },
              {
                label: "(b) $\\mathrm{P}(60<X<80)$",
                answer: 0.683,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardizing",
                statement: "$z=\\frac{x-\\mu}{\\sigma}$",
              },
            ],
            steps: [
              {
                reasoning: "85 is $1.5$ standard deviations above the mean.",
                working: "z=\\frac{85-70}{10}=1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\mathrm{P}(Z>1.5)=0.0668",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "60 and 80 are one standard deviation either side of the mean ($z=\\pm1$).",
                working: "\\mathrm{P}(-1<Z<1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.6827\\approx0.683",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.0668 (b) 0.683",
            commonErrors: ["Using $\\mathrm{P}(X>80)$ for 'greater than 85'."],
          },
        },
        {
          id: "aisl-u5-normal-prob-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The time $T$ minutes for a commuter's journey is modelled by $T\\sim\\mathrm{N}(45,7^2)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a journey takes less than 40 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that a journey takes between 40 and 55 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "In 600 journeys, find the expected number taking more than 55 minutes, to the nearest whole number.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Three journeys are made independently. Find the probability that at least one takes more than 55 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the probability that a journey takes more than 55 minutes given that it takes more than 45 minutes, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "Probabilities for $T\\sim\\mathrm{N}(45,7^2)$ from the GDC.",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
              {
                kind: "formula",
                name: "Expected count",
                statement: "Expected number $=n\\times\\mathrm{P}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal cdf below 40 ($z=-0.714$).",
                working: "\\mathrm{P}(T<40)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.238",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract the lower tail from the upper tail.",
                working: "\\mathrm{P}(T<55)-\\mathrm{P}(T<40)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.9235-0.2377=0.686",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$\\mathrm{P}(T>55)=1-0.9235=0.0765$; multiply by 600.",
                working: "600\\times0.0765",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "45.9\\approx46",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Independent journeys: $1-(1-0.0765)^3$.",
                working: "1-(0.9235)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.212",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$\\mathrm{P}(T>45)=0.5$ by symmetry, and $T>55$ implies $T>45$.",
                working: "\\frac{0.0765}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "0.153",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.238 (b) 0.686 (c) 46 (d) 0.212 (e) 0.153",
            commonErrors: [
              "Using $\\mathrm{P}(T>55)$ rather than the conditional ratio in (e).",
            ],
            examinerNote:
              "Accept answers in (a)-(e) within 0.001 of the unrounded values.",
          },
        },
        {
          id: "aisl-u5-normal-prob-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The marks of students in an exam are modelled by $X\\sim\\mathrm{N}(55,12^2)$. A sample of 250 students sits the exam.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a student scores below 45, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that a student scores between 45 and 70, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the expected number of the 250 students scoring above 80, to the nearest whole number.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Three students are chosen at random. Find the probability that at least one scores above 80, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the probability that a student scores above 80 given that they scored above 70, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "Probabilities for $X\\sim\\mathrm{N}(55,12^2)$ from the GDC.",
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
                reasoning: "Normal cdf below 45 ($z=-0.833$).",
                working: "\\mathrm{P}(X<45)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.202",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Subtract the tails: $\\mathrm{P}(X<70)-\\mathrm{P}(X<45)$ with $z=1.25$ for 70.",
                working: "0.8944-0.2023",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.692",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$\\mathrm{P}(X>80)=1-0.9815=0.0185$; multiply by 250.",
                working: "250\\times0.0185",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "4.63\\approx5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Independent students: $1-(1-0.0185)^3$.",
                working: "1-(0.9815)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.0548\\approx0.055",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$\\mathrm{P}(X>70)=1-0.8944=0.1056$ and $X>80$ implies $X>70$.",
                working: "\\frac{0.0185}{0.1056}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "0.175",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.202 (b) 0.692 (c) 5 (d) 0.055 (e) 0.175",
            commonErrors: [
              "Using $\\mathrm{P}(X>80)$ alone instead of dividing by $\\mathrm{P}(X>70)$ in (e).",
            ],
            examinerNote:
              "Accept answers within 0.001 of the unrounded values.",
          },
        },
        {
          id: "aisl-u5-normal-prob-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "$X \\sim \\mathrm{N}(50, 25)$, so $\\mu = 50$ and $\\sigma = 5$. Find $\\mathrm{P}(45 < X < 60)$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Model",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\mu$", "$50$"],
                  ["$\\sigma^2$", "$25 \\Rightarrow \\sigma = 5$"],
                  ["Lower bound", "$45$"],
                  ["Upper bound", "$60$"],
                ],
              },
            ],
            caption:
              "Enter lower $45$, upper $60$, $\\mu = 50$, $\\sigma = 5$ into normal cdf.",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(45<X<60)$",
                answer: 0.8186,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement:
                  "$\\mathrm{P}(a<X<b)$ from normal cdf with bounds $a,b$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check the second parameter is the variance: $\\sigma = \\sqrt{25} = 5$.",
                working: "sigma = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Optionally standardize: $z_1 = \\frac{45-50}{5} = -1$, $z_2 = \\frac{60-50}{5} = 2$.",
                working: "z \\in [-1, 2]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate $\\mathrm{P}(-1 < Z < 2) = \\Phi(2) - \\Phi(-1)$ on the GDC.",
                working: "0.9772 - 0.1587 = 0.8185",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State to 3 significant figures.",
                working: "$0.819$ (accept $0.818$–$0.819$)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{P}(45<X<60) \\approx 0.819$",
            commonErrors: [
              "Using $\\sigma = 25$ instead of $\\sqrt{25} = 5$.",
              "Computing $\\mathrm{P}(X<60) - \\mathrm{P}(X<45)$ with mismatched bounds.",
            ],
          },
        },
        {
          id: "aisl-u5-normal-prob-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Scores on a test are modelled by $X \\sim \\mathrm{N}(100, 64)$. A sample of $500$ students sits the test. Find the expected number scoring above $110$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Model and sample",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\mu$", "$100$"],
                  ["$\\sigma$", "$\\sqrt{64} = 8$"],
                  ["Threshold", "$110$"],
                  ["Sample size", "$500$"],
                ],
              },
            ],
            caption: "Expected count = probability $\\times$ sample size.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Expected number", answer: 52.8, tolerance: 0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected count",
                statement: "Expected number $= n \\times \\mathrm{P}(X > a)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $\\mathrm{P}(X>110)$ with $\\mu=100$, $\\sigma=8$ on the GDC.",
                working:
                  "z = (110-100)/8 = 1.25 \\Rightarrow P \\approx 0.1056",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by the sample size.",
                working: "500 \\times 0.1056 = 52.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "About $53$ students",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Expected number $\\approx 53$",
            commonErrors: [
              "Using $\\sigma = 64$ instead of $\\sigma = 8$.",
              "Reporting the probability $0.106$ instead of the expected count.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u5-inverse-normal",
      title: "Inverse normal problems in context",
      skill:
        "Find a boundary value, or an unknown mean and standard deviation, from given normal probabilities.",
      lesson: {
        sections: [
          {
            heading: "Finding a value from a probability",
            body: "Inverse normal returns $x$ such that $\\mathrm{P}(X<x)=p$ (area to the left). For the top $10\\%$ use $p=0.9$; for the bottom $5\\%$ use $p=0.05$. Sketch first to decide which area is to the left. A result well to the left of the mean should have $p<0.5$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title:
                    "Common inverse-normal values ($Z \\sim \\mathrm{N}(0,1)$)",
                  columns: ["Area to the left $p$", "$z$"],
                  rows: [
                    ["$0.05$", "$-1.645$"],
                    ["$0.10$", "$-1.282$"],
                    ["$0.50$", "$0$"],
                    ["$0.90$", "$1.282$"],
                    ["$0.95$", "$1.645$"],
                    ["$0.99$", "$2.326$"],
                  ],
                },
              ],
              caption:
                "Read off $z$ for the required left-tail area, then $x = \\mu + z\\sigma$.",
            },
          },
          {
            heading: "Finding unknown parameters",
            body: "If $\\mu$ or $\\sigma$ is unknown, standardize: find $z$ for the given probability with the standard normal ($\\mu=0$, $\\sigma=1$), then write $z=\\dfrac{x-\\mu}{\\sigma}$. One unknown needs one equation; two unknowns need two probabilities, giving simultaneous equations (solve with the GDC).",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Two equations for two unknowns",
                  columns: ["Given", "$z$", "Equation $x = \\mu + z\\sigma$"],
                  rows: [
                    [
                      "$\\mathrm{P}(X<40)=0.1587$",
                      "$-1$",
                      "$40 = \\mu - \\sigma$",
                    ],
                    [
                      "$\\mathrm{P}(X<80)=0.8413$",
                      "$1$",
                      "$80 = \\mu + \\sigma$",
                    ],
                    ["Solve", "", "$\\sigma = 20$, $\\mu = 60$"],
                  ],
                },
              ],
              caption:
                "Each probability gives one linear equation in $\\mu$ and $\\sigma$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Inverse standardization", statement: "$x=\\mu+z\\sigma$" },
        ],
        workedExample: {
          problem:
            "$X\\sim\\mathrm{N}(100,15^2)$. Find the value exceeded by only $10\\%$ of the distribution.",
          solution:
            "$\\mathrm{P}(X<k)=0.9$ gives $z=1.2816$, so $k=100+15(1.2816)=119.2$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Finding the top $10\\%$ boundary",
                columns: ["Step", "Value"],
                rows: [
                  ["Left-tail probability", "$0.9$"],
                  ["$z$ for $p=0.9$", "$1.2816$"],
                  ["$k = \\mu + z\\sigma$", "$100 + 15(1.2816) = 119.2$"],
                ],
              },
            ],
            caption:
              "'Exceeded by only $10\\%$' means $90\\%$ of the area is to the left of $k$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-inverse-normal-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For $Z\\sim\\mathrm{N}(0,1)$, the value $k$ satisfies $\\mathrm{P}(Z<k)=0.9$. Which is closest to $k$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.64$" },
              { id: "b", text: "$1.28$" },
              { id: "c", text: "$-1.28$" },
              { id: "d", text: "$0.90$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse normal",
                statement:
                  "Inverse normal gives the value with the stated area to its left.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathrm{P}(Z<k)=0.9>0.5$, so $k$ is positive; inverse normal gives $k=1.28$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $1.28$",
            commonErrors: ["Choosing $1.64$, the value for 0.95."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "Scores on an aptitude test are modelled by $X\\sim\\mathrm{N}(100,15^2)$. The top $10\\%$ of scores qualify for an award. Find the minimum qualifying score, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Minimum score", answer: 119, tolerance: 0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse normal",
                statement: "$\\mathrm{P}(X<k)=0.9$",
              },
            ],
            steps: [
              {
                reasoning: "The top 10% means 90% lie below $k$.",
                working: "\\mathrm{P}(X<k)=0.9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inverse normal with $\\mu=100$, $\\sigma=15$.",
                working: "k=119.2\\approx119",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "119 (3 s.f.)",
            commonErrors: ["Using 0.1 instead of 0.9 and obtaining 80.8."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The random variable $X\\sim\\mathrm{N}(\\mu,\\sigma^2)$ satisfies $\\mathrm{P}(X<20)=0.1$ and $\\mathrm{P}(X>40)=0.2$.\n\nFind $\\sigma$ and $\\mu$, each to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\sigma$", answer: 9.42, tolerance: 0.005 },
              { label: "$\\mu$", answer: 32.1, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardization",
                statement: "$z=\\frac{x-\\mu}{\\sigma}$",
              },
            ],
            steps: [
              {
                reasoning: "Find the two $z$-values from the standard normal.",
                working:
                  "\\frac{20-\\mu}{\\sigma}=-1.2816,\\quad\\frac{40-\\mu}{\\sigma}=0.8416",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the equations to eliminate $\\mu$.",
                working: "\\frac{20}{\\sigma}=2.1231",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\sigma$.",
                working: "\\sigma=9.42",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute back.",
                working: "\\mu=20+1.2816(9.4199)=32.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sigma=9.42$, $\\mu=32.1$",
            commonErrors: [
              "Using $z=+1.28$ for the lower value.",
              "Using $0.2$ rather than $0.8$ for the upper value.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The finishing times of runners in a marathon are modelled by $T\\sim\\mathrm{N}(250,30^2)$ minutes.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a runner finishes in under 210 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The fastest $10\\%$ of runners receive a medal. Find the slowest time that earns a medal, to the nearest minute.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that a runner takes more than 300 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The slowest $2\\%$ are listed as 'did not qualify'. Find the cut-off time, to the nearest minute.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "In a later year the standard deviation is unchanged but the mean changes so that only $5\\%$ of runners take more than 280 minutes. Find the new mean, to the nearest minute.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(T<210)", answer: 0.0912, tolerance: 0.00006 },
              { label: "(b) Medal time (min)", answer: 212, tolerance: 0.5 },
              { label: "(c) P(T>300)", answer: 0.0478, tolerance: 0.00006 },
              { label: "(d) Cut-off (min)", answer: 312, tolerance: 0.5 },
              { label: "(e) New mean (min)", answer: 231, tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement: "Probabilities for $T\\sim\\mathrm{N}(250,30^2)$.",
              },
              {
                kind: "formula",
                name: "Inverse normal",
                statement:
                  "$t=\\mu+z\\sigma$ where $z$ satisfies the stated area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal cdf below 210 ($z=-1.333$).",
                working: "\\mathrm{P}(T<210)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.0912",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The fastest 10% are the lowest times.",
                working: "\\mathrm{P}(T<t)=0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Inverse normal.",
                working: "t=250+30(-1.2816)=211.6\\approx212",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Normal cdf above 300 ($z=1.667$).",
                working: "\\mathrm{P}(T>300)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.0478",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "The slowest 2% means 98% lie below the cut-off.",
                working: "\\mathrm{P}(T<t)=0.98",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Inverse normal.",
                working: "t=250+30(2.0537)=311.6\\approx312",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$\\mathrm{P}(T<280)=0.95$ gives $z=1.6449$, so $\\frac{280-\\mu}{30}=1.6449$.",
                working: "280-\\mu=30(1.6449)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Solve.",
                working: "\\mu=280-49.35=230.65\\approx231",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.0912 (b) 212 min (c) 0.0478 (d) 312 min (e) 231 min",
            commonErrors: [
              "In (e), using $z=-1.645$ and obtaining a mean above 280.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For $Z\\sim\\mathrm{N}(0,1)$, the value $k$ satisfies $\\mathrm{P}(Z<k)=0.025$. Which is closest to $k$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-0.67$" },
              { id: "b", text: "$-2.33$" },
              { id: "c", text: "$-1.64$" },
              { id: "d", text: "$-1.96$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse normal",
                statement:
                  "Inverse normal gives the value with the stated area to its left.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$0.025$ is a small area, so $k$ is far in the left tail.",
                working: "\\mathrm{P}(Z<k)=0.025<0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inverse normal gives $k=-1.96$.",
                working: "k=-1.96",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $-1.96$",
            commonErrors: ["Choosing $-1.64$, which corresponds to area 0.05."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$Z\\sim\\mathrm{N}(0,1)$. The top $5\\%$ of the distribution lies above which value?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.28$" },
              { id: "b", text: "$2.05$" },
              { id: "c", text: "$1.64$" },
              { id: "d", text: "$1.96$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse normal",
                statement:
                  "The top $5\\%$ means $95\\%$ lie below the boundary.",
              },
            ],
            steps: [
              {
                reasoning: "Find $z$ with $\\mathrm{P}(Z<z)=0.95$.",
                working: "z=1.6449\\approx1.64",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the boundary.",
                working: "1.64",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $1.64$",
            commonErrors: [
              "Using 0.05 instead of 0.95 and giving a negative value.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(80,10^2)$. The $90$th percentile of $X$ is approximately",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$96$" },
              { id: "b", text: "$93$" },
              { id: "c", text: "$88$" },
              { id: "d", text: "$99$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse standardization",
                statement: "$x=\\mu+z\\sigma$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The 90th percentile has $\\mathrm{P}(X<x)=0.9$, so $z=1.2816$.",
                working: "z=1.2816",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute $x=80+1.2816\\times10=92.8\\approx93$.",
                working: "x=92.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $93$",
            commonErrors: [
              "Using $z=-1.28$ and obtaining a value below the mean.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does the inverse normal function return?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The standard deviation of the distribution." },
              {
                id: "b",
                text: "The probability that $X$ is less than a given value.",
              },
              {
                id: "c",
                text: "The value $x$ such that $\\mathrm{P}(X<x)$ equals a given probability.",
              },
              { id: "d", text: "The mean of the distribution." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse normal",
                statement:
                  "It reverses the normal cdf: input a probability, output the boundary value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Normal cdf maps a value to a probability; inverse normal maps a probability back to a value.",
                working: "x=\\mathrm{N}^{-1}(p)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Option (b) states this correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Confusing inverse normal with the normal cdf."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(\\mu,\\sigma^2)$. The bottom $10\\%$ of the distribution lies below which value?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mu+1.28\\sigma$" },
              { id: "b", text: "$\\mu-0.90\\sigma$" },
              { id: "c", text: "$\\mu-1.28\\sigma$" },
              { id: "d", text: "$\\mu+0.90\\sigma$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse standardization",
                statement:
                  "$x=\\mu+z\\sigma$ with $z=-1.2816$ for the bottom $10\\%$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The bottom 10% has $\\mathrm{P}(X<x)=0.1$, so $z=-1.2816$.",
                working: "z=-1.2816",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $x=\\mu+z\\sigma$.",
                working: "x=\\mu-1.28\\sigma",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\mu-1.28\\sigma$",
            commonErrors: [
              "Using $z=+1.28$ and obtaining a value above the mean.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "$Z\\sim\\mathrm{N}(0,1)$ and $\\mathrm{P}(Z<k)=0.975$. Which is closest to $k$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.96$" },
              { id: "b", text: "$2.33$" },
              { id: "c", text: "$1.28$" },
              { id: "d", text: "$1.64$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse normal",
                statement:
                  "Inverse normal gives the value with the stated area to its left.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$0.975$ is a large area, so $k$ is far in the right tail.",
                working: "\\mathrm{P}(Z<k)=0.975>0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inverse normal gives $k=1.96$.",
                working: "k=1.96",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $1.96$",
            commonErrors: ["Choosing $1.64$, which corresponds to area 0.95."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(200,15^2)$. Find the value $x$ such that $\\mathrm{P}(X<x)=0.8$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 212.6, tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse standardization",
                statement: "$x=\\mu+z\\sigma$ with $z=0.8416$ for area $0.8$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $z$ for the standard normal with area 0.8 to the left.",
                working: "z=0.8416",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute $x=200+0.8416\\times15$.",
                working: "x=212.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=212.6$ (3 s.f.)",
            commonErrors: [
              "Using $z=-0.84$ and obtaining a value below the mean.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(50,4^2)$. Find the 90th percentile of $X$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "90th percentile", answer: 55.1, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse standardization",
                statement: "$x=\\mu+z\\sigma$ with $z=1.2816$ for area $0.9$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The 90th percentile has $\\mathrm{P}(X<x)=0.9$, so $z=1.2816$.",
                working: "z=1.2816",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute $x=50+1.2816\\times4$.",
                working: "x=55.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=55.1$",
            commonErrors: ["Using the variance 16 in place of $\\sigma=4$."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "$X\\sim\\mathrm{N}(30,\\sigma^2)$ and $\\mathrm{P}(X<20)=0.1587$. Find $\\sigma$.",
          response: {
            type: "numeric",
            parts: [{ label: "$\\sigma$", answer: 10, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardization",
                statement: "$z=\\frac{x-\\mu}{\\sigma}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$0.1587\\approx\\mathrm{P}(Z<-1)$, so $\\frac{20-30}{\\sigma}=-1$.",
                working: "\\frac{20-30}{\\sigma}=-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\sigma$.",
                working: "-\\frac{10}{\\sigma}=-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\sigma=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sigma=10$",
            commonErrors: ["Using $z=+1$ and obtaining $\\sigma=-10$."],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{N}(\\mu,\\sigma^2)$ satisfies $\\mathrm{P}(X<25)=0.1$ and $\\mathrm{P}(X>45)=0.25$. Find $\\sigma$ and $\\mu$, each to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\sigma$", answer: 10.2, tolerance: 0.05 },
              { label: "$\\mu$", answer: 38.1, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardization",
                statement: "$z=\\frac{x-\\mu}{\\sigma}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the two $z$-values: $\\mathrm{P}(X<25)=0.1$ gives $z=-1.2816$, and $\\mathrm{P}(X>45)=0.25$ means $\\mathrm{P}(X<45)=0.75$ giving $z=0.6745$.",
                working:
                  "\\frac{25-\\mu}{\\sigma}=-1.2816,\\quad\\frac{45-\\mu}{\\sigma}=0.6745",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the equations to eliminate $\\mu$.",
                working: "\\frac{20}{\\sigma}=1.9561",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\sigma$.",
                working: "\\sigma=10.2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute back.",
                working: "\\mu=25+1.2816(10.22)=38.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sigma=10.2$, $\\mu=38.1$",
            commonErrors: [
              "Using $z=0.25$ or $z=-0.6745$ with the wrong sign for the upper value.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The finishing times of riders in a cycle race are modelled by $T\\sim\\mathrm{N}(180,20^2)$ minutes.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a rider finishes in under 160 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The fastest $10\\%$ of riders receive a prize. Find the slowest finishing time that earns a prize, to the nearest minute.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that a rider takes more than 210 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The slowest $5\\%$ are listed as 'outside the time limit'. Find the cut-off time, to the nearest minute.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "In a later year the standard deviation is still 20 minutes, but the mean changes so that only $5\\%$ of riders take more than 190 minutes. Find the new mean, to the nearest minute.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement: "Probabilities for $T\\sim\\mathrm{N}(180,20^2)$.",
              },
              {
                kind: "formula",
                name: "Inverse normal",
                statement:
                  "$t=\\mu+z\\sigma$ where $z$ satisfies the stated area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal cdf below 160 ($z=-1$).",
                working: "\\mathrm{P}(T<160)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.1587\\approx0.159",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The fastest 10% are the lowest times.",
                working: "\\mathrm{P}(T<t)=0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Inverse normal.",
                working: "t=180+20(-1.2816)=154.4\\approx154",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Normal cdf above 210 ($z=1.5$).",
                working: "\\mathrm{P}(T>210)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.0668",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "The slowest 5% means 95% lie below the cut-off.",
                working: "\\mathrm{P}(T<t)=0.95",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Inverse normal.",
                working: "t=180+20(1.6449)=212.9\\approx213",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$\\mathrm{P}(T<190)=0.95$ gives $z=1.6449$, so $\\frac{190-\\mu}{20}=1.6449$.",
                working: "190-\\mu=20(1.6449)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Solve.",
                working: "\\mu=190-32.9=157.1\\approx157",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.159 (b) 154 min (c) 0.0668 (d) 213 min (e) 157 min",
            commonErrors: [
              "In (e), using $z=-1.645$ and obtaining a mean above 190.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Delivery times for an online shop are modelled by $T\\sim\\mathrm{N}(120,15^2)$ minutes.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the probability that a delivery takes less than 100 minutes, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the time exceeded by only $5\\%$ of deliveries, to the nearest minute.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that a delivery takes between 105 and 135 minutes, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal cdf",
                statement: "Probabilities for $T\\sim\\mathrm{N}(120,15^2)$.",
              },
              {
                kind: "formula",
                name: "Inverse normal",
                statement: "$t=\\mu+z\\sigma$ for a stated area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal cdf below 100 ($z=-1.333$).",
                working: "\\mathrm{P}(T<100)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.0912",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Exceeded by 5% means $\\mathrm{P}(T<t)=0.95$.",
                working: "t=120+15(1.6449)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "t=144.7\\approx145",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "105 and 135 are one standard deviation either side of the mean ($z=\\pm1$).",
                working: "\\mathrm{P}(-1<Z<1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.6827\\approx0.683",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.0912 (b) 145 min (c) 0.683",
            commonErrors: [
              "In (b), using $\\mathrm{P}(T<t)=0.05$ and obtaining a time below the mean.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "$X \\sim \\mathrm{N}(50, 16)$. Find the value $k$ such that $\\mathrm{P}(X > k) = 0.1$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Model and target",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\mu$", "$50$"],
                  ["$\\sigma^2$", "$16 \\Rightarrow \\sigma = 4$"],
                  [
                    "Target",
                    "$\\mathrm{P}(X>k) = 0.1$, so $\\mathrm{P}(X<k) = 0.9$",
                  ],
                ],
              },
            ],
            caption:
              "Convert the right-tail probability to a left-tail area first.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$k$", answer: 55.13, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse normal",
                statement:
                  "$x = \\mu + z\\sigma$ where $z$ matches the left-tail area.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert to a left-tail probability: $\\mathrm{P}(X<k) = 0.9$.",
                working: "p = 0.9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Find $z$ for area $0.9$ using inverse normal on the GDC.",
                working: "z = 1.2816",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Apply $k = \\mu + z\\sigma$ with $\\sigma = \\sqrt{16} = 4$.",
                working: "k = 50 + 4(1.2816) = 55.13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to 3 significant figures.",
                working: "$k \\approx 55.1$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$k \\approx 55.1$",
            commonErrors: [
              "Using $p = 0.1$ directly (that gives the bottom $10\\%$ boundary).",
              "Using $\\sigma = 16$ instead of $\\sigma = 4$.",
            ],
          },
        },
        {
          id: "aisl-u5-inverse-normal-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "$X \\sim \\mathrm{N}(\\mu, 25)$ with unknown mean $\\mu$ and $\\sigma = 5$. Given that $\\mathrm{P}(X < 60) = 0.9772$, find $\\mu$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Given information",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Variance", "$25 \\Rightarrow \\sigma = 5$"],
                  ["Probability", "$\\mathrm{P}(X<60) = 0.9772$"],
                  ["Standard normal $z$ for $0.9772$", "$2.00$"],
                ],
              },
            ],
            caption:
              "Standardize: $z = \\frac{x - \\mu}{\\sigma}$, then solve for $\\mu$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\mu$", answer: 50 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standardization",
                statement:
                  "$z = \\frac{x - \\mu}{\\sigma}$, so $\\mu = x - z\\sigma$.",
              },
            ],
            steps: [
              {
                reasoning: "Check $\\sigma = \\sqrt{25} = 5$.",
                working: "sigma = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $z$ such that $\\mathrm{P}(Z<z) = 0.9772$.",
                working: "z = 2.00",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the standardizing equation.",
                working: "2 = \\frac{60 - \\mu}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\mu$.",
                working: "60 - \\mu = 10 \\Rightarrow \\mu = 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify: $\\mathrm{P}(X<60)$ with $\\mu=50$, $\\sigma=5$ gives $z=2$, area $0.9772$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mu = 50$",
            commonErrors: [
              "Using $\\sigma = 25$ instead of $\\sqrt{25}$.",
              "Rearranging to $\\mu = x + z\\sigma$ with the wrong sign.",
            ],
          },
        },
      ],
    },
  ],
};
