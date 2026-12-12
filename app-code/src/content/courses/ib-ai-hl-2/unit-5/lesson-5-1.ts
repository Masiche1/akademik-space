import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "aihl-u5-lesson-5-1",
  code: "5-1",
  title: "Combinations of Variables and the Poisson Distribution",
  goal: "I CAN find the mean and variance of linear combinations of random variables and use the Poisson distribution to model random events.",
  standards: ["AHL 4.14", "AHL 4.17"],
  vocabulary: [
    {
      term: "Linear combination",
      definition:
        "A random variable of the form $aX+bY+c$ built from other random variables $X$ and $Y$.",
    },
    {
      term: "Independent random variables",
      definition:
        "Variables whose outcomes do not influence each other, so that variances of sums add.",
    },
    {
      term: "Poisson distribution",
      definition:
        "$X\\sim\\mathrm{Po}(m)$ models the number of events in a fixed interval when events occur singly, independently and at a constant average rate $m$.",
    },
    {
      term: "Mean rate",
      definition:
        "The parameter $m$ of a Poisson distribution; both the mean and the variance of $X$ equal $m$.",
    },
    {
      term: "Additive property",
      definition:
        "If $X\\sim\\mathrm{Po}(m)$ and $Y\\sim\\mathrm{Po}(n)$ are independent, then $X+Y\\sim\\mathrm{Po}(m+n)$.",
    },
  ],
  concepts: [
    {
      id: "aihl-u5-linear-combinations",
      title: "Linear combinations of random variables",
      skill:
        "Find the mean and variance of $aX+bY$ and use sums and differences of independent normal variables.",
      lesson: {
        sections: [
          {
            heading: "Means and variances",
            body: "For any random variables, $\\mathrm{E}(aX+bY)=a\\mathrm{E}(X)+b\\mathrm{E}(Y)$. For **independent** variables, $\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$. The coefficients are squared, so a difference $X-Y$ has variance $\\mathrm{Var}(X)+\\mathrm{Var}(Y)$, never a subtraction.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Mean and variance rules",
                  columns: ["Quantity", "Mean", "Variance"],
                  rows: [
                    ["$X$", "$\\mathrm{E}(X)$", "$\\mathrm{Var}(X)$"],
                    ["$Y$", "$\\mathrm{E}(Y)$", "$\\mathrm{Var}(Y)$"],
                    [
                      "$X+Y$",
                      "$\\mathrm{E}(X)+\\mathrm{E}(Y)$",
                      "$\\mathrm{Var}(X)+\\mathrm{Var}(Y)$",
                    ],
                    [
                      "$X-Y$",
                      "$\\mathrm{E}(X)-\\mathrm{E}(Y)$",
                      "$\\mathrm{Var}(X)+\\mathrm{Var}(Y)$",
                    ],
                    [
                      "$aX+bY$",
                      "$a\\mathrm{E}(X)+b\\mathrm{E}(Y)$",
                      "$a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$",
                    ],
                    [
                      "$X_1+\\dots+X_n$",
                      "$n\\,\\mathrm{E}(X)$",
                      "$n\\,\\mathrm{Var}(X)$",
                    ],
                    ["$nX$", "$n\\,\\mathrm{E}(X)$", "$n^2\\mathrm{Var}(X)$"],
                  ],
                },
              ],
              caption:
                "Variances add for independent variables, but coefficients are squared.",
            },
          },
          {
            heading: "Sum of $n$ observations versus $n$ times one",
            body: "If $X_1,\\dots,X_n$ are independent copies of $X$, then $\\mathrm{Var}(X_1+\\dots+X_n)=n\\mathrm{Var}(X)$ but $\\mathrm{Var}(nX)=n^2\\mathrm{Var}(X)$. Independent errors partly cancel; scaling one measurement does not.",
          },
          {
            heading: "Normal variables",
            body: "A linear combination of independent normal variables is itself normal. Find its mean and variance with the rules above, then use your GDC. Always convert variance to standard deviation before entering it.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Distribution of $X-2Y$",
                  columns: ["Variable", "Mean", "Variance", "SD"],
                  rows: [
                    ["$X\\sim\\mathrm{N}(10,3^2)$", "$10$", "$9$", "$3$"],
                    ["$Y\\sim\\mathrm{N}(4,2^2)$", "$4$", "$4$", "$2$"],
                    ["$X-2Y$", "$10-2(4)=2$", "$9+4(4)=25$", "$5$"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "$X-2Y\\sim\\mathrm{N}(2,5^2)$: variances add with squared coefficients.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Mean",
            statement: "$\\mathrm{E}(aX+bY)=a\\mathrm{E}(X)+b\\mathrm{E}(Y)$",
          },
          {
            name: "Variance (independent)",
            statement:
              "$\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$",
          },
        ],
        workedExample: {
          problem:
            "$X\\sim\\mathrm{N}(10,3^2)$ and $Y\\sim\\mathrm{N}(4,2^2)$ are independent. Find the distribution of $X-2Y$.",
          solution:
            "Mean $=10-2(4)=2$. Variance $=3^2+(-2)^2(2^2)=9+16=25$. So $X-2Y\\sim\\mathrm{N}(2,5^2)$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Distribution of $X-2Y$",
                columns: ["Variable", "Mean", "Variance", "SD"],
                rows: [
                  ["$X$", "$10$", "$9$", "$3$"],
                  ["$Y$", "$4$", "$4$", "$2$"],
                  ["$X-2Y$", "$2$", "$25$", "$5$"],
                ],
                strongRows: [2],
              },
            ],
            caption: "$X-2Y\\sim\\mathrm{N}(2,25)$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-linear-combinations-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X$ and $Y$ are independent random variables with $\\mathrm{Var}(X)=4$ and $\\mathrm{Var}(Y)=9$. Find $\\mathrm{Var}(2X-Y)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7$" },
              { id: "b", text: "$-1$" },
              { id: "c", text: "$17$" },
              { id: "d", text: "$25$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Variance of a combination",
                statement:
                  "For independent $X,Y$: $\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Square each coefficient; the sign of $-Y$ disappears.",
                working: "2^2(4)+(-1)^2(9)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "16+9=25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 25",
            commonErrors: [
              "Subtracting variances to get 7.",
              "Forgetting to square the 2 and getting 17.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The time $X$ minutes to travel to a station is $\\mathrm{N}(20,3^2)$ and the time $Y$ minutes of the train journey is $\\mathrm{N}(15,4^2)$. The two times are independent.\n\nFind the probability that the total time $X+Y$ exceeds 40 minutes. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.159, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Sum of independent normals",
                statement:
                  "$X+Y$ is normal with mean $\\mu_X+\\mu_Y$ and variance $\\sigma_X^2+\\sigma_Y^2$.",
              },
            ],
            steps: [
              {
                reasoning: "Add the means and the variances.",
                working: "X+Y\\sim\\mathrm{N}(35,\\ 9+16=25)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The standard deviation is $\\sqrt{25}=5$; use the GDC for the upper tail.",
                working:
                  "\\mathrm{P}(X+Y>40)=\\mathrm{P}\\left(Z>\\tfrac{40-35}{5}\\right)=\\mathrm{P}(Z>1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.158655\\ldots\\approx 0.159",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.159",
            commonErrors: [
              "Entering the variance 25 as the standard deviation.",
              "Adding standard deviations (3+4=7).",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A machine fills tins of paint with volume $X\\sim\\mathrm{N}(12,2^2)$ litres, and a second machine produces cans with capacity $Y\\sim\\mathrm{N}(10,1.5^2)$ litres. $X$ and $Y$ are independent.\n\nFind the probability that a randomly chosen tin volume exceeds a randomly chosen can capacity by more than 3 litres. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(X-Y>3)$",
                answer: 0.345,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and variance of $X-Y$",
                statement:
                  "$\\mathrm{E}(X-Y)=\\mu_X-\\mu_Y$ and $\\mathrm{Var}(X-Y)=\\sigma_X^2+\\sigma_Y^2$ for independent $X,Y$.",
              },
            ],
            steps: [
              {
                reasoning: "Define $D=X-Y$ and find its mean.",
                working: "\\mathrm{E}(D)=12-10=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Variances add even though the variables are subtracted.",
                working: "\\mathrm{Var}(D)=4+2.25=6.25,\\ \\sigma=2.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the normal distribution on the GDC.",
                working: "\\mathrm{P}(D>3)=\\mathrm{P}(Z>0.4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.3446\\ldots\\approx 0.345",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.345",
            commonErrors: [
              "Using $\\mathrm{Var}(D)=4-2.25$.",
              "Using 6.25 as the standard deviation.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "The mass of a loaf of bread is $L\\sim\\mathrm{N}(400,8^2)$ grams. Three loaves are chosen at random, with masses $L_1,L_2,L_3$ independent. Let $T=L_1+L_2+L_3$. A stall-holder also considers $3L$, three times the mass of a single loaf.",
          parts: [
            {
              label: "a",
              prompt: "Find $\\mathrm{E}(T)$ and $\\mathrm{Var}(T)$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find $\\mathrm{Var}(3L)$ and explain why it differs from $\\mathrm{Var}(T)$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(T<1180)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Find $\\mathrm{P}(3L<1180)$ to 3 significant figures.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\mathrm{E}(T)$", answer: 1200 },
              { label: "(a) $\\mathrm{Var}(T)$", answer: 192 },
              { label: "(b) $\\mathrm{Var}(3L)$", answer: 576 },
              {
                label: "(c) $\\mathrm{P}(T<1180)$",
                answer: 0.0745,
                tolerance: 0.0005,
              },
              {
                label: "(d) $\\mathrm{P}(3L<1180)$",
                answer: 0.202,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear combinations",
                statement:
                  "$\\mathrm{E}(aX)=a\\mathrm{E}(X)$, $\\mathrm{Var}(aX)=a^2\\mathrm{Var}(X)$, and for independent $X_i$, $\\mathrm{Var}(\\sum X_i)=\\sum\\mathrm{Var}(X_i)$.",
              },
              {
                kind: "theorem",
                name: "Normal combinations",
                statement:
                  "Linear combinations of normal variables are normal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mean of a sum is the sum of the means.",
                working: "\\mathrm{E}(T)=3(400)=1200",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Independence allows variances to add.",
                working: "\\mathrm{Var}(T)=3(64)=192",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The multiplier is squared.",
                working: "\\mathrm{Var}(3L)=3^2(64)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "576",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Three independent loaves vary partly in opposite directions, so some variation cancels; $3L$ assumes one loaf mass is simply tripled, so errors never cancel.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "$T\\sim\\mathrm{N}(1200,192)$ with standard deviation $\\sqrt{192}=13.86$.",
                working: "\\mathrm{P}(T<1180)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use the GDC.",
                working: "0.07446\\ldots\\approx 0.0745",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$3L\\sim\\mathrm{N}(1200,576)$ with standard deviation 24.",
                working: "\\mathrm{P}(3L<1180)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Use the GDC.",
                working: "0.2023\\ldots\\approx 0.202",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1200, 192 (b) 576 (c) 0.0745 (d) 0.202",
            commonErrors: [
              "Treating $T$ as $3L$.",
              "Using the variance instead of the standard deviation on the GDC.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X$ and $Y$ are independent random variables with $\\mathrm{Var}(X)=4$ and $\\mathrm{Var}(Y)=9$. Find $\\mathrm{Var}(3X-2Y)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$180$" },
              { id: "b", text: "$72$" },
              { id: "c", text: "$52$" },
              { id: "d", text: "$28$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Variance of a combination",
                statement:
                  "For independent $X,Y$: $\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Square each coefficient; the sign of $-2Y$ disappears.",
                working: "3^2(4)+(-2)^2(9)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "36+36=72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 72",
            commonErrors: [
              "Subtracting the variances to get 28.",
              "Forgetting to square the coefficients.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X$ and $Y$ are independent random variables with $\\mathrm{E}(X)=8$ and $\\mathrm{E}(Y)=5$. Find $\\mathrm{E}(2X+3Y)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$26$" },
              { id: "b", text: "$31$" },
              { id: "c", text: "$23$" },
              { id: "d", text: "$40$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean of a combination",
                statement:
                  "$\\mathrm{E}(aX+bY)=a\\mathrm{E}(X)+b\\mathrm{E}(Y)$ for any random variables.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Means of combinations add with the coefficients applied.",
                working: "2(8)+3(5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "16+15=31",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 31",
            commonErrors: [
              "Adding the means without the coefficients (13).",
              "Multiplying the coefficients (6\\times 8+5).",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "$X\\sim\\mathrm{N}(30,4^2)$ and $Y\\sim\\mathrm{N}(10,3^2)$ are independent. Find $\\mathrm{P}(X-Y<15)$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(X-Y<15)$",
                answer: 0.159,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Difference of independent normals",
                statement:
                  "$X-Y$ is normal with mean $\\mu_X-\\mu_Y$ and variance $\\sigma_X^2+\\sigma_Y^2$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the distribution of $X-Y$.",
                working: "X-Y\\sim\\mathrm{N}(20,\\ 16+9=25)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Standardise the boundary value.",
                working: "z=\\frac{15-20}{5}=-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\mathrm{P}(Z<-1)=0.1587\\ldots\\approx0.159",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.159",
            commonErrors: [
              "Using variance $16-9=7$.",
              "Using 25 as the standard deviation.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "$X\\sim\\mathrm{N}(20,2^2)$, $Y\\sim\\mathrm{N}(15,3^2)$ and $Z\\sim\\mathrm{N}(10,1^2)$ are independent normal variables. Let $T=X+Y+Z$.",
          parts: [
            {
              label: "a",
              prompt: "Find $\\mathrm{E}(T)$ and $\\mathrm{Var}(T)$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(T<48)$ to 3 significant figures.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $\\mathrm{E}(T)$", answer: 45 },
              { label: "(a) $\\mathrm{Var}(T)$", answer: 14 },
              {
                label: "(b) $\\mathrm{P}(T<48)$",
                answer: 0.789,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear combinations",
                statement:
                  "For independent variables, means and variances of sums add.",
              },
              {
                kind: "theorem",
                name: "Normal combinations",
                statement:
                  "A linear combination of independent normal variables is normal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Means add.",
                working: "\\mathrm{E}(T)=20+15+10=45",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Variances add by independence.",
                working: "\\mathrm{Var}(T)=4+9+1=14",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$T\\sim\\mathrm{N}(45,14)$ with $\\sigma=\\sqrt{14}\\approx3.74$.",
                working:
                  "\\mathrm{P}(T<48)=\\mathrm{P}\\left(Z<\\tfrac{48-45}{\\sqrt{14}}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use the GDC.",
                working: "\\Phi(0.802)\\approx0.789",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 45, 14 (b) 0.789",
            commonErrors: ["Adding standard deviations instead of variances."],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "The temperature $A$ in region A is $\\mathrm{N}(22,2^2)$ degrees Celsius and the temperature $B$ in region B is $\\mathrm{N}(18,3^2)$ degrees Celsius. $A$ and $B$ are independent.",
          parts: [
            {
              label: "a",
              prompt: "Write down the distribution of $D=A-B$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(D>8)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the variance of $D$ is $4+9$ rather than $4-9$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Difference of independent normals",
                statement:
                  "$A-B$ is normal with mean $\\mu_A-\\mu_B$ and variance $\\sigma_A^2+\\sigma_B^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The mean of a difference is the difference of the means.",
                working: "\\mathrm{E}(D)=22-18=4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Variances add for independent variables, so $D\\sim\\mathrm{N}(4,13)$.",
                working: "\\mathrm{Var}(D)=4+9=13",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Standardise with $\\sigma=\\sqrt{13}\\approx3.61$.",
                working: "z=\\frac{8-4}{\\sqrt{13}}\\approx1.11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use the GDC.",
                working: "\\mathrm{P}(D>8)\\approx0.134",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The coefficient of $B$ is $-1$, but squaring removes the sign, so its variance contributes $+9$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Independent fluctuations partly cancel in a difference, so the spread of $D$ is the sum of the two variances, not their difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $D\\sim\\mathrm{N}(4,13)$ (b) 0.134 (c) Variances add because the coefficient is squared and the variables are independent.",
            commonErrors: ["Writing $\\mathrm{Var}(D)=4-9=-5$."],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{N}(330,5^2)$ ml and $Y\\sim\\mathrm{N}(300,4^2)$ ml are independent fill volumes of two machines. Find $\\mathrm{P}(X-Y<25)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.783$" },
              { id: "b", text: "$0.500$" },
              { id: "c", text: "$0.025$" },
              { id: "d", text: "$0.217$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Difference of independent normals",
                statement:
                  "$X-Y\\sim\\mathrm{N}(\\mu_X-\\mu_Y,\\ \\sigma_X^2+\\sigma_Y^2)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$X-Y\\sim\\mathrm{N}(30,\\ 25+16=41)$, so $\\sigma=\\sqrt{41}\\approx6.40$ and $z=\\frac{25-30}{6.40}\\approx-0.78$.",
                working: "z\\approx-0.78",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the GDC.",
                working: "\\mathrm{P}(Z<-0.78)\\approx0.217",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 0.217",
            commonErrors: ["Computing $\\mathrm{P}(X-Y>25)$ instead."],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For independent random variables $X$ and $Y$, which statement about $\\mathrm{Var}(X-Y)$ and $\\mathrm{Var}(X+Y)$ is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\mathrm{Var}(X-Y)<\\mathrm{Var}(X+Y)$ always",
              },
              {
                id: "b",
                text: "It cannot be determined without the distributions",
              },
              {
                id: "c",
                text: "$\\mathrm{Var}(X-Y)=\\mathrm{Var}(X)-\\mathrm{Var}(Y)$",
              },
              {
                id: "d",
                text: "They are equal: both equal $\\mathrm{Var}(X)+\\mathrm{Var}(Y)$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Variance of a combination",
                statement:
                  "$\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$; here $a=1,b=\\pm1$ so the sign does not matter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both coefficients have absolute value 1, so both variances equal $\\mathrm{Var}(X)+\\mathrm{Var}(Y)$.",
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
              "Assuming a difference always has smaller variance.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X_1,\\dots,X_5$ are independent copies of a random variable $X$ with $\\mathrm{Var}(X)=\\sigma^2$. What is $\\mathrm{Var}(X_1+X_2+X_3+X_4+X_5)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sigma^2$" },
              { id: "b", text: "$25\\sigma^2$" },
              { id: "c", text: "$5\\sigma^2$" },
              { id: "d", text: "$\\dfrac{\\sigma^2}{5}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Variance of a sum",
                statement:
                  "For independent $X_i$, $\\mathrm{Var}(\\sum X_i)=\\sum\\mathrm{Var}(X_i)$, which grows linearly in $n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Five independent variances add; this is not the same as $\\mathrm{Var}(5X)=25\\sigma^2$.",
                working: "5\\sigma^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $5\\sigma^2$",
            commonErrors: [
              "Confusing the sum of five variables with five times one variable.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q13",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "Let $X\\sim\\mathrm{N}(10,3^2)$, $Y\\sim\\mathrm{N}(8,2^2)$ and $Z\\sim\\mathrm{N}(6,1^2)$ be independent normal variables, and let $W=X-2Y+Z$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\mathrm{E}(W)$, $\\mathrm{Var}(W)$ and the standard deviation of $W$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(W>10)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(-10<W<10)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the value(s) of $k$ for which $X-kY$ has the same variance as $X+Y$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "State why $W$ is normally distributed.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear combinations",
                statement:
                  "$\\mathrm{E}(aX+bY)=a\\mathrm{E}(X)+b\\mathrm{E}(Y)$ and $\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$ for independent $X,Y$.",
              },
              {
                kind: "theorem",
                name: "Normal combinations",
                statement:
                  "A linear combination of independent normal variables is normal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the mean rule with coefficients $1,-2,1$.",
                working: "\\mathrm{E}(W)=10-2(8)+6=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Apply the variance rule, squaring each coefficient.",
                working: "\\mathrm{Var}(W)=9+4(4)+1=26",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Take the square root.",
                working: "\\sigma_W=\\sqrt{26}\\approx5.10",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Standardise the boundary.",
                working: "z=\\frac{10-0}{\\sqrt{26}}\\approx1.96",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use the GDC.",
                working: "\\mathrm{P}(W>10)\\approx0.0249",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use symmetry of the normal distribution.",
                working: "\\mathrm{P}(-10<W<10)=2\\Phi(1.96)-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\approx0.950",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Set the two variances equal: $\\mathrm{Var}(X-kY)=9+4k^2$ and $\\mathrm{Var}(X+Y)=9+4=13$.",
                working: "9+4k^2=13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve.",
                working: "k^2=1\\Rightarrow k=\\pm1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "A linear combination of independent normal variables is itself normal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $0$, $26$, $5.10$ (b) 0.0249 (c) 0.950 (d) $k=\\pm1$ (e) linear combination of independent normals",
            commonErrors: [
              "Using $\\mathrm{Var}(X-kY)=9-4k^2$.",
              "Forgetting that $k=-1$ also works because the coefficient is squared.",
            ],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "$A\\sim\\mathrm{N}(5,2^2)$ and $B\\sim\\mathrm{N}(9,1^2)$ are independent. Find $\\mathrm{E}(3A+2B)$ and $\\mathrm{Var}(3A+2B)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{E}(3A+2B)$", answer: 33 },
              { label: "$\\mathrm{Var}(3A+2B)$", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear combinations",
                statement:
                  "$\\mathrm{E}(aX+bY)=a\\mathrm{E}(X)+b\\mathrm{E}(Y)$; $\\mathrm{Var}(aX+bY)=a^2\\mathrm{Var}(X)+b^2\\mathrm{Var}(Y)$ for independent $X,Y$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the mean rule.",
                working: "3(5)+2(9)=33",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Apply the variance rule, squaring the coefficients.",
                working: "3^2(4)+2^2(1)=36+4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{E}=33$, $\\mathrm{Var}=40$",
            commonErrors: ["Using $3\\times4+2\\times1=14$ without squaring."],
          },
        },
        {
          id: "aihl-u5-linear-combinations-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The table shows independent normal random variables $X$ and $Y$.\n\nFind the mean and the variance of $X+Y$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Variable", "Distribution"],
                rows: [
                  ["$X$", "$\\mathrm{N}(20,5^2)$"],
                  ["$Y$", "$\\mathrm{N}(12,3^2)$"],
                ],
              },
            ],
            caption: "$X$ and $Y$ are independent.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Mean of $X+Y$", answer: 32 },
              { label: "Variance of $X+Y$", answer: 34 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and variance of a sum",
                statement:
                  "$\\mathrm{E}(X+Y)=\\mathrm{E}(X)+\\mathrm{E}(Y)$; $\\mathrm{Var}(X+Y)=\\mathrm{Var}(X)+\\mathrm{Var}(Y)$ for independent variables.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the parameters from the table: means 20 and 12, variances 25 and 9.",
                working: "\\mathrm{E}=20+12=32",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the variances (not the standard deviations).",
                working: "\\mathrm{Var}=25+9=34",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers.",
                working: "\\mathrm{E}(X+Y)=32,\\ \\mathrm{Var}(X+Y)=34",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean $32$, variance $34$",
            commonErrors: [
              "Adding the standard deviations: $5+3=8$ instead of variances.",
              "Assuming $X+Y$ is normal without checking independence.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u5-poisson",
      title: "The Poisson distribution",
      skill:
        "Calculate Poisson probabilities, scale the rate to a new interval and combine independent Poisson variables.",
      lesson: {
        sections: [
          {
            heading: "The model",
            body: "If events occur singly, independently and at a constant average rate, the number $X$ in a fixed interval satisfies $X\\sim\\mathrm{Po}(m)$ with $\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$. Both the mean and the variance are $m$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "$X\\sim\\mathrm{Po}(2)$",
                  columns: ["$r$", "0", "1", "2", "3", "4", "5"],
                  rows: [
                    [
                      "$\\mathrm{P}(X=r)$",
                      "$0.135$",
                      "$0.271$",
                      "$0.271$",
                      "$0.180$",
                      "$0.090$",
                      "$0.036$",
                    ],
                  ],
                },
              ],
              caption:
                "The distribution is skewed right; its mean and variance both equal $m=2$.",
            },
          },
          {
            heading: "Scaling the interval",
            body: "The parameter belongs to a particular interval. If the rate is $4.2$ per hour, the number in 30 minutes is $\\mathrm{Po}(2.1)$ and in 3 hours is $\\mathrm{Po}(12.6)$. Always rescale before calculating.",
          },
          {
            heading: "Combining Poisson variables",
            body: 'If $X\\sim\\mathrm{Po}(m)$ and $Y\\sim\\mathrm{Po}(n)$ are independent, then $X+Y\\sim\\mathrm{Po}(m+n)$. For "at least" questions use the complement, for example $\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)$.',
          },
        ],
        keyFormulas: [
          {
            name: "Poisson probability",
            statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$",
          },
          {
            name: "Mean and variance",
            statement: "$\\mathrm{E}(X)=\\mathrm{Var}(X)=m$",
          },
        ],
        workedExample: {
          problem: "$X\\sim\\mathrm{Po}(2)$. Find $\\mathrm{P}(X=3)$.",
          solution:
            "$\\mathrm{P}(X=3)=\\dfrac{e^{-2}2^3}{3!}=\\dfrac{8e^{-2}}{6}=0.1804\\ldots\\approx0.180$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$X\\sim\\mathrm{Po}(2)$",
                columns: ["$r$", "0", "1", "2", "3", "4", "5"],
                rows: [
                  [
                    "$\\mathrm{P}(X=r)$",
                    "$0.135$",
                    "$0.271$",
                    "$0.271$",
                    "$\\mathbf{0.180}$",
                    "$0.090$",
                    "$0.036$",
                  ],
                ],
              },
            ],
            caption: "The required probability is the $r=3$ entry.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-poisson-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "$X\\sim\\mathrm{Po}(6)$. What is the standard deviation of $X$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$36$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$\\sqrt6$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Poisson variance",
                statement:
                  "$\\mathrm{Var}(X)=m$, so the standard deviation is $\\sqrt m$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The variance equals the mean, 6, so the standard deviation is its square root.",
                working: "\\sqrt6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\sqrt6$",
            commonErrors: ["Giving 6, the variance."],
          },
        },
        {
          id: "aihl-u5-poisson-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{Po}(2.5)$. Find $\\mathrm{P}(X=3)$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\mathrm{P}(X=3)$", answer: 0.214, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $m=2.5$, $r=3$.",
                working: "\\frac{e^{-2.5}(2.5)^3}{3!}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.2137\\ldots\\approx 0.214",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.214",
            commonErrors: ["Omitting the $3!$ in the denominator."],
          },
        },
        {
          id: "aihl-u5-poisson-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A call centre receives calls at an average rate of 4.2 per hour, randomly and independently.\n\nFind the probability that at least 2 calls are received in a 30-minute period. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.62, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Scaling the rate",
                statement:
                  "Over half an hour the mean number of calls is half the hourly rate.",
              },
              {
                kind: "principle",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)$.",
              },
            ],
            steps: [
              {
                reasoning: "Rescale the rate to 30 minutes.",
                working: "X\\sim\\mathrm{Po}(2.1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the complement.",
                working: "\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the two probabilities.",
                working: "\\mathrm{P}(0)=0.12246,\\ \\mathrm{P}(1)=0.25716",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract.",
                working: "1-0.37962=0.620",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.620",
            commonErrors: [
              "Using $m=4.2$ without rescaling.",
              "Computing $1-\\mathrm{P}(X\\le2)$.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Splitting a Poisson stream.** Spam emails arrive at an inbox at random at a mean rate of 3 per hour, and genuine emails independently at a mean rate of 2 per hour. Let $S$ be the number of spam emails, $G$ the number of genuine emails and $N=S+G$ the total in one hour.",
          parts: [
            {
              label: "a",
              prompt:
                "State the distribution of $N$ and find $\\mathrm{P}(N=5)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Show that $\\mathrm{P}(S=1\\mid N=2)=0.48$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Show that for $k=0,1,\\dots,n$, $\\mathrm{P}(S=k\\mid N=n)=\\binom nk\\left(\\tfrac35\\right)^k\\left(\\tfrac25\\right)^{n-k}$, and hence state the conditional distribution of $S$ given $N=n$.",
              marks: 4,
            },
            {
              label: "d",
              prompt:
                "Given that exactly 6 emails arrive in one hour, find the expected number of spam emails and the probability that exactly 4 are spam.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Additive property",
                statement:
                  "Independent $\\mathrm{Po}(m)$ and $\\mathrm{Po}(n)$ sum to $\\mathrm{Po}(m+n)$.",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$.",
              },
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent Poisson variables add their parameters.",
                working: "N\\sim\\mathrm{Po}(5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Evaluate the probability.",
                working: "\\frac{e^{-5}5^5}{5!}=0.1754\\ldots\\approx0.175",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The event $S=1$, $N=2$ means $S=1$ and $G=1$. By independence the probability is a product.",
                working: "\\mathrm{P}(S=1,G=1)=3e^{-3}\\times2e^{-2}=6e^{-5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Find $\\mathrm{P}(N=2)$ from $\\mathrm{Po}(5)$.",
                working: "\\mathrm{P}(N=2)=\\frac{e^{-5}5^2}{2}=12.5e^{-5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Divide; the factors $e^{-5}$ cancel.",
                working: "\\frac{6}{12.5}=0.48",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$S=k$ with $N=n$ means $S=k$ and $G=n-k$; use independence.",
                working:
                  "\\mathrm{P}(S=k\\mid N=n)=\\frac{\\mathrm{P}(S=k)\\mathrm{P}(G=n-k)}{\\mathrm{P}(N=n)}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Substitute the Poisson formulas.",
                working:
                  "=\\frac{\\frac{e^{-3}3^k}{k!}\\cdot\\frac{e^{-2}2^{n-k}}{(n-k)!}}{\\frac{e^{-5}5^n}{n!}}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Cancel $e^{-5}$ and rearrange into $\\binom nk$ and powers of $\\frac35$ and $\\frac25$ using $5^n=5^k5^{n-k}$.",
                working:
                  "=\\frac{n!}{k!(n-k)!}\\left(\\frac35\\right)^k\\left(\\frac25\\right)^{n-k}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "This is a binomial probability.",
                working:
                  "S\\mid(N=n)\\sim\\mathrm{B}\\left(n,\\tfrac35\\right)",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Mean of $\\mathrm{B}(6,0.6)$.",
                working: "6\\times0.6=3.6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Binomial probability of 4 successes.",
                working: "\\binom64(0.6)^4(0.4)^2=15(0.1296)(0.16)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.31104\\approx0.311",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Po(5); 0.175 (b) shown (c) $S\\mid N=n\\sim \\mathrm{B}(n,\\frac35)$ (d) 3.6; 0.311",
            commonErrors: [
              "Dividing by $\\mathrm{P}(S=1)$ instead of $\\mathrm{P}(N=2)$.",
              "Forgetting that $G=n-k$ is forced.",
            ],
            examinerNote:
              "Part (b) can also be answered using part (c) but the question is placed first, so award the full marks only for the direct calculation.",
          },
        },
        {
          id: "aihl-u5-poisson-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{Po}(3)$. Find $\\mathrm{P}(X=0)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.997$" },
              { id: "b", text: "$0.224$" },
              { id: "c", text: "$0.0498$" },
              { id: "d", text: "$0.149$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $m=3$, $r=0$.",
                working: "e^{-3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.049787\\ldots\\approx0.0498",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 0.0498",
            commonErrors: ["Choosing 0.149, which is $\\mathrm{P}(X=1)$."],
          },
        },
        {
          id: "aihl-u5-poisson-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{Po}(4)$. Find $\\mathrm{P}(X=2)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.271$" },
              { id: "b", text: "$0.147$" },
              { id: "c", text: "$0.195$" },
              { id: "d", text: "$0.0733$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $m=4$, $r=2$.",
                working: "\\frac{e^{-4}4^2}{2!}=8e^{-4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.14653\\ldots\\approx0.147",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 0.147",
            commonErrors: [
              "Omitting the $2!$ in the denominator (giving 0.293).",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "$X\\sim\\mathrm{Po}(1.5)$. Find $\\mathrm{P}(X\\le2)$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(X\\le2)$",
                answer: 0.809,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement:
                  "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$; cumulative probabilities are sums of these terms.",
              },
            ],
            steps: [
              {
                reasoning: "Add the probabilities for $r=0,1,2$.",
                working: "\\mathrm{P}(0)+\\mathrm{P}(1)+\\mathrm{P}(2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $m=1.5$.",
                working:
                  "e^{-1.5}\\left(1+1.5+\\tfrac{1.5^2}{2}\\right)=e^{-1.5}(3.625)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.80885\\ldots\\approx0.809",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.809",
            commonErrors: [
              "Using the complement incorrectly for an upper-tail question.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Calls arrive at a switchboard independently and at random at an average rate of 6 per hour.\n\nFind the probability that at least 3 calls arrive in a period of 90 minutes. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.994, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Scaling the rate",
                statement:
                  "The Poisson parameter scales with the length of the interval.",
              },
              {
                kind: "principle",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge3)=1-\\mathrm{P}(X\\le2)$.",
              },
            ],
            steps: [
              {
                reasoning: "Rescale the rate to 90 minutes: $6\\times1.5=9$.",
                working: "X\\sim\\mathrm{Po}(9)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the complement.",
                working: "\\mathrm{P}(X\\ge3)=1-\\mathrm{P}(X\\le2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the cumulative probability on the GDC.",
                working: "\\mathrm{P}(X\\le2)=0.006231",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract.",
                working: "1-0.006231=0.99377\\ldots\\approx0.994",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.994",
            commonErrors: [
              "Using $m=6$ without rescaling.",
              "Computing $\\mathrm{P}(X\\le3)$ instead of $\\mathrm{P}(X\\le2)$.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Emails arrive at an inbox independently and at random at an average rate of 5 per hour. Find the probability that exactly 2 emails arrive in a 20-minute period. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.262, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Scaling the rate",
                statement:
                  "Over one third of an hour the mean is one third of the hourly rate.",
              },
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rescale the rate to 20 minutes: $5\\times\\frac13=\\frac53$.",
                working: "X\\sim\\mathrm{Po}\\left(\\tfrac53\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $\\mathrm{P}(X=2)$ on the GDC.",
                working: "\\frac{e^{-5/3}(5/3)^2}{2!}=0.26233\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round.",
                working: "0.262",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.262",
            commonErrors: ["Using $m=5$ for the whole hour."],
          },
        },
        {
          id: "aihl-u5-poisson-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Let $X\\sim\\mathrm{Po}(3)$ and $Y\\sim\\mathrm{Po}(2)$ be independent, and let $S=X+Y$.",
          parts: [
            {
              label: "a",
              prompt:
                "State the distribution of $S$, giving its mean and variance.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(S=4)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(S\\ge6)$ to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Additive property",
                statement:
                  "Independent $\\mathrm{Po}(m)$ and $\\mathrm{Po}(n)$ variables sum to $\\mathrm{Po}(m+n)$.",
              },
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent Poisson variables add their parameters.",
                working: "S\\sim\\mathrm{Po}(5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "For a Poisson variable the mean and variance both equal the parameter.",
                working: "\\mathrm{E}(S)=\\mathrm{Var}(S)=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the Poisson formula with $m=5$, $r=4$.",
                working: "\\mathrm{P}(S=4)=\\frac{e^{-5}5^4}{4!}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.17547\\ldots\\approx0.175",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use the complement.",
                working: "\\mathrm{P}(S\\ge6)=1-\\mathrm{P}(S\\le5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate on the GDC.",
                working: "1-0.61596\\ldots=0.38404\\ldots\\approx0.384",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\mathrm{Po}(5)$; mean $=$ variance $=5$ (b) 0.175 (c) 0.384",
            commonErrors: [
              "Adding the means but not recognising the result is Poisson.",
              "Computing $1-\\mathrm{P}(S\\le6)$.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{Po}(2)$. Find $\\mathrm{P}(X\\ge1)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.135$" },
              { id: "b", text: "$0.406$" },
              { id: "c", text: "$0.271$" },
              { id: "d", text: "$0.865$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge1)=1-\\mathrm{P}(X=0)=1-e^{-m}$.",
              },
            ],
            steps: [
              {
                reasoning: "The only value not counted is $X=0$.",
                working: "1-e^{-2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "1-0.13534=0.86467\\ldots\\approx0.865",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 0.865",
            commonErrors: [
              "Answering $e^{-2}=0.135$, which is $\\mathrm{P}(X=0)$.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which set of conditions must hold for a count of events to be modelled by a Poisson distribution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Events occur singly, independently and at a constant average rate",
              },
              { id: "b", text: "The rate of events is increasing over time" },
              {
                id: "c",
                text: "Exactly $m$ events always occur in each interval",
              },
              { id: "d", text: "Events occur in clusters" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Poisson model",
                statement:
                  "$X\\sim\\mathrm{Po}(m)$ requires events to occur singly, independently and at a constant average rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All three conditions — singly, independently, constant rate — are required.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Thinking a Poisson variable always equals its mean.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q13",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "Calls arrive at a call centre independently and at random at a mean rate of 3 per hour. A second, independent line receives calls at a mean rate of 2 per hour.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the distribution of the number of calls to the first line in 90 minutes, and the probability of no calls in that time to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability of at least 2 calls to the first line in 90 minutes to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the distribution of the total number of calls to both lines in one hour.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the probability of at least 3 calls to both lines combined in a period of 2 hours to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Scaling the rate",
                statement:
                  "The Poisson parameter scales with interval length: rate $\\times$ time.",
              },
              {
                kind: "theorem",
                name: "Additive property",
                statement:
                  "Independent Poisson variables add their parameters.",
              },
              {
                kind: "principle",
                name: "Complement",
                statement: "$\\mathrm{P}(X\\ge k)=1-\\mathrm{P}(X\\le k-1)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rescale the rate to 90 minutes: $3\\times1.5=4.5$.",
                working: "X\\sim\\mathrm{Po}(4.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate $\\mathrm{P}(X=0)$.",
                working: "e^{-4.5}=0.011109\\ldots\\approx0.0111",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use the complement.",
                working: "\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute $\\mathrm{P}(X\\le1)$.",
                working: "e^{-4.5}(1+4.5)=0.061100\\ldots",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract.",
                working: "1-0.061100=0.93890\\ldots\\approx0.939",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Independent Poisson streams add their parameters.",
                working: "\\mathrm{Po}(3+2)=\\mathrm{Po}(5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the mean and variance.",
                working: "\\mathrm{E}=\\mathrm{Var}=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Rescale the combined rate to 2 hours: $5\\times2=10$.",
                working: "Y\\sim\\mathrm{Po}(10)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Use the complement.",
                working: "\\mathrm{P}(Y\\ge3)=1-\\mathrm{P}(Y\\le2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate on the GDC.",
                working: "1-0.002769=0.99723\\ldots\\approx0.997",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\mathrm{Po}(4.5)$; 0.0111 (b) 0.939 (c) $\\mathrm{Po}(5)$ (d) 0.997",
            commonErrors: [
              "Forgetting to rescale the rate to 90 minutes.",
              "Adding the rates without checking independence.",
            ],
          },
        },
        {
          id: "aihl-u5-poisson-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{Po}(2.4)$. Find $\\mathrm{P}(X=2)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.156$" },
              { id: "b", text: "$0.313$" },
              { id: "c", text: "$0.261$" },
              { id: "d", text: "$0.0907$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $m=2.4$, $r=2$.",
                working: "\\frac{e^{-2.4}(2.4)^2}{2!}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.26127\\ldots\\approx0.261",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 0.261",
            commonErrors: ["Omitting the $2!$ denominator (giving 0.523)."],
          },
        },
        {
          id: "aihl-u5-poisson-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The table shows probabilities for $X\\sim\\mathrm{Po}(1.5)$.\n\nUse the table to find $\\mathrm{P}(X\\ge2)$, giving your answer to 3 significant figures.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$X\\sim\\mathrm{Po}(1.5)$",
                columns: ["$r$", "0", "1", "2", "3", "4"],
                rows: [
                  [
                    "$\\mathrm{P}(X=r)$",
                    "$0.223$",
                    "$0.335$",
                    "$0.251$",
                    "$0.126$",
                    "$0.047$",
                  ],
                ],
              },
            ],
            caption:
              "Use the complement: $\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.558$" },
              { id: "b", text: "$0.442$" },
              { id: "c", text: "$0.335$" },
              { id: "d", text: "$0.126$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Complement rule",
                statement: "$\\mathrm{P}(X\\ge2)=1-\\mathrm{P}(X\\le1)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the table, $\\mathrm{P}(X\\le1)=0.223+0.335=0.558$.",
                working: "0.223+0.335=0.558",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract from 1.",
                working: "1-0.558=0.442",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State to 3 significant figures.",
                working: "0.442",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.442$",
            commonErrors: [
              "Reporting $\\mathrm{P}(X\\le1)=0.558$ instead of the complement.",
              "Summing all table entries including $r\\ge5$ tail incorrectly.",
            ],
          },
        },
      ],
    },
  ],
};
