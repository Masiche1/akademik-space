import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "aisl-u4-lesson-4-3",
  code: "4-3",
  title: "Hypothesis Testing",
  goal: "I CAN carry out and interpret chi-squared tests and the two-sample t-test using a GDC.",
  standards: ["SL 4.11"],
  vocabulary: [
    {
      term: "Null hypothesis",
      definition:
        "The default statement $H_0$ (no association, no difference, or the stated distribution fits) that is tested.",
    },
    {
      term: "Alternative hypothesis",
      definition:
        "The statement $H_1$ accepted if the data give sufficient evidence against $H_0$.",
    },
    {
      term: "Significance level",
      definition:
        "The probability threshold (commonly $5\\%$) below which the $p$-value leads to rejecting $H_0$.",
    },
    {
      term: "$p$-value",
      definition:
        "The probability, assuming $H_0$ is true, of obtaining a result at least as extreme as the one observed.",
    },
    {
      term: "Degrees of freedom",
      definition:
        "The number of values free to vary: $(r-1)(c-1)$ for a contingency table, $n-1$ categories for goodness of fit, $n_1+n_2-2$ for a two-sample pooled t-test.",
    },
    {
      term: "Expected frequency",
      definition:
        "The count predicted under $H_0$; for a contingency table, $\\dfrac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
    },
    {
      term: "Critical value",
      definition:
        "The boundary of the rejection region; reject $H_0$ if the test statistic exceeds it.",
    },
  ],
  concepts: [
    {
      id: "aisl-u4-chi-independence",
      title: "Chi-squared test for independence",
      skill:
        "State hypotheses, find expected frequencies, degrees of freedom, the $\\chi^2$ statistic and $p$-value, and conclude in context.",
      lesson: {
        sections: [
          {
            heading: "The test",
            body: "Use a $\\chi^2$ test for independence to test whether two categorical variables are associated. State $H_0$: the variables are independent; $H_1$: the variables are not independent (associated). Expected frequencies are $E=\\dfrac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$, and the statistic is $\\chi^2_{\\text{calc}}=\\sum\\dfrac{(O-E)^2}{E}$ with $\\nu=(r-1)(c-1)$ degrees of freedom. Expected frequencies should each be at least 5 for the test to be valid.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Observed contingency table (coffee vs heart disease)",
                  columns: ["", "Heart disease", "No disease", "Total"],
                  rows: [
                    ["Drink coffee", "$25$", "$115$", "$140$"],
                    ["Do not drink", "$15$", "$45$", "$60$"],
                    ["Total", "$40$", "$160$", "$200$"],
                  ],
                },
              ],
              caption:
                "Expected frequencies come from row total $\\times$ column total $\\div$ grand total.",
            },
          },
          {
            heading: "Making the decision",
            body: "Enter the observed table as a matrix in the GDC and run the $\\chi^2$ test: it gives $\\chi^2_{\\text{calc}}$, the $p$-value, $\\nu$ and the expected matrix. Reject $H_0$ if the $p$-value is less than the significance level (equivalently, if $\\chi^2_{\\text{calc}}$ exceeds the critical value). Write the conclusion in context, e.g. 'there is sufficient evidence at the $5\\%$ level to suggest that ... is associated with ...'. Never say that $H_0$ is 'proved'.",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                {
                  title: "State $H_0, H_1$",
                  detail: "Independence vs association",
                  icon: "book-open",
                },
                {
                  title: "Compute $\\chi^2$",
                  detail: "Statistic and $p$-value from GDC",
                  icon: "calculator",
                },
                {
                  title: "Compare",
                  detail: "$p$ vs significance level",
                  icon: "repeat",
                },
                {
                  title: "Conclude",
                  detail: "In context, never 'prove'",
                  icon: "check-circle",
                },
              ],
              caption: "Workflow for a chi-squared test for independence.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Test statistic",
            statement: "$\\chi^2_{\\text{calc}}=\\sum\\dfrac{(O-E)^2}{E}$",
          },
          { name: "Degrees of freedom", statement: "$\\nu=(r-1)(c-1)$" },
        ],
        workedExample: {
          problem:
            "A $2\\times3$ table has $\\chi^2_{\\text{calc}}=6.99$ with $\\nu=2$ and $p=0.0304$. Conclude at the $5\\%$ level.",
          solution:
            "$p=0.0304<0.05$, so reject $H_0$. There is sufficient evidence at the $5\\%$ level that the two variables are not independent.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Test output",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\chi^2_{\\text{calc}}$", "$6.99$"],
                  ["Degrees of freedom $\\nu$", "$2$"],
                  ["$p$-value", "$0.0304$"],
                  ["Significance level", "$0.05$"],
                  ["Decision", "$p < 0.05$ — reject $H_0$"],
                ],
              },
            ],
            caption: "A small $p$-value is evidence against $H_0$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-chi-independence-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A contingency table has 3 rows and 4 columns. How many degrees of freedom does a $\\chi^2$ test for independence have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "6" },
              { id: "c", text: "12" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement: "$\\nu=(r-1)(c-1)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $r=3$, $c=4$.",
                working: "(3-1)(4-1)=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 6",
            commonErrors: ["Using $r+c-2=5$ or the total number of cells, 12."],
          },
        },
        {
          id: "aisl-u4-chi-independence-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a survey, 150 students were asked whether they travel to school by walking or by bus.\n\n| | Walk | Bus | Total |\n|---|---|---|---|\n| Year 10 | 45 | 35 | 80 |\n| Year 11 | 25 | 45 | 70 |\n| Total | 70 | 80 | 150 |\n\nFind the expected frequency for Year 10 students who walk, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Expected frequency", answer: 37.3, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the Year 10 total by the Walk total and divide by the grand total.",
                working: "E=\\frac{80\\times70}{150}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E=37.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "37.3",
            commonErrors: [
              "Using the observed value 45, or dividing by a row total instead of the grand total.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A company records the preferred type of exercise of 80 people from each of two age groups.\n\n| | Running | Swimming | Cycling |\n|---|---|---|---|\n| Under 30 | 38 | 22 | 20 |\n| 30 and over | 22 | 28 | 30 |\n\nA $\\chi^2$ test for independence is carried out. Use your GDC to find (a) the $\\chi^2$ statistic to 3 significant figures, and (b) the $p$-value to 3 significant figures. Hence state the conclusion at the $5\\%$ significance level.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\chi^2_{\\text{calc}}$",
                answer: 6.99,
                tolerance: 0.005,
              },
              { label: "(b) $p$-value", answer: 0.0304, tolerance: 0.0001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decision rule",
                statement:
                  "Reject $H_0$ if the $p$-value is less than the significance level.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expected frequencies are $30,25,25$ in each row; $\\nu=(2-1)(3-1)=2$.",
                working:
                  "\\chi^2=\\sum\\frac{(O-E)^2}{E}=\\frac{64}{30}\\cdot2+\\frac{9}{25}\\cdot2+\\frac{25}{25}\\cdot2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the statistic.",
                working: "\\chi^2_{\\text{calc}}=6.99",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The p-value for $\\nu=2$.",
                working: "p=0.0304",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Since $0.0304<0.05$, reject $H_0$: there is sufficient evidence at the 5% level that exercise preference is associated with age group.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 6.99 (b) 0.0304; reject $H_0$ at the 5% level",
            commonErrors: [
              "Concluding 'accept $H_0$' rather than 'do not reject' when $p>0.05$.",
              "Using the wrong degrees of freedom.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A council surveys how residents usually travel to work: by bus, by bike or by car. The results for urban and rural residents are:\n\n| | Bus | Bike | Car | Total |\n|---|---|---|---|---|\n| Urban | 30 | 50 | 40 | 120 |\n| Rural | 50 | 30 | 10 | 90 |\n| Total | 80 | 80 | 50 | 210 |\n\nA $\\chi^2$ test for independence is carried out at the $5\\%$ significance level.",
          parts: [
            {
              label: "a",
              prompt: "State the null and alternative hypotheses.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write down the number of degrees of freedom.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Show that the expected frequency for rural residents who travel by car is 21.4 to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Use your GDC to find the $\\chi^2$ statistic, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "The $p$-value is $5.54\\times10^{-6}$. State the conclusion in context, and give a reason.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(b) Degrees of freedom", answer: 2 },
              {
                label: "(c) Expected frequency",
                answer: 21.4,
                tolerance: 0.05,
              },
              {
                label: "(d) $\\chi^2_{\\text{calc}}$",
                answer: 24.2,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$",
              },
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement: "$\\nu=(r-1)(c-1)$",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ if $p<$ significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Null hypothesis: no association.",
                working:
                  "H_0:\\ \\text{travel method is independent of area of residence}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Alternative hypothesis: association.",
                working:
                  "H_1:\\ \\text{travel method is not independent of area of residence}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Two rows and three columns.",
                working: "\\nu=(2-1)(3-1)=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Rural total times Car total over grand total.",
                working: "E=\\frac{90\\times50}{210}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate to give the stated answer (AG).",
                working: "E=21.43\\ldots=21.4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Sum $\\frac{(O-E)^2}{E}$ over all six cells (or use the GDC).",
                working: "\\chi^2=\\sum\\frac{(O-E)^2}{E}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=24.2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Compare the p-value with 0.05.",
                working: "5.54\\times10^{-6}<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Reject $H_0$ (equivalently, $24.2>5.99$, the critical value for $\\nu=2$).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "There is sufficient evidence at the 5% level that the method of travelling to work is associated with whether a person lives in an urban or rural area.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0$ independent, $H_1$ not independent (b) 2 (c) 21.4 (d) 24.2 (e) reject $H_0$ since $p<0.05$: travel method depends on area",
            commonErrors: [
              "Writing the hypotheses without context.",
              "Stating the conclusion without comparing $p$ with the significance level.",
            ],
            examinerNote:
              "Award the final R mark only if the conclusion is in context and follows from the comparison made (FT).",
          },
        },
        {
          id: "aisl-u4-chi-independence-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $\\chi^2$ test for independence is carried out on a contingency table for two categorical variables. Which pair of hypotheses is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$H_0$: there is association; $H_1$: there is no association",
              },
              {
                id: "b",
                text: "$H_0$: the variables are independent; $H_1$: the variables are not independent",
              },
              {
                id: "c",
                text: "$H_0$: the observed frequencies equal the expected frequencies; $H_1$: they never do",
              },
              {
                id: "d",
                text: "$H_0$: the variables are not independent; $H_1$: the variables are independent",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hypotheses for independence",
                statement:
                  "$H_0$ states the variables are independent (no association); $H_1$ states they are associated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a test of independence, $H_0$ claims no association between the two variables.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Reversing $H_0$ and $H_1$."],
          },
        },
        {
          id: "aisl-u4-chi-independence-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a contingency table, the expected frequency for a cell is calculated as:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$",
              },
              {
                id: "b",
                text: "$\\frac{\\text{grand total}}{\\text{row total}\\times\\text{column total}}$",
              },
              {
                id: "c",
                text: "$\\frac{\\text{observed frequency}}{\\text{grand total}}$",
              },
              {
                id: "d",
                text: "$\\frac{\\text{row total}+\\text{column total}}{\\text{grand total}}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Under independence, the expected count in a cell is the product of its row and column totals divided by the grand total.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Using the observed frequency or adding instead of multiplying the totals.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For a $\\chi^2$ test for independence to be valid, which condition should hold?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The sample size must be exactly 100" },
              { id: "b", text: "Every observed frequency must be at least 5" },
              { id: "c", text: "The variables must be numerical" },
              {
                id: "d",
                text: "Every expected frequency should be at least 5",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Validity of $\\chi^2$ test",
                statement:
                  "Expected frequencies should each be at least 5 for the chi-squared approximation to be valid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The chi-squared distribution approximates the test statistic only when expected frequencies are sufficiently large (at least 5).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Checking observed rather than expected frequencies.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A survey of 200 people recorded whether they prefer tea or coffee, by age group.\n\n| | Tea | Coffee | Total |\n|---|---|---|---|\n| Under 30 | 40 | 60 | 100 |\n| 30 and over | 30 | 70 | 100 |\n| Total | 70 | 130 | 200 |\n\nFind the expected frequency for 'Under 30' people who prefer tea.",
          response: {
            type: "numeric",
            parts: [{ label: "Expected frequency", answer: 35 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the Under 30 total by the Tea total and divide by 200.",
                working: "E=\\frac{100\\times70}{200}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E=35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "35",
            commonErrors: [
              "Using the observed value 40, or dividing by a row total instead of the grand total.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A $2\\times2$ contingency table has observed frequencies 30, 20, 10, 40 with row and column totals 50, 50, 40, 60 and grand total 100. Show that the $\\chi^2$ statistic is approximately 16.7.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\chi^2_{\\text{calc}}$",
                answer: 16.7,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Test statistic",
                statement: "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expected frequencies are $\\frac{50\\times40}{100}=20$ and $\\frac{50\\times60}{100}=30$ in each row.",
                working: "E=20,\\ 30,\\ 20,\\ 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum $\\frac{(O-E)^2}{E}$ over the four cells.",
                working:
                  "\\chi^2=\\frac{100}{20}+\\frac{100}{30}+\\frac{100}{20}+\\frac{100}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=16.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2_{\\text{calc}}\\approx16.7$",
            commonErrors: [
              "Using expected frequencies in the numerator $(O-E)^2$ instead of observed minus expected.",
              "Forgetting to divide each squared difference by its expected frequency.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A company records the preferred type of exercise of 60 people from each of two age groups.\n\n| | Running | Swimming | Cycling |\n|---|---|---|---|\n| Under 30 | 20 | 30 | 10 |\n| 30 and over | 15 | 25 | 20 |\n\nA $\\chi^2$ test for independence is carried out. Use your GDC to find (a) the $\\chi^2$ statistic, to 3 significant figures, and (b) the $p$-value, to 3 significant figures.",
          parts: [
            {
              label: "a",
              prompt: "$\\chi^2_{\\text{calc}}$ to 3 s.f.",
              marks: 2,
            },
            { label: "b", prompt: "$p$-value to 3 s.f.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\chi^2_{\\text{calc}}$",
                answer: 4.5,
                tolerance: 0.005,
              },
              { label: "(b) $p$-value", answer: 0.105, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Test statistic",
                statement:
                  "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$ with $\\nu=(r-1)(c-1)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Expected frequencies are 17.5, 27.5, 15 in each row; $\\nu=(2-1)(3-1)=2$.",
                working:
                  "\\chi^2=\\frac{6.25}{17.5}\\cdot2+\\frac{6.25}{27.5}\\cdot2+\\frac{25}{15}\\cdot2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=4.50",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The GDC gives the $p$-value for $\\chi^2=4.50$ with $\\nu=2$.",
                working: "p=0.1054\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State to 3 significant figures.",
                working: "p=0.105",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4.50 (b) 0.105",
            commonErrors: [
              "Using the wrong degrees of freedom ($\\nu=6$ cells instead of $(2-1)(3-1)=2$).",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A $\\chi^2$ test gives $p=0.18$ at the $5\\%$ significance level. Which conclusion is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Do not reject $H_0$: there is insufficient evidence of association",
              },
              {
                id: "b",
                text: "Accept $H_0$: the variables are proved independent",
              },
              { id: "c", text: "The test is invalid because $p>0.5$" },
              {
                id: "d",
                text: "Reject $H_0$: there is sufficient evidence of association",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decision rule",
                statement:
                  "Reject $H_0$ only when the $p$-value is less than the significance level; otherwise do not reject.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$p=0.18>0.05$, so there is insufficient evidence to reject $H_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Select the matching choice; 'do not reject' is not the same as 'accept'.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Saying 'accept $H_0$' or 'prove independence'; the test only shows insufficient evidence of association.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A contingency table has 3 rows and 2 columns. How many degrees of freedom does the $\\chi^2$ test for independence have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "6" },
              { id: "c", text: "2" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement: "$\\nu=(r-1)(c-1)$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $r=3$, $c=2$.",
                working: "(3-1)(2-1)=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 2",
            commonErrors: [
              "Using the number of cells (6) or $r+c-1$ instead of $(r-1)(c-1)$.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A factory trial compares two training methods. Of 50 workers trained by Method A, 40 pass a safety test; of 50 trained by Method B, 25 pass.\n\n| | Pass | Fail | Total |\n|---|---|---|---|\n| Method A | 40 | 10 | 50 |\n| Method B | 25 | 25 | 50 |\n| Total | 65 | 35 | 100 |\n\nA $\\chi^2$ test for independence is carried out at the $5\\%$ significance level. The $p$-value is approximately $0.0017$.\n\n**(a)** State the null and alternative hypotheses.\n\n**(b)** Write down the degrees of freedom.\n\n**(c)** Show that the expected frequency for Method A workers who pass is 32.5.\n\n**(d)** Find the $\\chi^2$ statistic, to 3 significant figures.\n\n**(e)** State the conclusion in context.",
          parts: [
            { label: "a", prompt: "State $H_0$ and $H_1$.", marks: 2 },
            { label: "b", prompt: "Degrees of freedom.", marks: 1 },
            {
              label: "c",
              prompt: "Show the expected frequency is 32.5.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Find $\\chi^2_{\\text{calc}}$ to 3 s.f.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "State the conclusion in context.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
              },
              {
                kind: "formula",
                name: "Test statistic",
                statement: "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$.",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ if $p<$ significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Null hypothesis: pass rate is independent of method.",
                working:
                  "H_0:\\ \\text{passing is independent of training method}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Alternative hypothesis: an association exists.",
                working:
                  "H_1:\\ \\text{passing is not independent of training method}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Two rows and two columns.",
                working: "\\nu=(2-1)(2-1)=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Method A total times Pass total over grand total.",
                working: "E=\\frac{50\\times65}{100}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate to give the stated answer (AG).",
                working: "E=32.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Sum $\\frac{(O-E)^2}{E}$ over all four cells (or use the GDC).",
                working:
                  "\\chi^2=\\frac{7.5^2}{32.5}+\\frac{7.5^2}{17.5}+\\frac{7.5^2}{32.5}+\\frac{7.5^2}{17.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=9.89",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Compare the $p$-value with 0.05.",
                working: "0.0017<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Reject $H_0$: there is sufficient evidence at the 5% level that the pass rate is associated with the training method; Method A has a higher pass rate.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0$ independent, $H_1$ not independent (b) 1 (c) 32.5 (d) 9.89 (e) reject $H_0$: pass rate depends on method",
            commonErrors: [
              "Writing hypotheses without reference to the variables.",
              "Claiming Method A 'causes' better results; the test shows association only.",
            ],
            examinerNote: "Accept $\\chi^2=9.89$ to 9.90 from GDC output.",
          },
        },
        {
          id: "aisl-u4-chi-independence-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A company records the preferred type of exercise of 60 people from each of two age groups.\n\n| | Running | Swimming | Cycling |\n|---|---|---|---|\n| Under 30 | 20 | 30 | 10 |\n| 30 and over | 15 | 25 | 20 |\n\nA $\\chi^2$ test for independence is carried out at the $5\\%$ significance level. The $p$-value is 0.105.\n\n**(a)** State the null and alternative hypotheses.\n\n**(b)** Write down the degrees of freedom.\n\n**(c)** Write down the expected frequency for 'Under 30' people who prefer running.\n\n**(d)** Find the $\\chi^2$ statistic, to 3 significant figures.\n\n**(e)** State the conclusion in context, giving a reason.",
          parts: [
            { label: "a", prompt: "State $H_0$ and $H_1$.", marks: 2 },
            { label: "b", prompt: "Degrees of freedom.", marks: 1 },
            {
              label: "c",
              prompt: "Expected frequency for Under 30 running.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Find $\\chi^2_{\\text{calc}}$ to 3 s.f.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Conclusion in context with reason.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ if $p<$ significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Null hypothesis: exercise preference is independent of age group.",
                working:
                  "H_0:\\ \\text{exercise preference is independent of age group}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Alternative hypothesis: an association exists.",
                working:
                  "H_1:\\ \\text{exercise preference is not independent of age group}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Two rows and three columns.",
                working: "\\nu=(2-1)(3-1)=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Under 30 total is 60, Running total is 35, grand total 120.",
                working: "E=\\frac{60\\times35}{120}=17.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Sum $\\frac{(O-E)^2}{E}$ over all six cells (or use the GDC).",
                working: "\\chi^2=\\sum\\frac{(O-E)^2}{E}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=4.50",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Compare $p=0.105$ with 0.05.",
                working: "0.105>0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Do not reject $H_0$: there is insufficient evidence at the 5% level that exercise preference is associated with age group.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0$ independent, $H_1$ not independent (b) 2 (c) 17.5 (d) 4.50 (e) do not reject $H_0$: insufficient evidence of association",
            commonErrors: [
              "Rejecting $H_0$ because the observed table 'looks' different.",
              "Saying the variables are 'proved independent'.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The $p$-value in a hypothesis test is best described as:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The probability, assuming $H_0$ is true, of obtaining a result at least as extreme as the one observed",
              },
              { id: "b", text: "The probability that $H_0$ is true" },
              {
                id: "c",
                text: "The probability that the alternative hypothesis is correct",
              },
              { id: "d", text: "The size of the sample" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "$p$-value",
                statement:
                  "The probability, assuming $H_0$ is true, of a result at least as extreme as observed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The $p$-value measures how surprising the observed result would be if $H_0$ were true.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Interpreting the $p$-value as the probability that $H_0$ is true.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In the exercise-preference table (60 people in each age group; totals 35 Running, 55 Swimming, 30 Cycling; grand total 120), find the expected frequency for '30 and over' people who prefer cycling.",
          response: {
            type: "numeric",
            parts: [{ label: "Expected frequency", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E=\\frac{\\text{row total}\\times\\text{column total}}{\\text{grand total}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the '30 and over' total (60) by the Cycling total (30) and divide by 120.",
                working: "E=\\frac{60\\times30}{120}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
            commonErrors: [
              "Using the observed value 20 instead of computing the expected frequency.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A $\\chi^2$ test shows a significant association between drinking coffee and heart disease. What is the most appropriate interpretation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Heart disease prevents people from drinking coffee",
              },
              {
                id: "b",
                text: "There is an association between the variables, but the test does not establish causation",
              },
              { id: "c", text: "Drinking coffee causes heart disease" },
              { id: "d", text: "The variables are independent" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Association vs causation",
                statement:
                  "A chi-squared test detects association between categorical variables; it cannot prove causation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rejecting $H_0$ shows the variables are associated, but association does not imply one causes the other.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Concluding causation from a significant chi-squared result.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows observed counts for a $2\\times2$ contingency table. Find the expected frequency for the 'Drink coffee / Heart disease' cell.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Observed counts",
                columns: ["", "Heart disease", "No disease", "Total"],
                rows: [
                  ["Drink coffee", "$25$", "$115$", "$140$"],
                  ["Do not drink", "$15$", "$45$", "$60$"],
                  ["Total", "$40$", "$160$", "$200$"],
                ],
              },
            ],
            caption:
              "$E = \\frac{\\text{row total} \\times \\text{column total}}{\\text{grand total}}$",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Expected frequency", answer: 28 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement:
                  "$E = \\frac{\\text{row total} \\times \\text{column total}}{\\text{grand total}}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify the relevant totals.",
                working: "140 \\times 40 \\div 200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E = \\frac{5600}{200} = 28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "$E = 28$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E = 28$",
            commonErrors: [
              "Using the observed count $25$ instead of the expected formula.",
              "Multiplying row and column totals without dividing by the grand total.",
            ],
          },
        },
        {
          id: "aisl-u4-chi-independence-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A chi-squared test gives $p = 0.032$ and the significance level is $5\\%$. Which conclusion is correct?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Test summary",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$p$-value", "$0.032$"],
                  ["Significance level", "$0.05$"],
                ],
              },
            ],
            caption: "Compare the $p$-value with the significance level.",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reject $H_0$ — there is sufficient evidence of association",
              },
              {
                id: "b",
                text: "Do not reject $H_0$ — insufficient evidence of association",
              },
              { id: "c", text: "$H_0$ is proved true" },
              { id: "d", text: "The variables are independent" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ when $p <$ significance level.",
              },
            ],
            steps: [
              {
                reasoning: "$0.032 < 0.05$, so reject $H_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the conclusion in context — evidence of association, not proof of independence or causation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Reject $H_0$",
            commonErrors: [
              "Rejecting when $p > \\alpha$, or claiming $H_0$ is 'proved'.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u4-goodness-t-test",
      title: "Goodness of fit and the t-test",
      skill:
        "Carry out a $\\chi^2$ goodness-of-fit test and a two-sample pooled t-test using a GDC and interpret the results.",
      lesson: {
        sections: [
          {
            heading: "Goodness of fit",
            body: "A goodness-of-fit test checks whether observed counts match a stated distribution. $H_0$: the data fit the distribution; $H_1$: they do not. Compute expected counts from the model, then $\\chi^2_{\\text{calc}}=\\sum\\dfrac{(O-E)^2}{E}$ with $\\nu=$ (number of categories) $-1$ when no parameters are estimated. All expected counts should be at least 5. A large $\\chi^2$ and small $p$ give evidence of a poor fit.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Observed vs expected for a fair die (60 rolls)",
                  columns: [
                    "Face",
                    "Observed $O$",
                    "Expected $E$",
                    "$\\frac{(O-E)^2}{E}$",
                  ],
                  rows: [
                    ["1", "$12$", "$10$", "$0.4$"],
                    ["2", "$9$", "$10$", "$0.1$"],
                    ["3", "$11$", "$10$", "$0.1$"],
                    ["4", "$8$", "$10$", "$0.4$"],
                    ["5", "$10$", "$10$", "$0.0$"],
                    ["6", "$10$", "$10$", "$0.0$"],
                    ["Total", "$60$", "$60$", "$\\chi^2 = 1.0$"],
                  ],
                },
              ],
              caption:
                "Each category contributes $\\frac{(O-E)^2}{E}$ to the statistic.",
            },
          },
          {
            heading: "The two-sample t-test",
            body: "To test whether two population means differ, use the pooled two-sample $t$-test, assuming both populations are approximately normal with equal variances. $H_0$: $\\mu_1=\\mu_2$. The GDC returns $t$, the $p$-value and $\\nu=n_1+n_2-2$. For a two-tailed test compare the (two-tailed) $p$-value with the significance level; for a one-tailed test use the one-tailed value. Always conclude in context, and state the assumptions made.",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                {
                  title: "$H_0: \\mu_1=\\mu_2$",
                  detail: "State hypotheses",
                  icon: "book-open",
                },
                {
                  title: "Enter data",
                  detail: "Two samples into GDC",
                  icon: "database",
                },
                {
                  title: "Read output",
                  detail: "$t$, $p$, $\\nu$",
                  icon: "calculator",
                },
                {
                  title: "Conclude",
                  detail: "Compare $p$ with $\\alpha$",
                  icon: "check-circle",
                },
              ],
              caption: "Workflow for the pooled two-sample $t$-test.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Goodness of fit",
            statement:
              "$\\chi^2_{\\text{calc}}=\\sum\\dfrac{(O-E)^2}{E},\\quad \\nu=k-1$",
          },
          {
            name: "Pooled t-test degrees of freedom",
            statement: "$\\nu=n_1+n_2-2$",
          },
        ],
        workedExample: {
          problem:
            "A die is rolled 60 times and gives a goodness-of-fit statistic $\\chi^2=4.2$ with $\\nu=5$, $p=0.521$. Is there evidence the die is biased at the $5\\%$ level?",
          solution:
            "$p=0.521>0.05$, so do not reject $H_0$. There is insufficient evidence that the die is biased.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Goodness-of-fit output",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$\\chi^2_{\\text{calc}}$", "$4.2$"],
                  ["Degrees of freedom $\\nu$", "$5$"],
                  ["$p$-value", "$0.521$"],
                  ["Significance level", "$0.05$"],
                  ["Decision", "$p > 0.05$ — do not reject $H_0$"],
                ],
              },
            ],
            caption:
              "A large $p$-value means the data are consistent with the model.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-goodness-t-test-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A $\\chi^2$ goodness-of-fit test is used to test whether a spinner with 5 equal sectors is fair. State the number of degrees of freedom.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "4" },
              { id: "c", text: "3" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement:
                  "$\\nu=k-1$ for $k$ categories when no parameters are estimated.",
              },
            ],
            steps: [
              {
                reasoning: "Five categories gives $5-1=4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 4",
            commonErrors: ["Using the number of categories, 5."],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A four-sided spinner is spun 100 times. The observed frequencies are 18, 31, 27 and 24. A goodness-of-fit test is carried out for $H_0$: the spinner is fair.\n\nFind (a) the expected frequency for each outcome, and (b) the $\\chi^2$ statistic.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Expected frequency", answer: 25 },
              {
                label: "(b) $\\chi^2_{\\text{calc}}$",
                answer: 3.6,
                tolerance: 0.005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness of fit",
                statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "A fair spinner gives equal probability for each outcome.",
                working: "E=\\frac{100}{4}=25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the formula to the four categories.",
                working: "\\frac{(-7)^2+6^2+2^2+(-1)^2}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{90}{25}=3.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 25 (b) 3.6",
            commonErrors: [
              "Using the observed frequencies in the denominator.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A geneticist crosses plants and expects the offspring to appear in the ratio $9:3:3:1$ for four types. Of 160 plants, the observed counts are 82, 36, 31 and 11.\n\nUse a $\\chi^2$ goodness-of-fit test at the $5\\%$ level. Find (a) the $\\chi^2$ statistic and (b) the $p$-value, each to 3 significant figures, and state the conclusion.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\chi^2_{\\text{calc}}$",
                answer: 2.04,
                tolerance: 0.005,
              },
              { label: "(b) $p$-value", answer: 0.563, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness of fit",
                statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$ with $\\nu=k-1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expected counts are $\\frac{9}{16},\\frac3{16},\\frac3{16},\\frac1{16}$ of 160.",
                working: "E=90,\\ 30,\\ 30,\\ 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the statistic.",
                working:
                  "\\chi^2=\\frac{64}{90}+\\frac{36}{30}+\\frac{1}{30}+\\frac{1}{10}=2.04",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "GDC gives the p-value for $\\nu=3$.",
                working: "p=0.563",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Since $0.563>0.05$, do not reject $H_0$: there is insufficient evidence that the data do not fit the 9:3:3:1 ratio.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 2.04 (b) 0.563; do not reject $H_0$",
            commonErrors: [
              "Using equal expected frequencies of 40.",
              "Concluding that the ratio is 'proved' correct.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A consumer group compares the battery life (minutes) of two phone brands. Eight phones of each brand are tested.\n\nBrand X: 245, 252, 238, 241, 249, 236, 244, 247\n\nBrand Y: 261, 255, 268, 259, 250, 264, 257, 262\n\nThe group assumes that both samples come from normal populations with equal variances, and tests at the $5\\%$ level whether the mean battery lives are different.",
          parts: [
            {
              label: "a",
              prompt: "State the null and alternative hypotheses.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the sample means for the two brands.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write down the number of degrees of freedom.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Use your GDC to perform a pooled two-sample $t$-test and find the test statistic for X minus Y, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "The (two-tailed) $p$-value is $6.32\\times10^{-5}$. State the conclusion in context.",
              marks: 2,
            },
            {
              label: "f",
              prompt:
                "Explain why the pooled test requires the assumption of equal variances, and comment on whether it is reasonable here.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(b) Mean of X", answer: 244 },
              { label: "(b) Mean of Y", answer: 259.5 },
              { label: "(c) Degrees of freedom", answer: 14 },
              { label: "(d) $t$ (X minus Y)", answer: -5.62, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pooled t-test",
                statement:
                  "Assumes independent samples from normal populations with equal variances; $\\nu=n_1+n_2-2$.",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement:
                  "Reject $H_0$ if the $p$-value is less than the significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Null: equal means.",
                working: "H_0:\\ \\mu_X=\\mu_Y",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "Two-tailed alternative, since the question asks whether they are different.",
                working: "H_1:\\ \\mu_X\\ne\\mu_Y",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Add the eight values of X (sum 1952) and divide by 8.",
                working: "\\bar x=244",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Add the eight values of Y (sum 2076) and divide by 8.",
                working: "\\bar y=259.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Two samples of size 8.",
                working: "\\nu=8+8-2=14",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Enter the lists into the GDC two-sample t-test with pooled variance (sample standard deviations 5.45 and 5.58, pooled 5.52).",
                working: "t=\\frac{244-259.5}{5.516\\sqrt{\\frac18+\\frac18}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "t=-5.62",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "$p=6.32\\times10^{-5}<0.05$, so reject $H_0$.",
                working: "6.32\\times10^{-5}<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "There is sufficient evidence at the 5% level that the mean battery lives differ; Brand Y lasts longer on average.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "f",
                reasoning:
                  "The pooled estimate combines the two sample variances into one common value, which is only valid if the population variances are equal; the sample standard deviations (5.45 and 5.58) are very similar, so the assumption is reasonable.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0:\\mu_X=\\mu_Y$, $H_1:\\mu_X\\ne\\mu_Y$ (b) 244 and 259.5 (c) 14 (d) $-5.62$ (e) reject $H_0$: the mean battery lives differ (f) similar spreads make equal variances reasonable",
            commonErrors: [
              "Using a one-tailed p-value when the alternative is two-tailed.",
              "Using $n_1+n_2$ rather than $n_1+n_2-2$ degrees of freedom.",
            ],
            examinerNote:
              "Accept $t=5.62$ if the lists are entered the other way round (FT).",
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $\\chi^2$ goodness-of-fit test checks whether observed counts match a stated distribution (for example, a fair die). Which statement is the null hypothesis $H_0$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "All categories have equal observed frequencies",
              },
              { id: "b", text: "The data do not fit the stated distribution" },
              { id: "c", text: "The sample size is too small" },
              { id: "d", text: "The data fit the stated distribution" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Goodness-of-fit hypotheses",
                statement:
                  "$H_0$: the data follow the stated distribution; $H_1$: they do not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The null hypothesis in a goodness-of-fit test asserts that the observed counts are consistent with the model.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: ["Reversing $H_0$ and $H_1$."],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A goodness-of-fit test is carried out on data with 6 categories, with no parameters estimated. How many degrees of freedom does the test have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "5" },
              { id: "c", text: "7" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement:
                  "$\\nu=k-1$ for $k$ categories when no parameters are estimated.",
              },
            ],
            steps: [
              {
                reasoning: "Six categories gives $6-1=5$ degrees of freedom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 5",
            commonErrors: [
              "Using the number of categories (6) instead of $k-1$.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A pooled two-sample $t$-test comparing two means assumes which of the following?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both samples have exactly the same size" },
              { id: "b", text: "The population means are equal" },
              { id: "c", text: "The data are categorical" },
              {
                id: "d",
                text: "Both populations are approximately normal with equal variances",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pooled t-test assumptions",
                statement:
                  "Independent samples from approximately normal populations with equal variances.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pooled t-test combines the two sample variances into one estimate, which requires the population variances to be equal; normality is also assumed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Confusing the assumption of equal variances with the hypothesis $\\mu_1=\\mu_2$ being true.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A four-sided spinner is spun 200 times. The observed frequencies are 60, 40, 55 and 45. A goodness-of-fit test for $H_0$: the spinner is fair is carried out. Find the $\\chi^2$ statistic.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\chi^2_{\\text{calc}}$",
                answer: 5,
                tolerance: 0.005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness of fit",
                statement: "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A fair spinner gives equal probability, so each expected frequency is $\\frac{200}{4}$.",
                working: "E=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum the squared deviations divided by 50.",
                working: "\\frac{10^2+(-10)^2+5^2+(-5)^2}{50}=\\frac{250}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=5.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2_{\\text{calc}}=5.0$",
            commonErrors: ["Using the observed frequencies as denominators."],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A fair die is rolled 120 times. The observed frequencies for faces 1 to 6 are 18, 22, 25, 19, 21, 15.\n\nA goodness-of-fit test for $H_0$: the die is fair is carried out. Find (a) the $\\chi^2$ statistic, to 3 significant figures, and (b) the $p$-value, to 3 significant figures.",
          parts: [
            {
              label: "a",
              prompt: "$\\chi^2_{\\text{calc}}$ to 3 s.f.",
              marks: 2,
            },
            { label: "b", prompt: "$p$-value to 3 s.f.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\chi^2_{\\text{calc}}$",
                answer: 3,
                tolerance: 0.005,
              },
              { label: "(b) $p$-value", answer: 0.699, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness of fit",
                statement:
                  "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$ with $\\nu=k-1$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Each face has expected frequency $\\frac{120}{6}=20$; squared deviations are 4, 4, 25, 1, 1, 25.",
                working: "\\chi^2=\\frac{4+4+25+1+1+25}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=3.00",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The GDC gives the $p$-value for $\\chi^2=3.00$ with $\\nu=5$.",
                working: "p=0.6993\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State to 3 significant figures.",
                working: "p=0.699",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3.00 (b) 0.699",
            commonErrors: [
              "Using $\\nu=6$ instead of $\\nu=5$ when finding the $p$-value.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Eight phones of each of two brands are tested for battery life (minutes).\n\nBrand P: 100, 102, 98, 101, 99, 100\n\nBrand Q: 105, 107, 103, 106, 104, 105\n\nFind (a) the mean battery life for each brand, and (b) the degrees of freedom for a pooled two-sample $t$-test.",
          parts: [
            { label: "a", prompt: "Mean of P", marks: 1 },
            { label: "b", prompt: "Mean of Q", marks: 1 },
            { label: "c", prompt: "Degrees of freedom", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mean of P", answer: 100 },
              { label: "(b) Mean of Q", answer: 105 },
              { label: "(c) Degrees of freedom", answer: 10 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sample mean",
                statement: "$\\bar x=\\frac{\\sum x}{n}$.",
              },
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement: "$\\nu=n_1+n_2-2$ for a pooled two-sample $t$-test.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sum the six P values (600) and divide by 6.",
                working: "\\bar x_P=100",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sum the six Q values (630) and divide by 6.",
                working: "\\bar x_Q=105",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Two samples of size 6.",
                working: "\\nu=6+6-2=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 100 and 105 (b) 10",
            commonErrors: [
              "Using $n_1+n_2=12$ degrees of freedom instead of $n_1+n_2-2$.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "For the battery-life data of Brand P (100, 102, 98, 101, 99, 100) and Brand Q (105, 107, 103, 106, 104, 105), a pooled two-sample $t$-test is carried out for $H_0:\\mu_P=\\mu_Q$. Each sample has standard deviation $s=\\sqrt{2}\\approx1.41$. Find the test statistic for P minus Q.",
          response: {
            type: "numeric",
            parts: [
              { label: "$t$ (P minus Q)", answer: -6.12, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pooled t statistic",
                statement:
                  "$t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}$ with pooled $s_p$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both samples have variance 2, so the pooled variance is also 2 and $s_p=\\sqrt{2}$.",
                working: "s_p^2=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The standard error is $\\sqrt{2}\\sqrt{\\frac16+\\frac16}=\\sqrt{2}\\sqrt{\\frac13}=0.8165$.",
                working: "s_p\\sqrt{\\frac13}=0.8165",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the means 100 and 105.",
                working: "t=\\frac{100-105}{0.8165}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "t=-6.12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=-6.12$",
            commonErrors: [
              "Using $\\frac{1}{n_1}+\\frac{1}{n_2}$ incorrectly or forgetting the square root in the denominator.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A researcher tests whether Brand Q has a LONGER mean battery life than Brand P, using a one-tailed $t$-test at the $5\\%$ level. Which $p$-value should be compared with 0.05?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The one-tailed $p$-value in the stated direction",
              },
              { id: "b", text: "Half of the critical value" },
              { id: "c", text: "The two-tailed $p$-value" },
              {
                id: "d",
                text: "The $p$-value divided by the degrees of freedom",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "One-tailed tests",
                statement:
                  "A one-tailed alternative requires the one-tailed $p$-value in the stated direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Because $H_1$ specifies a direction ('longer'), the one-tailed $p$-value must be used.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Using the two-tailed $p$-value for a one-tailed test, which is conservative.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $\\chi^2$ goodness-of-fit test gives $p=0.62$ at the $5\\%$ level. Which conclusion is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reject $H_0$: the data do not fit the distribution",
              },
              {
                id: "b",
                text: "Accept $H_0$: the distribution is proved correct",
              },
              {
                id: "c",
                text: "Do not reject $H_0$: there is insufficient evidence that the data do not fit the distribution",
              },
              { id: "d", text: "The test cannot be performed because $p>0.5$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ only when $p<$ significance level.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$p=0.62>0.05$, so there is insufficient evidence to reject $H_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Select the matching choice; 'do not reject' is not 'accept'.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Concluding the model is 'proved' correct; the test only fails to find evidence against it.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A fair die is rolled 120 times, giving observed frequencies 18, 22, 25, 19, 21, 15 for faces 1 to 6. A goodness-of-fit test for $H_0$: the die is fair is carried out at the $5\\%$ level. The $p$-value is approximately 0.699.\n\n**(a)** State the null and alternative hypotheses.\n\n**(b)** Write down the expected frequency for each face.\n\n**(c)** Write down the degrees of freedom.\n\n**(d)** Find the $\\chi^2$ statistic, to 3 significant figures.\n\n**(e)** State the conclusion in context.",
          parts: [
            { label: "a", prompt: "State $H_0$ and $H_1$.", marks: 2 },
            {
              label: "b",
              prompt: "Expected frequency for each face.",
              marks: 1,
            },
            { label: "c", prompt: "Degrees of freedom.", marks: 1 },
            {
              label: "d",
              prompt: "Find $\\chi^2_{\\text{calc}}$ to 3 s.f.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "State the conclusion in context.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness of fit",
                statement:
                  "$\\chi^2_{\\text{calc}}=\\sum\\frac{(O-E)^2}{E}$ with $\\nu=k-1$.",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement: "Reject $H_0$ if $p<$ significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Null hypothesis: the die is fair (faces equally likely).",
                working: "H_0:\\ \\text{the die is fair}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Alternative hypothesis: the die is not fair.",
                working: "H_1:\\ \\text{the die is not fair}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Equal probability for each face.",
                working: "E=\\frac{120}{6}=20",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Six categories.",
                working: "\\nu=6-1=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Sum $\\frac{(O-E)^2}{E}$ over the six faces (or use the GDC).",
                working: "\\chi^2=\\frac{60}{20}=3.00",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\chi^2_{\\text{calc}}=3.00",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Compare the $p$-value with 0.05.",
                working: "0.699>0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Do not reject $H_0$: there is insufficient evidence at the 5% level that the die is biased.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0$ fair, $H_1$ not fair (b) 20 (c) 5 (d) 3.00 (e) do not reject $H_0$: insufficient evidence the die is biased",
            commonErrors: [
              "Using $\\nu=6$ instead of $\\nu=5$.",
              "Rejecting $H_0$ because $\\chi^2$ is not zero; the decision depends on the $p$-value.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A consumer group compares the battery life (minutes) of two phone brands. Six phones of each brand are tested.\n\nBrand P: 100, 102, 98, 101, 99, 100\n\nBrand Q: 105, 107, 103, 106, 104, 105\n\nThe group assumes both samples come from normal populations with equal variances and tests at the $5\\%$ level whether the mean battery lives differ. Each sample has standard deviation $s\\approx1.41$, and the (two-tailed) $p$-value is approximately $0.00013$.\n\n**(a)** State the null and alternative hypotheses.\n\n**(b)** Find the sample means for the two brands.\n\n**(c)** Write down the degrees of freedom.\n\n**(d)** Find the test statistic for P minus Q.\n\n**(e)** State the conclusion in context.\n\n**(f)** Comment on whether the assumption of equal variances is reasonable.",
          parts: [
            { label: "a", prompt: "State $H_0$ and $H_1$.", marks: 2 },
            { label: "b", prompt: "Sample means of P and Q.", marks: 2 },
            { label: "c", prompt: "Degrees of freedom.", marks: 1 },
            { label: "d", prompt: "Test statistic for P minus Q.", marks: 2 },
            { label: "e", prompt: "Conclusion in context.", marks: 2 },
            {
              label: "f",
              prompt: "Comment on the equal-variance assumption.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pooled t-test",
                statement:
                  "Assumes independent samples from normal populations with equal variances; $\\nu=n_1+n_2-2$.",
              },
              {
                kind: "principle",
                name: "Decision rule",
                statement:
                  "Reject $H_0$ if the $p$-value is less than the significance level.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Null hypothesis: equal means.",
                working: "H_0:\\ \\mu_P=\\mu_Q",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "Two-tailed alternative, since the question asks whether they differ.",
                working: "H_1:\\ \\mu_P\\ne\\mu_Q",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Sum the six P values (600) and divide by 6.",
                working: "\\bar x_P=100",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sum the six Q values (630) and divide by 6.",
                working: "\\bar x_Q=105",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Two samples of size 6.",
                working: "\\nu=6+6-2=10",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The pooled standard deviation is $\\sqrt{2}\\approx1.41$ and the standard error is $1.41\\sqrt{\\frac16+\\frac16}=0.8165$.",
                working: "t=\\frac{100-105}{0.8165}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "t=-6.12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "$p=0.00013<0.05$, so reject $H_0$.",
                working: "0.00013<0.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "There is sufficient evidence at the 5% level that the mean battery lives differ; Brand Q lasts longer on average.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "f",
                reasoning:
                  "The pooled estimate combines both sample variances into one common value, valid only if population variances are equal; both samples have $s\\approx1.41$, so the assumption is reasonable here.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $H_0:\\mu_P=\\mu_Q$, $H_1:\\mu_P\\ne\\mu_Q$ (b) 100 and 105 (c) 10 (d) $-6.12$ (e) reject $H_0$: mean battery lives differ (f) similar spreads make equal variances reasonable",
            commonErrors: [
              "Using a one-tailed $p$-value when the alternative is two-tailed.",
              "Not stating the conclusion in context.",
            ],
            examinerNote:
              "Accept $t=6.12$ if the lists are entered the other way round (FT).",
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A goodness-of-fit test is used to check whether the outcomes of a rolled die match a fair die. What does the test assess?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Whether the die has equal mass on all faces" },
              { id: "b", text: "Whether the sample size is large enough" },
              {
                id: "c",
                text: "Whether the die lands on 6 more often than any other face",
              },
              {
                id: "d",
                text: "Whether the observed frequencies are consistent with the expected (fair) distribution",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Goodness of fit",
                statement:
                  "Compares observed counts with the counts expected under a stated model.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The test compares observed frequencies against the expected frequencies predicted by the model (a fair die).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Thinking the test identifies which face is biased; it only tests the overall fit.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Why does the pooled two-sample $t$-test require the assumption that the two population variances are equal?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because the test statistic is always positive",
              },
              {
                id: "b",
                text: "Because it uses only one combined estimate of variance for both samples",
              },
              { id: "c", text: "Because the means must be equal" },
              {
                id: "d",
                text: "Because it only works for two-sided alternatives",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pooled variance",
                statement:
                  "Pooling combines the sample variances into a single estimate, which is only valid if the population variances are equal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pooled test averages the two variances into one common estimate; this is unjustified if the true variances differ.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Confusing equal variances with equal means."],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A coin is tossed 80 times and lands heads 52 times. The table shows the observed and expected counts. Find $\\chi^2_{\\text{calc}}$ for this goodness-of-fit test.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Heads vs tails",
                columns: [
                  "Outcome",
                  "Observed $O$",
                  "Expected $E$",
                  "$\\frac{(O-E)^2}{E}$",
                ],
                rows: [
                  ["Heads", "$52$", "$40$", "?"],
                  ["Tails", "$28$", "$40$", "?"],
                ],
              },
            ],
            caption: "Sum the two contributions.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\chi^2_{\\text{calc}}$", answer: 7.2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Goodness-of-fit statistic",
                statement:
                  "$\\chi^2_{\\text{calc}} = \\sum \\frac{(O-E)^2}{E}$",
              },
            ],
            steps: [
              {
                reasoning: "Compute each contribution.",
                working:
                  "\\frac{(52-40)^2}{40} = \\frac{144}{40} = 3.6;\\ \\frac{(28-40)^2}{40} = 3.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the contributions.",
                working: "\\chi^2 = 3.6 + 3.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "$\\chi^2_{\\text{calc}} = 7.2$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2_{\\text{calc}} = 7.2$",
            commonErrors: [
              "Subtracting expected from observed without squaring.",
              "Dividing by the observed count instead of the expected count.",
            ],
          },
        },
        {
          id: "aisl-u4-goodness-t-test-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A pooled two-sample $t$-test comparing two teaching methods gives $t = 2.41$, $\\nu = 38$ and a two-tailed $p$-value of $0.021$. At the $5\\%$ significance level, what should the researcher conclude?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "t-test output",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$t$", "$2.41$"],
                  ["$\\nu$", "$38$"],
                  ["Two-tailed $p$-value", "$0.021$"],
                  ["Significance level", "$0.05$"],
                ],
              },
            ],
            caption: "Compare the two-tailed $p$-value with $0.05$.",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reject $H_0$ — sufficient evidence the means differ",
              },
              { id: "b", text: "Do not reject $H_0$ — insufficient evidence" },
              { id: "c", text: "The methods are proven equal" },
              { id: "d", text: "Use the one-tailed $p$-value instead" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "t-test decision",
                statement:
                  "Reject $H_0: \\mu_1 = \\mu_2$ when $p <$ significance level.",
              },
            ],
            steps: [
              {
                reasoning: "$0.021 < 0.05$, so reject $H_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude in context: sufficient evidence that the population means differ (not that one method is 'better' without direction).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Reject $H_0$",
            commonErrors: [
              "Using the one-tailed $p$-value for a two-tailed test.",
              "Claiming the test proves the means are equal when not rejected.",
            ],
          },
        },
      ],
    },
  ],
};
