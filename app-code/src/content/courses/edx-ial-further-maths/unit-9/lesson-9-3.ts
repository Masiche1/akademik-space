import type { Lesson } from "../../../types.ts";

export const lesson93: Lesson = {
  id: "edialfm-u9-lesson-9-3",
  code: "9-3",
  title: "Poisson Tests and t-Tests",
  goal: "I CAN test hypotheses about Poisson rates and population means using t-tests.",
  standards: ["WST03 S3", "Further hypothesis tests"],
  vocabulary: [
    {
      term: "t-test",
      definition:
        "Test for a population mean when variance unknown; statistic $t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}\\sim t_{n-1}$.",
    },
    {
      term: "Poisson rate test",
      definition:
        "Hypothesis test on event rate $\\lambda$ using Poisson counts.",
    },
    {
      term: "t-test",
      definition:
        "Test for a population mean when variance unknown; statistic $t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}\\sim t_{n-1}$.",
    },
  ],
  concepts: [
    {
      id: "edialfm-u9-poisson-test",
      title: "Poisson Hypothesis Tests",
      skill:
        "Test hypotheses about Poisson rates using critical regions and p-values.",
      lesson: {
        sections: [
          {
            heading: "Testing a rate",
            body: "$H_0:\\lambda=\\lambda_0$ vs $H_1:\\lambda>\\lambda_0$ (or $<$, or $\\ne$). Observed count $X\\sim\\text{Po}(\\lambda_0)$ under $H_0$ (scaled for time/space). Compute p-value $P(X\\ge x_{\\text{obs}})$ etc.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Poisson probabilities, $\\lambda=3$",
                  columns: ["$k$", "$P(X=k)$", "$P(X\\ge k)$"],
                  rows: [
                    ["$0$", "$0.0498$", "$1$"],
                    ["$1$", "$0.1494$", "$0.950$"],
                    ["$2$", "$0.2240$", "$0.801$"],
                    ["$3$", "$0.2240$", "$0.577$"],
                    ["$4$", "$0.1680$", "$0.353$"],
                    ["$5$", "$0.1008$", "$0.185$"],
                    ["$6$", "$0.0504$", "$0.084$"],
                    ["$7$", "$0.0216$", "$0.034$"],
                    ["$8$", "$0.0081$", "$0.012$"],
                    ["$9$", "$0.0027$", "$0.004$"],
                    ["$10$", "$0.0008$", "$0.001$"],
                  ],
                },
              ],
              caption:
                "The p-value for $x_{obs}=8$ is $P(X\\ge8)\\approx0.012$.",
            },
          },
          {
            heading: "Critical regions",
            body: "Find smallest $c$ with $P(X\\ge c)<\\alpha$ for upper-tail. Discrete distribution → actual significance may differ from nominal.",
          },
          {
            heading: "Two-sample comparison",
            body: "Compare rates from two Poisson samples via difference in means or chi-squared on counts — S3 extends S2 hypothesis testing to Poisson contexts.",
          },
        ],
        keyFormulas: [
          {
            name: "P-value",
            statement: "$p=P(X\\ge x_{\\text{obs}}\\mid H_0)$",
          },
        ],
        workedExample: {
          problem:
            "Claim mean rate $\\lambda=3$/hour; observed 8 in an hour. Test $H_1:\\lambda>3$ at $5\\%$.",
          solution:
            "$P(X\\ge8\\mid\\lambda=3)=1-P(X\\le7)\\approx1-0.988=0.012<0.05$ — reject $H_0$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Hypothesis test summary",
                columns: ["Item", "Value"],
                rows: [
                  ["$H_0$", "$\\lambda=3$"],
                  ["$H_1$", "$\\lambda>3$"],
                  ["Observed count", "$8$"],
                  ["p-value $P(X\\ge8)$", "$0.012$"],
                  ["Significance level", "$0.05$"],
                  ["Decision", "Reject $H_0$"],
                ],
                strongRows: [5],
              },
            ],
            caption:
              "Since $0.012<0.05$, the observed rate is significantly high.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-pt-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows Poisson probabilities for $\\lambda=2$. A sample gives an observed count of $X=6$. Using the table, find the p-value for a one-tailed test of $H_1:\\lambda>2$ and state whether $H_0$ is rejected at the $5\\%$ level.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Poisson probabilities, $\\lambda=2$",
                columns: ["$k$", "$P(X=k)$"],
                rows: [
                  ["$0$", "$0.1353$"],
                  ["$1$", "$0.2707$"],
                  ["$2$", "$0.2707$"],
                  ["$3$", "$0.1804$"],
                  ["$4$", "$0.0902$"],
                  ["$5$", "$0.0361$"],
                  ["$6$", "$0.0120$"],
                ],
              },
            ],
            caption: "The p-value is $P(X\\ge6)$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P-value",
                statement: "$p=P(X\\ge x_{obs}\\mid H_0)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P(X\\ge6)=1-P(X\\le5)=1-(0.1353+0.2707+0.2707+0.1804+0.0902+0.0361)$.",
                working: "1-0.9834",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the p-value.",
                working: "p=0.0166 \\approx 0.017",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$0.017<0.05$, so reject $H_0$ — there is evidence $\\lambda>2$.",
                working: "\\text{reject }H_0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "p-value $\\approx0.017$; reject $H_0$",
            commonErrors: [
              "Using $P(X=6)$ alone instead of $P(X\\ge6)$.",
              "Summing probabilities in the wrong tail.",
            ],
          },
        },
        {
          id: "edialfm-pt-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Under $H_0:\\lambda=\\lambda_0$, the test statistic follows:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Binomial only" },
              { id: "b", text: "Poisson distribution" },
              { id: "c", text: "Normal only" },
              { id: "d", text: "Uniform" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Poisson test",
                statement: "Count $\\sim$ Poisson under $H_0$.",
              },
            ],
            steps: [{ reasoning: "Definition.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Poisson",
          },
        },
        {
          id: "edialfm-pt-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $X\\sim\\text{Po}(3)$, find $P(X\\ge6)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tail probability",
                statement: "$1-P(X\\le5)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P(X\\le5)\\approx0.916$; $P(X\\ge6)\\approx0.084$.",
                working: "0.084",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State value.", marks: 1, markCode: "M" },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\approx0.084$",
            commonErrors: ["Wrong tail."],
          },
        },
        {
          id: "edialfm-pt-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A machine averages $2$ breakdowns/week. After maintenance, $5$ breakdowns occur in a week. Test $H_1:\\lambda>2$ at $5\\%$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Poisson test",
                statement: "$X\\sim\\text{Po}(2)$ under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P(X\\ge5)=1-P(X\\le4)=1-0.947=0.053>0.05$? Compute: $P(X\\le4)$ for Po(2) $=0.947$; tail $=0.053$.",
                working: "0.053",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $0.053>0.05$, just fails to reject at 5% (borderline).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State decision.", marks: 1, markCode: "A" },
              {
                reasoning: "Conclude: not significant at 5%.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Do not reject $H_0$ ($p\\approx0.053$)",
            commonErrors: ["Tail direction; boundary comparison."],
          },
        },
        {
          id: "edialfm-pt-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A call centre claims mean $4$ calls/hour. Over $10$ hours, $52$ calls received. Test $H_0:\\lambda=4$ vs $H_1:\\lambda>4$ at $5\\%$.",
          parts: [
            {
              label: "a",
              prompt: "State the distribution of total calls under $H_0$.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate the p-value.", marks: 4 },
            { label: "c", prompt: "State conclusion and interpret.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Poisson rate test",
                statement:
                  "Sum of Poissons is Poisson: total $\\sim\\text{Po}(40)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Total calls $T\\sim\\text{Po}(4\\times10)=\\text{Po}(40)$ under $H_0$.",
                working: "Po(40)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State distribution.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Observed $52$; p-value $=P(T\\ge52)$ with $T\\sim N(40,40)$ approx: $Z=\\frac{51.5-40}{\\sqrt{40}}=\\frac{11.5}{6.32}=1.82$; $P(Z>1.82)=0.034$.",
                working: "0.034",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State p-value $\\approx0.034$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Note normal approx acceptable for $\\lambda=40$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Or exact Poisson tables.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$0.034<0.05$ — reject $H_0$.",
                working: "reject",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State decision.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conclusion: evidence rate exceeds $4$/hour.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) $\\text{Po}(40)$ (b) $p\\approx0.034$ (c) reject $H_0$: rate $>4$/hr",
            commonErrors: ["Not scaling $\\lambda$; normal approx setup."],
          },
        },
      ],
    },
    {
      id: "edialfm-u9-ttest",
      title: "t-test for a population mean",
      skill:
        "Test $\\mu=\\mu_0$ when population variance is unknown using the t-distribution.",
      lesson: {
        sections: [
          {
            heading: "The test statistic",
            body: "With unknown $\\sigma$, use $t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$ with $n-1$ degrees of freedom. For large $n>30$ the normal approximation is acceptable.",
          },
          {
            heading: "Critical values",
            body: "Compare $|t|$ with the $n-1$ critical value for the chosen tails and significance level. Reject $H_0$ if the statistic lies beyond the critical value.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Critical values $t_{0.025}$ (two-tailed, $5\\%$)",
                  columns: ["df", "$t_{0.025}$", "df", "$t_{0.025}$"],
                  rows: [
                    ["$1$", "$12.706$", "$11$", "$2.201$"],
                    ["$2$", "$4.303$", "$12$", "$2.179$"],
                    ["$3$", "$3.182$", "$15$", "$2.131$"],
                    ["$4$", "$2.776$", "$20$", "$2.086$"],
                    ["$5$", "$2.571$", "$30$", "$2.042$"],
                    ["$6$", "$2.447$", "$40$", "$2.021$"],
                    ["$7$", "$2.365$", "", ""],
                    ["$8$", "$2.306$", "", ""],
                    ["$9$", "$2.262$", "", ""],
                    ["$10$", "$2.228$", "", ""],
                  ],
                },
              ],
              caption:
                "Reject $H_0$ when $|t|$ exceeds the critical value for $n-1$ degrees of freedom.",
            },
          },
          {
            heading: "Paired vs independent",
            body: "Paired data (before/after) use differences in a one-sample t-test on $\\bar d$. Independent samples require a two-sample t-test.",
          },
        ],
        keyFormulas: [
          {
            name: "t statistic",
            statement: "$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$, df $=n-1$",
          },
        ],
        workedExample: {
          problem:
            "Sample $n=10$, $\\bar x=52$, $s=5$. Test $\\mu=50$ two-tailed at $5\\%$.",
          solution:
            "$t=\\frac{52-50}{5/\\sqrt{10}}=\\frac{2}{1.581}=1.26$; critical value $t_{9,0.025}=2.26$; $1.26<2.26$ — do not reject $H_0$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "t-test summary",
                columns: ["Item", "Value"],
                rows: [
                  ["$n$", "$10$"],
                  ["$\\bar x$", "$52$"],
                  ["$s$", "$5$"],
                  ["$\\mu_0$", "$50$"],
                  ["test statistic $t$", "$1.26$"],
                  ["critical value $t_{9,0.025}$", "$2.26$"],
                  ["Decision", "Do not reject $H_0$"],
                ],
                strongRows: [6],
              },
            ],
            caption: "$|t|=1.26<2.26$, so there is insufficient evidence.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-tt-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table gives summary statistics for a sample. Test $H_0:\\mu=50$ against a two-tailed alternative at the $5\\%$ level; the critical value is $t_{11,0.025}=2.201$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sample summary",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Sample size $n$", "$12$"],
                  ["Sample mean $\\bar x$", "$48$"],
                  ["Sample standard deviation $s$", "$4$"],
                  ["Hypothesised mean $\\mu_0$", "$50$"],
                ],
              },
            ],
            caption:
              "Use $t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$ with $n-1$ df.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "t statistic",
                statement: "$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$, df $=n-1$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the t formula.",
                working: "t=\\frac{48-50}{4/\\sqrt{12}}=\\frac{-2}{1.155}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "t=-1.73",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$|t|=1.73<2.201$ and degrees of freedom $=11$.",
                working: "1.73<2.201",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Do not reject $H_0$.",
                working: "\\text{do not reject }H_0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=-1.73$; do not reject $H_0$",
            commonErrors: [
              "Using $\\sqrt{12}$ in the numerator instead of the denominator.",
              "Comparing $t$ rather than $|t|$ with the critical value.",
            ],
          },
        },
        {
          id: "edialfm-tt-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A one-sample t-test uses how many degrees of freedom?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$n-1$" },
              { id: "b", text: "$n+1$" },
              { id: "c", text: "$n$" },
              { id: "d", text: "$n-2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "df",
                statement: "One-sample t-test has $n-1$ degrees of freedom.",
              },
            ],
            steps: [{ reasoning: "Standard result.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** $n-1$",
          },
        },
        {
          id: "edialfm-tt-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Sample $n=16$, $\\bar x=20$, $s=4$. Compute the t statistic for $\\mu_0=18$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "t stat",
                statement:
                  "$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$ with $n-1$ df.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$t=\\frac{20-18}{4/\\sqrt{16}}=\\frac{2}{1}=2$ with $15$ df.",
                working: "t=2, df=15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State $t=2$.", marks: 1, markCode: "M" },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$t=2$, $15$ df",
            commonErrors: [
              "Using $n$ instead of $\\sqrt n$ in the denominator.",
            ],
          },
        },
        {
          id: "edialfm-tt-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Data: $n=25$, $\\bar x=10.5$, $s=2$. Test $\\mu=10$ vs $\\mu>10$ at $5\\%$ one-tailed (critical $t_{24}=1.71$).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "t-test",
                statement:
                  "One-tailed comparison of $|t|$ with the critical value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$t=\\frac{10.5-10}{2/\\sqrt{25}}=\\frac{0.5}{0.4}=1.25$.",
                working: "t=1.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$1.25<1.71$ — do not reject $H_0$.",
                working: "no reject",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State decision.", marks: 1, markCode: "A" },
              {
                reasoning: "Conclude: insufficient evidence that $\\mu>10$.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Do not reject $H_0$",
            commonErrors: ["One-tailed vs two-tailed critical value."],
          },
        },
        {
          id: "edialfm-tt-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A manufacturer claims mean fill $500$ ml, SD unknown. A sample of $n=20$ gives $\\bar x=498$, $s=4$.",
          parts: [
            {
              label: "a",
              prompt: "Compute the t statistic for $\\mu_0=500$ vs $\\mu<500$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State the critical region at $5\\%$ one-tailed (critical $t_{19}=1.73$).",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Conclude whether the claim is suspect.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "t-test",
                statement: "One-tailed lower test on the mean.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$t=\\frac{498-500}{4/\\sqrt{20}}=\\frac{-2}{0.894}=-2.24$.",
                working: "t=-2.24",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State $t\\approx-2.24$ with $19$ df.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State value.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Reject if $t<-1.73$ (lower tail).",
                working: "t<-1.73",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State region.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Since $-2.24<-1.73$, the statistic is in the critical region.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Reject $H_0$ — evidence the mean is below $500$ ml.",
                working: "reject",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State decision.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Interpret: underfilling is suspected.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) $t=-2.24$ (b) reject if $t<-1.73$ (c) reject $H_0$: underfilling",
            commonErrors: ["Sign direction; critical value side."],
          },
        },
      ],
    },
  ],
};
