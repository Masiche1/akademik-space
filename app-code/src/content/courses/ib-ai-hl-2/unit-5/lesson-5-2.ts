import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "aihl-u5-lesson-5-2",
  code: "5-2",
  title: "Estimation and Hypothesis Testing",
  goal: "I CAN use the central limit theorem and confidence intervals for a mean, and carry out binomial and Poisson hypothesis tests including type I and type II errors.",
  standards: ["AHL 4.15", "AHL 4.16", "AHL 4.18"],
  vocabulary: [
    {
      term: "Central limit theorem",
      definition:
        "For large $n$, the sample mean $\\bar X$ of a population with mean $\\mu$ and variance $\\sigma^2$ is approximately $\\mathrm{N}\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$, whatever the population distribution.",
    },
    {
      term: "Unbiased estimator",
      definition:
        "A statistic whose expected value equals the parameter it estimates. $\\bar x$ estimates $\\mu$ and $s_{n-1}^2$ estimates $\\sigma^2$.",
    },
    {
      term: "Confidence interval",
      definition:
        "An interval for a parameter built so that a stated proportion (for example 95%) of such intervals contain the true value.",
    },
    {
      term: "p-value",
      definition:
        "The probability, assuming $H_0$ is true, of a result at least as extreme as the one observed.",
    },
    {
      term: "Type I error",
      definition:
        "Rejecting $H_0$ when it is true. Its probability is the significance level of the test.",
    },
    {
      term: "Type II error",
      definition:
        "Failing to reject $H_0$ when it is false. Its probability depends on the true parameter value.",
    },
    {
      term: "Critical region",
      definition:
        "The set of values of the test statistic for which $H_0$ is rejected.",
    },
  ],
  concepts: [
    {
      id: "aihl-u5-clt-confidence",
      title: "Central limit theorem and confidence intervals",
      skill:
        "Use the distribution of the sample mean and construct confidence intervals for a population mean.",
      lesson: {
        sections: [
          {
            heading: "The central limit theorem",
            body: "Averages are less variable than single observations. If $n$ is large, $\\bar X\\approx\\mathrm{N}\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$ whatever the shape of the population. The standard deviation $\\frac{\\sigma}{\\sqrt n}$ is called the standard error.",
          },
          {
            heading: "Unbiased estimates",
            body: "From a sample, $\\bar x=\\frac{\\sum x}{n}$ estimates $\\mu$ and $s_{n-1}^2=\\frac{\\sum x^2-n\\bar x^2}{n-1}$ estimates $\\sigma^2$. Your GDC gives $s_{n-1}$ as the sample standard deviation; do not use the population value $\\sigma_n$.",
          },
          {
            heading: "Confidence intervals",
            body: "When $\\sigma$ is known (or the population is normal and you use $s_{n-1}$ with a $t$ distribution), a confidence interval is $\\bar x\\pm(\\text{critical value})\\times\\frac{\\sigma\\text{ or }s_{n-1}}{\\sqrt n}$. The 95% refers to the method: about 95% of intervals built this way contain $\\mu$. It is not the probability that this interval contains $\\mu$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title:
                    "Confidence intervals for $\\mu$ (normal approximation)",
                  columns: ["Level", "Critical value $z$", "Interval"],
                  rows: [
                    [
                      "90%",
                      "$1.645$",
                      "$\\bar x\\pm1.645\\,\\frac{\\sigma}{\\sqrt n}$",
                    ],
                    [
                      "95%",
                      "$1.96$",
                      "$\\bar x\\pm1.96\\,\\frac{\\sigma}{\\sqrt n}$",
                    ],
                    [
                      "99%",
                      "$2.576$",
                      "$\\bar x\\pm2.576\\,\\frac{\\sigma}{\\sqrt n}$",
                    ],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "Sample mean",
            statement:
              "$\\bar X\\approx\\mathrm{N}\\left(\\mu,\\dfrac{\\sigma^2}{n}\\right)$",
          },
          {
            name: "Unbiased variance",
            statement: "$s_{n-1}^2=\\dfrac{\\sum x^2-n\\bar x^2}{n-1}$",
          },
        ],
        workedExample: {
          problem:
            "A population has mean 50 and standard deviation 12. For a sample of 36, find $\\mathrm{P}(\\bar X>52)$.",
          solution:
            "$\\bar X\\approx\\mathrm{N}(50,2^2)$ since $\\frac{12}{\\sqrt{36}}=2$. $\\mathrm{P}(\\bar X>52)=\\mathrm{P}(Z>1)=0.159$.",
          figure: {
            kind: "graph",
            x: [43, 57],
            y: [0, 4.5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [44, 0.04],
                  [45, 0.18],
                  [46, 0.54],
                  [47, 1.3],
                  [48, 2.42],
                  [49, 3.52],
                  [50, 3.99],
                  [51, 3.52],
                  [52, 2.42],
                  [53, 1.3],
                  [54, 0.54],
                  [55, 0.18],
                  [56, 0.04],
                ],
                label: "$\\bar X\\sim\\mathrm{N}(50,2^2)$",
              },
            ],
            caption:
              "The region $\\bar X>52$ under this curve has probability $\\approx0.159$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-clt-confidence-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A population has mean $\\mu$ and variance $\\sigma^2$. For large samples of size $n$, what is the approximate variance of the sample mean $\\bar X$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sigma^2$" },
              { id: "b", text: "$\\dfrac{\\sigma}{\\sqrt n}$" },
              { id: "c", text: "$n\\sigma^2$" },
              { id: "d", text: "$\\dfrac{\\sigma^2}{n}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement:
                  "$\\bar X\\approx\\mathrm{N}(\\mu,\\sigma^2/n)$ for large $n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The variance of the mean of $n$ independent values is $\\frac{n\\sigma^2}{n^2}=\\frac{\\sigma^2}{n}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Choosing (c), which is the standard deviation, not the variance.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A population has mean 50 and standard deviation 12. A random sample of 36 values is taken.\n\nFind the probability that the sample mean exceeds 52. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.159, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement: "$\\bar X\\approx\\mathrm{N}(\\mu,\\sigma^2/n)$.",
              },
            ],
            steps: [
              {
                reasoning: "The standard error is $\\frac{12}{\\sqrt{36}}=2$.",
                working: "\\bar X\\approx\\mathrm{N}(50,\\ 2^2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the normal distribution on the GDC.",
                working: "\\mathrm{P}(\\bar X>52)=\\mathrm{P}(Z>1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.1587\\ldots\\approx0.159",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.159",
            commonErrors: [
              "Using standard deviation 12 for $\\bar X$ (giving 0.405).",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A random sample of 40 observations from a population with known standard deviation 8 has mean 72.5.\n\nFind a 95% confidence interval for the population mean. Give each limit to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Lower limit", answer: 70.0, tolerance: 0.05 },
              { label: "Upper limit", answer: 75.0, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Confidence interval, $\\sigma$ known",
                statement:
                  "$\\bar x\\pm z\\dfrac{\\sigma}{\\sqrt n}$ with $z=1.96$ for 95%.",
              },
            ],
            steps: [
              {
                reasoning: "Standard error.",
                working: "\\frac{8}{\\sqrt{40}}=1.2649",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Margin of error with $z=1.96$.",
                working: "1.96\\times1.2649=2.479",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower limit.",
                working: "72.5-2.479=70.0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Upper limit.",
                working: "72.5+2.479=75.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(70.0, 75.0)",
            commonErrors: [
              "Using $s_{n-1}$ when $\\sigma$ is given.",
              "Dividing by $n$ rather than $\\sqrt n$.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "The masses $x$ grams of 10 randomly chosen apples from an orchard are summarised by $\\sum x=250$ and $\\sum x^2=6350$. The masses are assumed to be normally distributed.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the sample mean and the unbiased estimate of the population variance.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Use a $t$ distribution to find a 95% confidence interval for the population mean, to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Using your estimate of the standard deviation as if it were the true value, find the smallest sample size needed for a 95% confidence interval of total width at most 2 grams.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Interpret the confidence level of 95%.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Sample mean", answer: 25 },
              { label: "(a) Unbiased variance", answer: 11.1, tolerance: 0.05 },
              { label: "(b) Lower limit", answer: 22.6, tolerance: 0.05 },
              { label: "(b) Upper limit", answer: 27.4, tolerance: 0.05 },
              { label: "(c) Smallest $n$", answer: 43 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Unbiased variance",
                statement: "$s_{n-1}^2=\\dfrac{\\sum x^2-n\\bar x^2}{n-1}$.",
              },
              {
                kind: "formula",
                name: "$t$ interval",
                statement: "$\\bar x\\pm t_{n-1}\\dfrac{s_{n-1}}{\\sqrt n}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mean.",
                working: "\\bar x=\\frac{250}{10}=25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Substitute into the unbiased variance formula.",
                working: "s_{n-1}^2=\\frac{6350-10(25)^2}{9}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\frac{100}{9}=11.1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Standard deviation $s_{n-1}=3.333$ and 9 degrees of freedom, so $t=2.262$.",
                working: "t_{9}=2.262",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Margin of error.",
                working: "2.262\\times\\frac{3.333}{\\sqrt{10}}=2.385",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Interval.",
                working: "(22.6,\\ 27.4)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Width $2\\times1.96\\frac{3.333}{\\sqrt n}\\le2$, so $\\sqrt n\\ge6.533$.",
                working: "n\\ge42.7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Round up to the next integer.",
                working: "n=43",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "If many samples were taken and an interval built from each, about 95% of the intervals would contain the true mean.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 25; 11.1 (b) (22.6, 27.4) (c) 43 (d) 95% of such intervals contain $\\mu$.",
            commonErrors: [
              "Using $n$ rather than $n-1$ in the denominator.",
              "Using $z=1.96$ in (b) when the variance is estimated and $n$ is small.",
              "Stating there is a 95% probability that this interval contains $\\mu$.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which statistic is an unbiased estimate of the population variance $\\sigma^2$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\sigma_n^2=\\dfrac{\\sum x^2-n\\bar x^2}{n}$",
              },
              { id: "b", text: "$\\dfrac{\\sum x^2}{n}$" },
              { id: "c", text: "$\\bar x^{\\,2}$" },
              {
                id: "d",
                text: "$s_{n-1}^2=\\dfrac{\\sum x^2-n\\bar x^2}{n-1}$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Unbiased estimator",
                statement:
                  "$s_{n-1}^2$ uses denominator $n-1$ so that $\\mathrm{E}(s_{n-1}^2)=\\sigma^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The unbiased sample variance divides by $n-1$, not $n$.",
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
              "Choosing (a), the biased population-style variance.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A population has standard deviation $\\sigma=10$. For a random sample of size 25, what is the standard error of the mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$50$" },
              { id: "b", text: "$10$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$0.4$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard error",
                statement:
                  "The standard deviation of $\\bar X$ is $\\dfrac{\\sigma}{\\sqrt n}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply $\\frac{\\sigma}{\\sqrt n}=\\frac{10}{\\sqrt{25}}$.",
                working: "\\frac{10}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Evaluate.", working: "2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(c)** 2",
            commonErrors: [
              "Dividing by $n$ instead of $\\sqrt n$ (giving 0.4).",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A population has mean 80 and standard deviation 20. For a random sample of size 64, find $\\mathrm{P}(\\bar X<75)$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(\\bar X<75)$",
                answer: 0.0228,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement:
                  "$\\bar X\\approx\\mathrm{N}\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$ for large $n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The standard error is $\\frac{20}{\\sqrt{64}}=2.5$.",
                working: "\\bar X\\approx\\mathrm{N}(80,\\ 2.5^2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Standardise the boundary.",
                working: "z=\\frac{75-80}{2.5}=-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\mathrm{P}(Z<-2)=0.02275\\ldots\\approx0.0228",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.0228",
            commonErrors: ["Using standard deviation 20 for $\\bar X$."],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A random sample of 50 observations from a population with known standard deviation 10 has mean 100.\n\nFind a 95% confidence interval for the population mean. Give each limit to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Lower limit", answer: 97.2, tolerance: 0.05 },
              { label: "Upper limit", answer: 102.8, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Confidence interval, $\\sigma$ known",
                statement:
                  "$\\bar x\\pm z\\dfrac{\\sigma}{\\sqrt n}$ with $z=1.96$ for 95%.",
              },
            ],
            steps: [
              {
                reasoning: "Standard error.",
                working: "\\frac{10}{\\sqrt{50}}=1.4142",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Margin of error with $z=1.96$.",
                working: "1.96\\times1.4142=2.7719",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower limit.",
                working: "100-2.7719=97.2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Upper limit.",
                working: "100+2.7719=102.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(97.2, 102.8)",
            commonErrors: [
              "Dividing by $n$ rather than $\\sqrt n$.",
              "Using $t$ when $\\sigma$ is known and $n$ is large.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The standard deviation of a population is 24. What is the smallest sample size needed for the standard error of the mean to be at most 3?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$64$" },
              { id: "b", text: "$16$" },
              { id: "c", text: "$32$" },
              { id: "d", text: "$96$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Standard error",
                statement:
                  "$\\frac{\\sigma}{\\sqrt n}\\le3$ determines the required $n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Require $\\frac{24}{\\sqrt n}\\le3$, so $\\sqrt n\\ge8$.",
                working: "n\\ge64",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 64",
            commonErrors: ["Solving $\\frac{24}{n}\\le3$ and getting 8."],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A population has mean 200 and standard deviation 30, but its distribution is unknown and skewed. A random sample of 100 observations is taken.",
          parts: [
            {
              label: "a",
              prompt:
                "Using the central limit theorem, write down the approximate distribution of $\\bar X$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find $\\mathrm{P}(190<\\bar X<205)$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A 95% confidence interval for the population mean is found to be $(194.2,\\ 205.8)$. State what the 95% confidence level means.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement:
                  "$\\bar X\\approx\\mathrm{N}\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$ for large $n$ regardless of the population shape.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The mean of $\\bar X$ is $\\mu$ and its standard error is $\\frac{30}{\\sqrt{100}}=3$.",
                working: "\\bar X\\approx\\mathrm{N}(200,\\ 3^2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the variance $\\sigma^2/n=9$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Standardise both bounds.",
                working:
                  "z_1=\\frac{190-200}{3}\\approx-3.33,\\quad z_2=\\frac{205-200}{3}\\approx1.67",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use the GDC.",
                working: "\\Phi(1.67)-\\Phi(-3.33)\\approx0.952",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The confidence level refers to the method, not this one interval.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "About 95% of intervals constructed in this way contain the true mean $\\mu$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\mathrm{N}(200,9)$ (b) 0.952 (c) 95% of such intervals contain $\\mu$.",
            commonErrors: [
              "Claiming there is a 95% probability that this particular interval contains $\\mu$.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A 95% confidence interval for a population mean is found to be $(10,\\ 20)$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "About 95% of intervals constructed this way contain $\\mu$",
              },
              { id: "b", text: "The population mean must be 15" },
              { id: "c", text: "95% of the data values lie between 10 and 20" },
              {
                id: "d",
                text: "There is a 95% probability that $\\mu$ lies in $(10,20)$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Confidence interval",
                statement:
                  "The confidence level describes the long-run proportion of intervals that contain the parameter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mu$ is fixed, so the probability statement applies to the method across repeated samples.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Interpreting the interval as a probability statement about $\\mu$.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 5,
          stem: "A random sample of 12 observations from a normal population has mean 45 and sample standard deviation 6.\n\nUse a $t$ distribution to find a 95% confidence interval for the population mean. Give each limit to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Lower limit", answer: 41.2, tolerance: 0.05 },
              { label: "Upper limit", answer: 48.8, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "$t$ interval",
                statement:
                  "$\\bar x\\pm t_{n-1}\\dfrac{s_{n-1}}{\\sqrt n}$; here $t_{11}=2.201$.",
              },
            ],
            steps: [
              {
                reasoning: "Standard error of the mean.",
                working: "\\frac{6}{\\sqrt{12}}=1.7321",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Critical value with 11 degrees of freedom.",
                working: "t_{11}=2.201",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Margin of error.",
                working: "2.201\\times1.7321=3.812",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Lower limit.",
                working: "45-3.812=41.2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Upper limit.",
                working: "45+3.812=48.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(41.2, 48.8)",
            commonErrors: [
              "Using $z=1.96$ instead of the $t$ value for a small sample with estimated variance.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q13",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "Let $X_1,\\dots,X_n$ be independent observations from a population with mean $\\mu$ and variance $\\sigma^2$, and let $\\bar X=\\frac{1}{n}\\sum X_i$ be their sample mean.",
          parts: [
            {
              label: "a",
              prompt: "Show that $\\mathrm{E}(\\bar X)=\\mu$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Show that $\\mathrm{Var}(\\bar X)=\\dfrac{\\sigma^2}{n}$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Given $\\mu=100$, $\\sigma=15$ and $n=36$, find $\\mathrm{P}(\\bar X>105)$ to 3 significant figures using the central limit theorem.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the smallest $n$ such that $\\mathrm{Var}(\\bar X)\\le4$.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "State the condition on $n$ for the central limit theorem approximation to be reliable.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expectation and variance of a sum",
                statement:
                  "$\\mathrm{E}(\\sum X_i)=\\sum\\mathrm{E}(X_i)$ and, for independent variables, $\\mathrm{Var}(\\sum X_i)=\\sum\\mathrm{Var}(X_i)$.",
              },
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement:
                  "$\\bar X\\approx\\mathrm{N}(\\mu,\\sigma^2/n)$ for large $n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Expectation of a constant multiple is the constant times the expectation.",
                working:
                  "\\mathrm{E}(\\bar X)=\\frac{1}{n}\\sum\\mathrm{E}(X_i)=\\frac{n\\mu}{n}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify.",
                working: "=\\mu",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $\\mathrm{Var}(cX)=c^2\\mathrm{Var}(X)$ and independence.",
                working:
                  "\\mathrm{Var}(\\bar X)=\\frac{1}{n^2}\\sum\\mathrm{Var}(X_i)=\\frac{n\\sigma^2}{n^2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "=\\frac{\\sigma^2}{n}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Independence is what allows the variances to add.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Standard error $\\frac{15}{\\sqrt{36}}=2.5$, so $z=\\frac{105-100}{2.5}=2$.",
                working: "z=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use the GDC.",
                working: "\\mathrm{P}(Z>2)=0.0228",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Require $\\frac{\\sigma^2}{n}\\le4$.",
                working: "\\frac{225}{n}\\le4\\Rightarrow n\\ge56.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Round up to the next integer.",
                working: "n=57",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The approximation improves as the sample grows.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) shown (c) 0.0228 (d) 57 (e) $n$ must be large.",
            commonErrors: [
              "Writing $\\mathrm{Var}(\\bar X)=\\sigma^2/n^2$.",
              "Rounding 56.25 down to 56.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A sample of $n=8$ observations has $\\sum x=40$ and $\\sum x^2=210$. Which value is the unbiased estimate $s_{n-1}^2$ of the population variance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.43$" },
              { id: "b", text: "$10$" },
              { id: "c", text: "$1.25$" },
              { id: "d", text: "$30$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Unbiased variance",
                statement: "$s_{n-1}^2=\\dfrac{\\sum x^2-n\\bar x^2}{n-1}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\bar x=5$, so $s_{n-1}^2=\\frac{210-8(25)}{7}=\\frac{10}{7}\\approx1.43$.",
                working: "\\frac{10}{7}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 1.43",
            commonErrors: [
              "Dividing by $n=8$ (giving 1.25).",
              "Forgetting to subtract $n\\bar x^2$ (giving 30).",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows the approximate distribution of the sample mean $\\bar X$ for samples of size $n=25$ from a population with mean $\\mu=100$ and standard deviation $\\sigma=25$, so $\\bar X\\approx\\mathrm{N}(100,5^2)$. Find $\\mathrm{P}(\\bar X>110)$, giving your answer to 3 significant figures.",
          figure: {
            kind: "graph",
            x: [85, 115],
            y: [0, 4.5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [90, 0.54],
                  [92, 1.11],
                  [94, 1.94],
                  [96, 2.9],
                  [98, 3.68],
                  [100, 3.99],
                  [102, 3.68],
                  [104, 2.9],
                  [106, 1.94],
                  [108, 1.11],
                  [110, 0.54],
                ],
                label: "$\\bar X\\sim\\mathrm{N}(100,5^2)$",
              },
            ],
            caption:
              "The region to the right of $\\bar X=110$ is the required probability.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Probability", answer: 0.0228, tolerance: 0.0001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Central limit theorem",
                statement: "$\\bar X\\approx\\mathrm{N}(\\mu,\\sigma^2/n)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Standardise using the standard error $\\frac{25}{\\sqrt{25}}=5$.",
                working: "z=\\frac{110-100}{5}=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to a standard normal probability.",
                working: "\\mathrm{P}(\\bar X>110)=\\mathrm{P}(Z>2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate on the GDC.",
                working: "0.02275\\ldots\\approx0.0228",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.0228",
            commonErrors: [
              "Using $\\sigma=25$ instead of the standard error 5 in the $z$-score.",
            ],
          },
        },
        {
          id: "aihl-u5-clt-confidence-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A random sample of 64 observations gives $\\bar x=50$ and $s_{n-1}=8$. The table gives critical values for confidence intervals. Construct a 99% confidence interval for the population mean, giving each limit to 3 significant figures.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Critical values for confidence intervals",
                columns: ["Confidence level", "Critical value"],
                rows: [
                  ["90%", "$1.645$"],
                  ["95%", "$1.96$"],
                  ["99%", "$2.576$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Lower limit", answer: 47.4, tolerance: 0.05 },
              { label: "Upper limit", answer: 52.6, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Confidence interval",
                statement: "$\\bar x\\pm z\\,\\frac{s_{n-1}}{\\sqrt n}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the 99% critical value $z=2.576$ from the table.",
                working: "z=2.576",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Margin of error: $2.576\\times\\frac{8}{\\sqrt{64}}=2.576\\times1=2.576$.",
                working: "50\\pm2.576",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both limits.",
                working: "(47.4,\\ 52.6)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(47.4, 52.6)",
            commonErrors: [
              "Using $z=1.96$ (the 95% value) instead of 2.576.",
              "Dividing by $n=64$ rather than $\\sqrt{64}=8$.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u5-hypothesis-tests",
      title: "Binomial and Poisson hypothesis tests",
      skill:
        "Carry out one-tailed hypothesis tests, find critical regions, and calculate probabilities of type I and type II errors.",
      lesson: {
        sections: [
          {
            heading: "Setting up a test",
            body: "State $H_0$ (the parameter takes a specific value) and $H_1$ (one-tailed or two-tailed). Assuming $H_0$, find the p-value or the critical region. For a one-tailed upper test of $X\\sim\\mathrm{B}(n,p)$, the p-value is $\\mathrm{P}(X\\ge x_{\\text{obs}})$. Reject $H_0$ if the p-value is less than the significance level, then state a conclusion in context.",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                {
                  title: "State hypotheses",
                  detail: "H0 and H1 (one- or two-tailed)",
                  icon: "book-open",
                },
                {
                  title: "Find p-value or critical region",
                  detail: "Assuming H0 is true",
                  icon: "calculator",
                },
                {
                  title: "Compare with significance level",
                  detail: "Reject if p-value is below alpha",
                  icon: "git-branch",
                },
                {
                  title: "Conclude in context",
                  detail: "Evidence for or against H0?",
                  icon: "check-circle",
                },
              ],
              caption: "The four steps of a hypothesis test.",
            },
          },
          {
            heading: "Critical regions",
            body: "The critical region is the largest set of extreme values whose total probability under $H_0$ is at most the significance level. Because the distribution is discrete, the **actual** significance level is usually smaller than the nominal level, and it is the probability of a type I error.",
            figure: {
              kind: "table",
              panels: [
                {
                  title:
                    "$X\\sim\\mathrm{Po}(4)$: probabilities and cumulative probabilities",
                  columns: [
                    "$x$",
                    "$\\mathrm{P}(X=x)$",
                    "$\\mathrm{P}(X\\le x)$",
                  ],
                  rows: [
                    ["0", "$0.0183$", "$0.0183$"],
                    ["1", "$0.0733$", "$0.0916$"],
                    ["2", "$0.1465$", "$0.2381$"],
                    ["3", "$0.1954$", "$0.4335$"],
                    ["4", "$0.1954$", "$0.6288$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Type II errors",
            body: "A type II error occurs when $H_0$ is false but the observed value falls outside the critical region. Fix the critical region from $H_0$, then calculate the probability of landing outside it using the true parameter value. It decreases as the true value moves further from $H_0$ or as $n$ increases.",
          },
        ],
        keyFormulas: [
          {
            name: "Type I error",
            statement:
              "$\\mathrm{P}(\\text{reject }H_0\\mid H_0\\text{ true})=\\mathrm{P}(\\text{critical region}\\mid H_0)$",
          },
          {
            name: "Type II error",
            statement:
              "$\\mathrm{P}(\\text{not in critical region}\\mid\\text{true parameter})$",
          },
        ],
        workedExample: {
          problem:
            "$X\\sim\\mathrm{Po}(4)$ under $H_0$ and $H_1$ is that the mean is lower. Find the critical region at the 5% level.",
          solution:
            "$\\mathrm{P}(X\\le0)=e^{-4}=0.0183$ and $\\mathrm{P}(X\\le1)=5e^{-4}=0.0916$, which is above 0.05. The critical region is $X=0$ and the actual significance level is 0.0183.",
          figure: {
            kind: "graph",
            x: [-0.5, 9],
            y: [0, 0.22],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0.018],
                  [1, 0.073],
                  [2, 0.147],
                  [3, 0.195],
                  [4, 0.195],
                  [5, 0.156],
                  [6, 0.104],
                  [7, 0.06],
                  [8, 0.03],
                ],
                label: "$\\mathrm{P}(X=x)$ for $\\mathrm{Po}(4)$",
              },
            ],
            caption:
              "Only the single bar at $x=0$ lies in the lower-tail critical region at the 5% level.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-hypothesis-tests-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which statement correctly describes a type II error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Not rejecting $H_0$ when $H_0$ is false" },
              { id: "b", text: "Rejecting $H_0$ when $H_0$ is true" },
              { id: "c", text: "Rejecting $H_1$ when $H_1$ is false" },
              { id: "d", text: "Accepting $H_0$ when the p-value is small" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type II error",
                statement: "Failing to reject $H_0$ when it is false.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Option (a) is a type I error; (b) is the definition of type II.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: ["Reversing type I and type II."],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A manufacturer claims that 30% of a product is defective. A buyer thinks the proportion is higher and tests 20 items, finding 10 defective. Let $X\\sim\\mathrm{B}(20,p)$.\n\nTest $H_0:p=0.3$ against $H_1:p>0.3$. Find the p-value and state the conclusion at the 5% significance level.",
          response: {
            type: "numeric",
            parts: [{ label: "p-value", answer: 0.048, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "p-value",
                statement: "$\\mathrm{P}(X\\ge10\\mid p=0.3)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Under $H_0$, $X\\sim\\mathrm{B}(20,0.3)$ and the upper tail is relevant.",
                working:
                  "p\\text{-value}=\\mathrm{P}(X\\ge10)=1-\\mathrm{P}(X\\le9)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the GDC.",
                working: "1-0.9520=0.0480",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Compare with 0.05 and conclude in context.",
                working: "0.048<0.05",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "p-value $=0.048<0.05$, so reject $H_0$: there is evidence that the proportion of defective items exceeds 30%.",
            commonErrors: [
              "Using $\\mathrm{P}(X\\ge 9)$ or $\\mathrm{P}(X=10)$.",
              "Concluding that $H_0$ is proved true.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The number of faults per week in a factory is modelled by $\\mathrm{Po}(4)$. After a process change, the manager believes the mean number of faults has decreased. A test at the 5% significance level is carried out with $H_0:m=4$ and $H_1:m<4$, based on one week's count.\n\n(a) The count in the test week is 1. Find the p-value.\n\n(b) Find the actual significance level of the test, that is the probability of a type I error.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) p-value", answer: 0.0916, tolerance: 0.0005 },
              {
                label: "(b) Actual significance level",
                answer: 0.0183,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Poisson probability",
                statement: "$\\mathrm{P}(X=r)=\\dfrac{e^{-m}m^r}{r!}$.",
              },
              {
                kind: "definition",
                name: "Significance level",
                statement:
                  "The probability of the critical region under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning: "Lower-tail p-value under $\\mathrm{Po}(4)$.",
                working: "\\mathrm{P}(X\\le1)=e^{-4}(1+4)=0.0916",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$0.0916>0.05$, so $H_0$ is not rejected (no evidence of a decrease).",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Critical region: $\\mathrm{P}(X\\le1)=0.0916>0.05$ but $\\mathrm{P}(X\\le0)=0.0183\\le0.05$, so the critical region is $X=0$.",
                working: "X=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The actual significance level equals the probability of the critical region.",
                working: "e^{-4}=0.0183",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.0916 (do not reject $H_0$) (b) 0.0183",
            commonErrors: [
              "Taking the actual significance level to be 0.05.",
              "Including $X=1$ in the critical region.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Power of a binomial test.** A coin is tossed $n$ times and the number of heads $X\\sim\\mathrm{B}(n,p)$. A test at the 5% level of $H_0:p=0.5$ against $H_1:p>0.5$ is carried out, rejecting $H_0$ for large values of $X$.\n\nA type II error is made when $H_0$ is not rejected although $p$ takes a particular value greater than 0.5.",
          parts: [
            {
              label: "a",
              prompt:
                "For $n=10$, find the critical region and the actual significance level.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "For $n=10$, find the probability of a type II error when $p=0.8$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "For $n=10$, find the probability of a type II error when $p=0.6$, and explain why it is larger than in part (b).",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "For $n=20$, find the critical region and the actual significance level.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "For $n=20$ and $p=0.8$, find the probability of a type II error. Comment on the effect of increasing $n$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type I and type II errors",
                statement:
                  "Type I: reject a true $H_0$; type II: do not reject a false $H_0$.",
              },
              {
                kind: "principle",
                name: "Critical region",
                statement:
                  "Largest upper tail with probability at most 0.05 under $H_0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Under $H_0$, $X\\sim\\mathrm{B}(10,0.5)$. $\\mathrm{P}(X\\ge8)=0.0547>0.05$.",
                working: "\\mathrm{P}(X\\ge8)=0.0547",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$\\mathrm{P}(X\\ge9)=0.0107\\le0.05$, so the critical region is $X\\ge9$.",
                working: "X\\ge9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "The actual significance level is the tail probability.",
                working: "0.0107",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Under $p=0.8$, $X\\sim\\mathrm{B}(10,0.8)$ and $\\mathrm{P}(X\\ge9)=0.3758$.",
                working: "\\mathrm{P}(X\\ge 9)=0.3758",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Type II is the complement.",
                working: "1-0.3758=0.624",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Under $p=0.6$, $\\mathrm{P}(X\\ge9)=0.0464$, so type II is $0.954$.",
                working: "1-0.0464=0.954",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$p=0.6$ is closer to the null value 0.5, so a result in the critical region is much less likely; the test has little power to detect small departures.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Under $\\mathrm{B}(20,0.5)$: $\\mathrm{P}(X\\ge14)=0.0577>0.05$ and $\\mathrm{P}(X\\ge15)=0.0207$.",
                working: "X\\ge15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Actual significance level.",
                working: "0.0207",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Under $\\mathrm{B}(20,0.8)$: $\\mathrm{P}(X\\ge15)=0.8042$.",
                working: "\\mathrm{P}(X\\ge15)=0.8042",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Type II is the complement.",
                working: "1-0.8042=0.196",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The type II error falls from 0.624 to 0.196, so a larger sample makes the test more likely to detect that $H_0$ is false.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $X\\ge9$; 0.0107 (b) 0.624 (c) 0.954; closer to 0.5 (d) $X\\ge15$; 0.0207 (e) 0.196; larger $n$ reduces the type II error.",
            commonErrors: [
              "Computing the type II error under $p=0.5$.",
              "Using the nominal 5% as the probability of type I error.",
            ],
            examinerNote:
              "Check values: P(X>=9) for B(10,0.8) = 10(0.8^9)(0.2)+0.8^10 = 0.2684+0.1074.",
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement correctly defines the p-value of a hypothesis test?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The probability, assuming $H_0$ is true, of a result at least as extreme as the one observed",
              },
              { id: "b", text: "The probability that $H_0$ is true" },
              { id: "c", text: "The significance level of the test" },
              { id: "d", text: "The probability of a type II error" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "p-value",
                statement:
                  "Probability under $H_0$ of a result at least as extreme as observed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The p-value is computed assuming $H_0$ and measures extremeness of the data.",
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
              "Confusing the p-value with the significance level or the probability that $H_0$ is true.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a hypothesis test, the critical region is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The complement of the acceptance region of $H_1$",
              },
              {
                id: "b",
                text: "The set of values of the test statistic for which $H_0$ is rejected",
              },
              {
                id: "c",
                text: "The set of values for which the p-value exceeds the significance level",
              },
              {
                id: "d",
                text: "The set of values for which $H_1$ is rejected",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical region",
                statement:
                  "Values of the test statistic leading to rejection of $H_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The critical region collects the extreme values that trigger rejection of $H_0$.",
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
            commonErrors: ["Reversing the roles of $H_0$ and $H_1$."],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A test of $H_0:p=0.4$ against $H_1:p>0.4$ at the 5% significance level uses $X\\sim\\mathrm{B}(10,p)$. The observed value is $x=7$.\n\nFind the p-value and state the conclusion.",
          response: {
            type: "numeric",
            parts: [{ label: "p-value", answer: 0.0548, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "p-value",
                statement:
                  "For an upper-tail test, $\\mathrm{p\\text{-value}}=\\mathrm{P}(X\\ge x_{\\text{obs}}\\mid H_0)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Under $H_0$, $X\\sim\\mathrm{B}(10,0.4)$ and the upper tail applies.",
                working:
                  "\\mathrm{p\\text{-value}}=\\mathrm{P}(X\\ge7)=1-\\mathrm{P}(X\\le6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the GDC.",
                working: "\\mathrm{P}(X\\le6)=0.94520",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract.",
                working: "1-0.94520=0.05480",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$0.0548>0.05$, so $H_0$ is not rejected: insufficient evidence that $p>0.4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "p-value $=0.0548$; do not reject $H_0$ at the 5% level.",
            commonErrors: [
              "Using $\\mathrm{P}(X\\ge6)$ or $\\mathrm{P}(X=7)$.",
              "Rejecting $H_0$ because 7 is 'large'.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Under $H_0$, $X\\sim\\mathrm{B}(12,0.5)$ and the test of $H_0:p=0.5$ against $H_1:p<0.5$ at the 5% level has critical region $X\\le2$.\n\nFind the probability of a type II error when the true value of $p$ is 0.3.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Type II error probability",
                answer: 0.747,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type II error",
                statement:
                  "Not rejecting $H_0$ when it is false: the observed value falls outside the critical region.",
              },
            ],
            steps: [
              {
                reasoning: "Outside the critical region means $X\\ge3$.",
                working:
                  "\\mathrm{P}(\\text{type II})=\\mathrm{P}(X\\ge3\\mid p=0.3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Compute the acceptance probability under the true parameter.",
                working: "\\mathrm{P}(X\\le2\\mid p=0.3)=0.25282",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract from 1.",
                working: "1-0.25282=0.74718",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "0.747",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.747",
            commonErrors: [
              "Computing the probability under $p=0.5$ instead of $p=0.3$.",
              "Reporting $\\mathrm{P}(X\\le2)=0.253$, which is the acceptance probability, not the type II error.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The number of faults per week is modelled by $\\mathrm{Po}(3)$ under $H_0$. A test of $H_0:m=3$ against $H_1:m>3$ at the 5% level is carried out, and the observed count is 6.\n\nFind the p-value and state the conclusion.",
          response: {
            type: "numeric",
            parts: [{ label: "p-value", answer: 0.0839, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "p-value",
                statement:
                  "For an upper-tail Poisson test, $\\mathrm{p\\text{-value}}=\\mathrm{P}(X\\ge x_{\\text{obs}})$ under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning: "Use the complement for the upper tail.",
                working:
                  "\\mathrm{p\\text{-value}}=\\mathrm{P}(X\\ge6)=1-\\mathrm{P}(X\\le5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the cumulative probability.",
                working: "\\mathrm{P}(X\\le5)=0.91608",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract.",
                working: "1-0.91608=0.08392",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$0.0839>0.05$, so $H_0$ is not rejected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "p-value $=0.0839$; do not reject $H_0$ at the 5% level.",
            commonErrors: [
              "Computing $\\mathrm{P}(X=6)$ only.",
              "Using $\\mathrm{P}(X\\le6)$ instead of $\\mathrm{P}(X\\le5)$ in the complement.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For a hypothesis test at a fixed significance level, as the sample size $n$ increases, the probability of a type II error for a fixed alternative generally:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "cannot be determined" },
              { id: "b", text: "increases" },
              { id: "c", text: "stays the same" },
              { id: "d", text: "decreases" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Power of a test",
                statement:
                  "Larger samples make the test more likely to detect a false $H_0$, reducing the type II error.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Increasing $n$ concentrates the sampling distribution, so departures from $H_0$ are easier to detect.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** decreases",
            commonErrors: [
              "Thinking the type II error is fixed by the significance level — that is the type I error.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A manufacturer claims that 5% of its items are defective. An inspector tests $H_0:p=0.05$ against $H_1:p>0.05$ at the 5% significance level using a random sample of 30 items, of which 5 are defective. Let $X$ be the number of defectives in the sample.",
          parts: [
            {
              label: "a",
              prompt:
                "State $H_0$ and $H_1$, and give the distribution of $X$ under $H_0$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the p-value to 4 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State the conclusion with a reason.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Write down the actual significance level of the test.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hypotheses and model",
                statement:
                  "$H_0:p=0.05$, $H_1:p>0.05$; under $H_0$, $X\\sim\\mathrm{B}(30,0.05)$.",
              },
              {
                kind: "principle",
                name: "p-value",
                statement: "$\\mathrm{P}(X\\ge5)$ under $H_0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "State the null and alternative hypotheses.",
                working: "H_0:p=0.05,\\ H_1:p>0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Give the distribution under $H_0$.",
                working: "X\\sim\\mathrm{B}(30,0.05)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The p-value is the upper tail from the observed value.",
                working:
                  "\\mathrm{p\\text{-value}}=\\mathrm{P}(X\\ge5)=1-\\mathrm{P}(X\\le4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compute the cumulative probability.",
                working: "\\mathrm{P}(X\\le4)=0.98436",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract.",
                working: "1-0.98436=0.01564",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Compare with the significance level.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Since $0.0156<0.05$, reject $H_0$: there is evidence the defective proportion exceeds 5%.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The observed value 5 is the smallest value in the critical region, so the actual significance level equals the p-value.",
                working: "0.0156",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $H_0:p=0.05$, $H_1:p>0.05$; $X\\sim\\mathrm{B}(30,0.05)$ (b) 0.0156 (c) reject $H_0$ (d) 0.0156",
            commonErrors: [
              "Using $\\mathrm{P}(X\\le5)$ or $\\mathrm{P}(X=5)$.",
              "Forgetting to state the conclusion in context.",
            ],
            examinerNote:
              "Because the observed count is the boundary of the critical region, the p-value coincides with the actual significance level.",
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A Poisson test of $H_0:m=4$ against $H_1:m<4$ at the 5% level has critical region $X=0$. If the true mean is actually 2, find the probability of a type II error.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.271$" },
              { id: "b", text: "$0.865$" },
              { id: "c", text: "$0.135$" },
              { id: "d", text: "$0.406$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type II error",
                statement:
                  "Failing to reject $H_0$ when it is false: the count falls outside the critical region $X=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Outside the critical region means $X\\ge1$, evaluated under $\\mathrm{Po}(2)$.",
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
            finalAnswer: "**(b)** 0.865",
            commonErrors: [
              "Using $m=4$ instead of the true value $m=2$.",
              "Answering $e^{-2}=0.135$, which is the type I error probability.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q13",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "A coin is tossed $n$ times and $X\\sim\\mathrm{B}(n,p)$ is the number of heads. A test at the 5% level of $H_0:p=0.5$ against $H_1:p>0.5$ rejects $H_0$ for large values of $X$. Take $n=16$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the critical region and the actual significance level.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the probability of a type II error when $p=0.75$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability of a type II error when $p=0.6$, and explain why it is larger than in part (b).",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Comment on how increasing $n$ affects the type II error for a fixed alternative.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type I and type II errors",
                statement:
                  "Type I: reject a true $H_0$; type II: do not reject a false $H_0$.",
              },
              {
                kind: "principle",
                name: "Critical region",
                statement:
                  "Largest upper tail with probability at most 0.05 under $H_0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Under $H_0$, $X\\sim\\mathrm{B}(16,0.5)$. Check the tail probabilities.",
                working: "\\mathrm{P}(X\\ge12)=0.03839\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Confirm the next value is too large.",
                working: "\\mathrm{P}(X\\ge11)=0.10508\\ldots>0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "State the critical region and actual significance level.",
                working: "X\\ge12;\\ \\alpha_{\\text{actual}}=0.0384",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Under $p=0.75$, compute the rejection probability.",
                working: "\\mathrm{P}(X\\ge12\\mid p=0.75)=0.63046",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Type II is the complement.",
                working: "1-0.63046=0.36954\\approx0.370",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Under $p=0.6$, compute the rejection probability.",
                working: "\\mathrm{P}(X\\ge12\\mid p=0.6)=0.16657",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Type II is the complement.",
                working: "1-0.16657=0.83343\\approx0.833",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$p=0.6$ is closer to 0.5, so a result in the critical region is much less likely.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "For a fixed alternative away from $H_0$, increasing $n$ reduces the type II error.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A larger sample gives the test more power to detect that $H_0$ is false.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $X\\ge12$; 0.0384 (b) 0.370 (c) 0.833; $p=0.6$ is closer to $H_0$ (d) larger $n$ reduces the type II error.",
            commonErrors: [
              "Using $p=0.5$ when computing the type II error.",
              "Treating the nominal 5% as the actual significance level.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$X\\sim\\mathrm{B}(8,0.25)$. Find $\\mathrm{P}(X=2)$ to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.104$" },
              { id: "b", text: "$0.208$" },
              { id: "c", text: "$0.311$" },
              { id: "d", text: "$0.500$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Binomial probability",
                statement: "$\\mathrm{P}(X=r)=\\binom nr p^r(1-p)^{n-r}$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=8$, $p=0.25$, $r=2$.",
                working: "\\binom82(0.25)^2(0.75)^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "28(0.0625)(0.177979)=0.31146\\ldots\\approx0.311",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 0.311",
            commonErrors: ["Swapping $p$ and $1-p$."],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Under $H_0$, $X\\sim\\mathrm{Po}(3)$. The table shows the probabilities of $X$. A one-tailed test at the 5% significance level has alternative hypothesis $H_1:\\mu<3$. State the critical region for this test.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$X\\sim\\mathrm{Po}(3)$",
                columns: [
                  "$x$",
                  "$\\mathrm{P}(X=x)$",
                  "$\\mathrm{P}(X\\le x)$",
                ],
                rows: [
                  ["0", "$0.0498$", "$0.0498$"],
                  ["1", "$0.1494$", "$0.1991$"],
                  ["2", "$0.2240$", "$0.4232$"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$X=0$" },
              { id: "b", text: "$X\\le1$" },
              { id: "c", text: "$X\\ge2$" },
              { id: "d", text: "$X\\le2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Critical region",
                statement:
                  "The critical region is the largest set of extreme values with total probability at most the significance level under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a lower-tail test, accumulate from $x=0$: $\\mathrm{P}(X\\le0)=0.0498<0.05$ but $\\mathrm{P}(X\\le1)=0.1991>0.05$.",
                working: "0.0498<0.05<0.1991",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only $x=0$ can be included, so the critical region is $X=0$.",
                working: "X=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $X=0$",
            commonErrors: [
              "Including $x=1$, which pushes the probability above 0.05.",
              "Choosing an upper-tail region despite $H_1:\\mu<3$.",
            ],
          },
        },
        {
          id: "aihl-u5-hypothesis-tests-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Under $H_0$, $X\\sim\\mathrm{B}(10,0.3)$. A one-tailed lower test at the 5% significance level is carried out and the observed value is $x=2$. The table shows cumulative probabilities for $X$. Find the p-value for this observation.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$X\\sim\\mathrm{B}(10,0.3)$: cumulative probabilities",
                columns: ["$x$", "$\\mathrm{P}(X\\le x)$"],
                rows: [
                  ["0", "$0.0282$"],
                  ["1", "$0.1493$"],
                  ["2", "$0.3828$"],
                  ["3", "$0.6496$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "p-value", answer: 0.383, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "p-value",
                statement:
                  "For a one-tailed lower test, the p-value is $\\mathrm{P}(X\\le x_{\\text{obs}})$ under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the cumulative probability at $x=2$ from the table.",
                working: "\\mathrm{P}(X\\le2)=0.3828",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "For the lower-tail alternative, the p-value is this cumulative probability.",
                working: "p=0.3828",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $0.3828>0.05$, $H_0$ is not rejected; state the p-value.",
                working: "0.383",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conclude in context.",
                working: "p=0.383",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "p-value $=0.383$; do not reject $H_0$",
            commonErrors: [
              "Computing $\\mathrm{P}(X\\ge2)$ instead of $\\mathrm{P}(X\\le2)$ for the lower tail.",
              "Using the point probability $\\mathrm{P}(X=2)$ rather than the cumulative probability.",
            ],
          },
        },
      ],
    },
  ],
};
