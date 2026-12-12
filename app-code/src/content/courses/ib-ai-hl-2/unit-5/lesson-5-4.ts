import type { Lesson } from "../../../types.ts";

export const lesson54: Lesson = {
  id: "aihl-u5-lesson-5-4",
  code: "5-4",
  title: "Data Collection Design and Reliability",
  goal: "I CAN design valid data collection methods, categorise data appropriately for chi-squared tests, and evaluate reliability and validity of measurements.",
  standards: ["AHL 4.12"],
  vocabulary: [
    {
      term: "Primary data",
      definition:
        "Data collected first-hand for a specific investigation, e.g. via surveys, questionnaires or experiments.",
    },
    {
      term: "Secondary data",
      definition:
        "Data collected by someone else for another purpose, e.g. government statistics or published tables.",
    },
    {
      term: "Questionnaire design",
      definition:
        "Writing clear, unbiased questions with closed or open responses; avoiding leading questions and double-barrelled items.",
    },
    {
      term: "Chi-squared categorisation",
      definition:
        "Grouping continuous data into intervals for a $\\chi^2$ test; each expected frequency should be at least 5.",
    },
    {
      term: "Degrees of freedom",
      definition:
        "For a $\\chi^2$ goodness-of-fit test, $\\nu = k - 1 - p$ where $k$ is the number of categories and $p$ the number of parameters estimated from the data.",
    },
    {
      term: "Reliability",
      definition:
        "Consistency of a measurement or test — the same result is obtained on repetition (test-retest, inter-rater).",
    },
    {
      term: "Validity",
      definition:
        "Whether a test or measurement actually measures what it claims to measure (face, content, criterion validity).",
    },
  ],
  concepts: [
    {
      id: "aihl-u5-data-design",
      title: "Designing valid data collection",
      skill:
        "Choose appropriate data sources and sampling methods, design unbiased questionnaires, and categorise data correctly for chi-squared tests including degrees of freedom.",
      lesson: {
        sections: [
          {
            heading: "Choosing the data source",
            body: "Decide between primary data (surveys, questionnaires, experiments — tailored to your question but costly) and secondary data (existing datasets — fast but may not fit your variables). Then select variables carefully: too many variables obscure the analysis; choose the ones directly relevant to the hypothesis.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Primary vs secondary data",
                  columns: ["Aspect", "Primary data", "Secondary data"],
                  rows: [
                    ["Source", "Collected first-hand", "Already exists"],
                    ["Cost", "High", "Low"],
                    [
                      "Fit to question",
                      "Tailored to your variables",
                      "May not match",
                    ],
                    ["Examples", "Survey, experiment", "Government dataset"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Questionnaire design",
            body: "Good questions are short, unambiguous and neutral. Closed questions give analysable data; open questions give richer but harder-to-quantify answers. Avoid leading questions ('Don't you agree that...'), double-barrelled questions ('Are you fit and healthy?'), and unnecessary personal questions that reduce response rates.",
          },
          {
            heading: "Categorising for chi-squared tests",
            body: "For a goodness-of-fit test, continuous data must be grouped into categories (e.g. height intervals). Rules: choose boundaries that are meaningful, keep expected frequencies $\\ge5$ (merge adjacent categories if needed), and count the degrees of freedom as $\\nu=k-1-p$ where $p$ is the number of parameters estimated from the data — e.g. estimating the mean and standard deviation from the sample costs 2 degrees of freedom.",
          },
        ],
        keyFormulas: [
          {
            name: "Chi-squared statistic",
            statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$",
          },
          { name: "Degrees of freedom (GoF)", statement: "$\\nu=k-1-p$" },
          { name: "Expected frequency", statement: "$E_i=n\\times p_i$" },
        ],
        workedExample: {
          problem:
            "A company tests whether its four product colours are equally popular. In a sample of 200 customers, counts are 35, 60, 55, 50. Calculate $\\chi^2$ and the degrees of freedom.",
          solution:
            "Under equal popularity $E=50$ each. $\\chi^2=\\frac{(35-50)^2}{50}+\\frac{(60-50)^2}{50}+\\frac{(55-50)^2}{50}+\\frac{(50-50)^2}{50}=\\frac{225+100+25+0}{50}=7$. No parameters estimated, so $\\nu=4-1=3$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Observed and expected frequencies",
                columns: ["Colour", "Observed $O$", "Expected $E$"],
                rows: [
                  ["Red", "$35$", "$50$"],
                  ["Blue", "$60$", "$50$"],
                  ["Green", "$55$", "$50$"],
                  ["Yellow", "$50$", "$50$"],
                ],
              },
            ],
            caption:
              "The contributions $\\frac{(O-E)^2}{E}$ sum to $\\chi^2=7$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u5-dc-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Data collected first-hand for a specific investigation is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Primary data" },
              { id: "b", text: "Secondary data" },
              { id: "c", text: "Raw data" },
              { id: "d", text: "Categorical data" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Primary data",
                statement:
                  "Collected first-hand for the investigation at hand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First-hand collection for a specific purpose = primary data.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Primary data",
            commonErrors: [
              "Confusing 'raw' with 'primary' — raw data is unprocessed, not necessarily first-hand.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A goodness-of-fit test has 6 categories and no parameters are estimated from the data. How many degrees of freedom are there?",
          response: {
            type: "numeric",
            parts: [{ label: "Degrees of freedom", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom",
                statement: "$\\nu=k-1-p$ with $k=6$, $p=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $\\nu=k-1-p$.",
                working: "\\nu=6-1-0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\nu=5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\nu=5$",
            commonErrors: [
              "Using $k$ instead of $k-1$ — the total count constraint removes one degree of freedom.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A researcher wants to test whether heights of adults follow a normal distribution using a chi-squared goodness-of-fit test. The mean and standard deviation are estimated from the same sample. There are 5 height categories.",
          parts: [
            {
              label: "a",
              prompt: "Explain why the categories may need to be merged.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the degrees of freedom for the test.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chi-squared assumptions",
                statement:
                  "Expected frequencies should be at least 5; parameters estimated from data reduce degrees of freedom.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tail categories often have small expected counts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Merging adjacent categories raises expected frequencies above 5.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "$p=2$ parameters (mean and standard deviation) estimated from the data.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Apply $\\nu=k-1-p=5-1-2$.",
                working: "\\nu=5-1-2",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "$\\nu=2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Expected frequencies must be $\\ge5$, so merge small categories. (b) $\\nu=2$.",
            commonErrors: [
              "Using $\\nu=k-1=4$ and forgetting the 2 estimated parameters.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A school wants to investigate whether students prefer online or in-person tuition.",
          parts: [
            {
              label: "a",
              prompt:
                "Design two closed questionnaire questions suitable for collecting the data, explaining why each is unbiased.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Identify one potential source of bias in the survey and explain how to reduce it.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State one advantage and one disadvantage of using secondary data instead.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Survey design",
                statement:
                  "Closed, neutral questions give analysable, unbiased responses.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Q1: 'Which mode do you currently use for tuition: online, in-person, or both?' — closed and neutral.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Q2: 'How satisfied are you with your current mode? (1–5 scale)' — quantified, no leading language.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both avoid leading wording and offer all response options.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Questions are short and unambiguous.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Bias source: sampling only students who attend tuition, or asking only online users.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Reduce by random sampling across the whole student population.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Advantage: cheap and fast; disadvantage: may not match the exact variables needed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both points stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Two neutral closed questions. (b) Sampling bias → random sample. (c) Cheap/fast vs mismatched variables.",
            commonErrors: [
              "Writing open-ended questions that cannot be quantified.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Data that were collected by someone else for a different purpose are called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Raw data" },
              { id: "b", text: "Simulated data" },
              { id: "c", text: "Primary data" },
              { id: "d", text: "Secondary data" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Secondary data",
                statement:
                  "Data collected by someone else for another purpose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Not collected first-hand for this investigation means secondary data.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Secondary data",
            commonErrors: [
              "Confusing 'raw' (unprocessed) with 'secondary' (not first-hand).",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a leading question?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "How often do you wear the uniform?" },
              {
                id: "b",
                text: "Rate your satisfaction with the uniform from 1 to 5.",
              },
              { id: "c", text: "Do you support the new uniform policy?" },
              {
                id: "d",
                text: "Don't you agree that the new uniform policy is beneficial?",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Leading question",
                statement:
                  "A question worded to push the respondent towards a particular answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Option (b) uses 'Don't you agree', which pressures the respondent to say yes.",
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
              "Thinking any yes/no question is leading — it must be biased in wording.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A goodness-of-fit test has 8 categories and 1 parameter is estimated from the data. How many degrees of freedom are there?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$5$" },
              { id: "c", text: "$7$" },
              { id: "d", text: "$8$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom (GoF)",
                statement:
                  "$\\nu=k-1-p$ with $k=8$ categories and $p=1$ estimated parameter.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $\\nu=k-1-p=8-1-1$.",
                working: "\\nu=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\nu=6$",
            commonErrors: [
              "Using $\\nu=k-1=7$ and forgetting the estimated parameter.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In a chi-squared goodness-of-fit test with 3 equally likely categories and $n=60$ observations, the observed counts are 10, 20 and 30. Find the value of $\\chi^2$.",
          response: {
            type: "numeric",
            parts: [{ label: "$\\chi^2$", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chi-squared statistic",
                statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$.",
              },
              {
                kind: "formula",
                name: "Expected frequency",
                statement: "$E_i=n\\times p_i=20$ for each category.",
              },
            ],
            steps: [
              {
                reasoning: "Each expected frequency is $\\frac{60}{3}=20$.",
                working: "E=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the three terms.",
                working:
                  "\\frac{(10-20)^2}{20}+\\frac{(20-20)^2}{20}+\\frac{(30-20)^2}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "5+0+5=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2=10$",
            commonErrors: ["Using observed counts as denominators."],
          },
        },
        {
          id: "aihl-u5-dc-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A goodness-of-fit test uses $n=200$ observations with theoretical proportions 0.1, 0.2, 0.3 and 0.4 across four categories. The observed counts are 15, 45, 55 and 85.\n\nFind the value of $\\chi^2$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$\\chi^2$", answer: 2.6, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement: "$E_i=n\\times p_i$: 20, 40, 60, 80.",
              },
              {
                kind: "formula",
                name: "Chi-squared statistic",
                statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the expected frequencies.",
                working: "E=20,\\ 40,\\ 60,\\ 80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute each term $\\frac{(O-E)^2}{E}$.",
                working: "1.25,\\ 0.625,\\ 0.4167,\\ 0.3125",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the terms.",
                working: "1.25+0.625+0.4167+0.3125=2.604",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State to 3 s.f.",
                working: "2.60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2=2.60$",
            commonErrors: [
              "Using equal expected frequencies instead of the given proportions.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A researcher groups adult heights into 5 categories and estimates both the population mean and standard deviation from the same sample before carrying out a chi-squared goodness-of-fit test.",
          parts: [
            {
              label: "a",
              prompt: "Explain why some categories may have to be merged.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the degrees of freedom for the test.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain the effect of merging categories on the degrees of freedom and on the expected frequencies.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chi-squared assumptions",
                statement:
                  "Expected frequencies should be at least 5; parameters estimated from data reduce degrees of freedom.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Tail categories often have small expected counts below 5.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Merging adjacent categories raises the expected frequencies above 5.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Two parameters (mean and standard deviation) are estimated, so $p=2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Apply $\\nu=k-1-p$.",
                working: "\\nu=5-1-2=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Merging reduces $k$, so $\\nu$ decreases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Merging also increases the expected frequency in each remaining category.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Expected frequencies must be $\\ge5$, so merge small categories. (b) $\\nu=2$. (c) $\\nu$ decreases; expected frequencies increase.",
            commonErrors: [
              "Using $\\nu=k-1=4$ and forgetting the two estimated parameters.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A goodness-of-fit test has 6 categories and the sample mean and standard deviation are both estimated from the data. How many degrees of freedom are there?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom (GoF)",
                statement:
                  "$\\nu=k-1-p$ with $k=6$ and $p=2$ estimated parameters.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $\\nu=6-1-2$.",
                working: "\\nu=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\nu=3$",
            commonErrors: ["Counting only one estimated parameter."],
          },
        },
        {
          id: "aihl-u5-dc-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A goodness-of-fit test has 5 equally likely categories and $n=150$ observations. The observed counts are all equal. Find $\\chi^2$ and the degrees of freedom.",
          response: {
            type: "numeric",
            parts: [
              { label: "$\\chi^2$", answer: 0 },
              { label: "Degrees of freedom", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected frequency",
                statement: "$E=\\frac{150}{5}=30$ in each category.",
              },
              {
                kind: "formula",
                name: "Degrees of freedom (GoF)",
                statement: "$\\nu=k-1-p=5-1-0=4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each expected frequency is 30 and each observed count equals it, so every term is 0.",
                working: "\\chi^2=0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "No parameters are estimated, so $p=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $\\nu=k-1-p$.",
                working: "\\nu=5-1-0=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2=0$, $\\nu=4$",
            commonErrors: [
              "Thinking equal observed counts still give a non-zero $\\chi^2$.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an example of primary data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Another researcher's published dataset" },
              { id: "b", text: "Responses to a questionnaire you designed" },
              { id: "c", text: "Data printed in a textbook" },
              { id: "d", text: "Published census tables" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Primary data",
                statement:
                  "Collected first-hand for the specific investigation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only option (b) describes data collected first-hand for your own study.",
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
            commonErrors: ["Confusing 'raw' data with 'primary' data."],
          },
        },
        {
          id: "aihl-u5-dc-q14",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "A psychologist wants to use a chi-squared goodness-of-fit test to check whether scores on a new memory test follow a claimed theoretical distribution.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how the data should be collected, and state the null hypothesis.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain how the continuous scores should be categorised so that the chi-squared test is valid.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "If there are 7 categories and one parameter is estimated from the data, find the degrees of freedom.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Identify two potential sources of bias in the data collection and state how each could be reduced.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Data collection design",
                statement:
                  "Primary data should be collected with a clear, unbiased method and random sampling.",
              },
              {
                kind: "formula",
                name: "Degrees of freedom (GoF)",
                statement: "$\\nu=k-1-p$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Administer the test to a random sample of participants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "State $H_0$: scores follow the claimed distribution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State $H_1$: scores do not follow it.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Group the continuous scores into intervals with meaningful boundaries.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Ensure each expected frequency is at least 5 by merging adjacent categories if necessary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The categorisation must not depend on the observed counts in a way that biases the test.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Apply $\\nu=k-1-p$ with $k=7$, $p=1$.",
                working: "\\nu=7-1-1=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the answer.",
                working: "\\nu=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Sampling bias, reduced by random sampling across the target population.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Question/administration bias, reduced by neutral wording and standardised instructions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) random sample; $H_0$ stated (b) intervals with $E\\ge5$ (c) $\\nu=5$ (d) sampling and administration bias with remedies.",
            commonErrors: [
              "Choosing interval boundaries after seeing the data.",
              "Using $\\nu=k-1=6$ without subtracting the estimated parameter.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows the observed and expected frequencies for a goodness-of-fit chi-squared test with 5 categories. Find the value of the test statistic $\\chi^2$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Observed and expected frequencies",
                columns: ["Category", "Observed $O$", "Expected $E$"],
                rows: [
                  ["A", "$12$", "$16$"],
                  ["B", "$18$", "$16$"],
                  ["C", "$15$", "$16$"],
                  ["D", "$20$", "$16$"],
                  ["E", "$15$", "$16$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\chi^2$", answer: 2.375, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chi-squared statistic",
                statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$",
              },
            ],
            steps: [
              {
                reasoning: "Compute each contribution $\\frac{(O-E)^2}{E}$.",
                working:
                  "\\frac{16}{16}+\\frac{4}{16}+\\frac{1}{16}+\\frac{16}{16}+\\frac{1}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum the contributions.",
                working: "1+0.25+0.0625+1+0.0625",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\chi^2=2.375",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the statistic.",
                working: "2.375",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\chi^2=2.375$",
            commonErrors: [
              "Using $O-E$ instead of $(O-E)^2$ in the numerator.",
              "Forgetting to divide each term by its own $E$.",
            ],
          },
        },
        {
          id: "aihl-u5-dc-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A goodness-of-fit chi-squared test is planned for heights grouped into categories. The table summarises the design. Find the degrees of freedom for the test.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Test design summary",
                columns: ["Item", "Value"],
                rows: [
                  ["Number of categories $k$", "$8$"],
                  ["Parameters estimated from data $p$", "$2$ (mean and SD)"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\nu$", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Degrees of freedom (GoF)",
                statement: "$\\nu=k-1-p$",
              },
            ],
            steps: [
              {
                reasoning: "Read $k=8$ and $p=2$ from the table.",
                working: "\\nu=8-1-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Subtract: $8-1=7$ categories' worth, then subtract the 2 estimated parameters.",
                working: "\\nu=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the degrees of freedom.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\nu=5$",
            commonErrors: [
              "Using $\\nu=k-1=7$ without subtracting the estimated parameters.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u5-reliability-validity",
      title: "Reliability and validity",
      skill:
        "Distinguish reliability from validity, describe tests for each, and evaluate measurement quality in context.",
      lesson: {
        sections: [
          {
            heading: "Reliability",
            body: "A measurement is **reliable** if it gives consistent results on repetition. Types of reliability: test-retest (same test twice), inter-rater (different observers agree), internal consistency (items within a test correlate). A broken scale that always reads 2 kg is perfectly reliable but useless.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Types of reliability",
                  columns: ["Type", "Description", "Example"],
                  rows: [
                    [
                      "Test-retest",
                      "Same test taken twice",
                      "Quiz scores on Monday and Friday",
                    ],
                    [
                      "Inter-rater",
                      "Different observers agree",
                      "Two teachers marking essays",
                    ],
                    [
                      "Internal consistency",
                      "Items within a test correlate",
                      "Questionnaire items 3 and 7",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Validity",
            body: "A measurement is **valid** if it measures what it claims to measure. Types: face validity (does it look right?), content validity (covers the whole construct), criterion validity (correlates with a known standard — concurrent or predictive). A questionnaire about 'study habits' that actually measures anxiety has reliability but no validity.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Types of validity",
                  columns: ["Type", "Description", "Example"],
                  rows: [
                    [
                      "Face",
                      "Looks like it measures the construct",
                      "A 'maths quiz' containing maths questions",
                    ],
                    [
                      "Content",
                      "Covers the whole construct",
                      "Syllabus coverage checklist",
                    ],
                    [
                      "Criterion",
                      "Correlates with a known standard",
                      "Predicted grades vs actual exam results",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Evaluating in context",
            body: "Reliability and validity are related but independent: a measure can be reliable without being valid, but a valid measure must be reliable. When evaluating an experiment or test, state which types of reliability/validity apply and give evidence.",
          },
        ],
        keyFormulas: [
          {
            name: "Reliable",
            statement:
              "Consistent on repetition — high correlation between repeated measures.",
          },
          {
            name: "Valid",
            statement:
              "Measures the intended construct — supported by criterion or content evidence.",
          },
          {
            name: "Relationship",
            statement:
              "Valid $\\Rightarrow$ reliable; reliable $\\not\\Rightarrow$ valid.",
          },
        ],
        workedExample: {
          problem:
            "A thermometer always reads exactly 20.0°C regardless of temperature. Is it reliable? Is it valid?",
          solution:
            "It is perfectly reliable (always consistent) but completely invalid — it does not measure temperature at all.",
        },
      },
      questions: [
        {
          id: "aihl-u5-rv-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A measurement that gives the same result every time it is repeated is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither" },
              { id: "b", text: "Both valid and reliable" },
              { id: "c", text: "Valid" },
              { id: "d", text: "Reliable" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliability",
                statement: "Consistency of results on repetition.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same result on repetition = reliability; validity is about measuring the right thing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Reliable",
            commonErrors: [
              "Equating consistency with correctness — a stopped clock is reliable but invalid.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Two observers measure the same reaction times using a stopwatch and get results within 0.1 s of each other. Which type of reliability does this demonstrate?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inter-rater reliability",
                statement:
                  "Agreement between different observers measuring the same thing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different observers (raters) agreeing = inter-rater reliability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The close agreement ($<0.1$ s) shows consistency across raters.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Conclusion: inter-rater reliability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Inter-rater reliability",
            commonErrors: [
              "Calling it test-retest — that requires the SAME observer repeating the test.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A 'mathematics anxiety' questionnaire produces identical scores when the same students retake it a week later, but the scores do not correlate with students' actual maths grades.",
          parts: [
            {
              label: "a",
              prompt: "Assess the reliability of the questionnaire.",
              marks: 2,
            },
            { label: "b", prompt: "Assess its validity.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reliability vs validity",
                statement:
                  "Consistency (reliability) does not guarantee measuring the right construct (validity).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Identical scores on retesting shows high test-retest reliability.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The measure is consistent.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "No correlation with actual grades suggests poor criterion validity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The questionnaire may measure something other than maths anxiety, or grades are a poor criterion.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: reliable but lacking evidence of validity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Highly reliable (test-retest). (b) Questionable validity — no criterion correlation.",
            commonErrors: [
              "Claiming high reliability implies validity — it does not.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 8,
          stem: "A psychologist develops a new test for 'creative thinking'.",
          parts: [
            {
              label: "a",
              prompt: "Describe how test-retest reliability could be assessed.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how criterion validity could be assessed.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why a test can be reliable but not valid, giving an example.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain why a valid test must be reliable.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Psychometric evaluation",
                statement:
                  "Reliability = consistency; validity = measuring the right construct.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Administer the test twice to the same group and correlate the scores.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "High correlation $\\Rightarrow$ reliable.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Correlate test scores with an established measure of creativity or real-world creative output.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Strong correlation supports criterion validity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Example: a scale that always reads the same value is perfectly reliable but measures nothing correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Consistency does not imply correctness.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "If a test is inconsistent, its scores cannot consistently reflect the construct.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Therefore validity requires reliability as a necessary condition.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Test-retest correlation. (b) Correlate with criterion. (c) Reliable $\\not\\Rightarrow$ valid. (d) Valid $\\Rightarrow$ reliable.",
            commonErrors: [
              "Reversing the relationship — validity implies reliability, not vice versa.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Administering the same test twice to the same group of participants, some time apart, assesses:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Criterion validity" },
              { id: "b", text: "Test-retest reliability" },
              { id: "c", text: "Face validity" },
              { id: "d", text: "Content validity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Test-retest reliability",
                statement:
                  "Consistency of scores when the same test is repeated on the same group.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repeating the same test on the same people over time measures test-retest reliability.",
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
              "Calling it criterion validity — that requires comparison with an external standard.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Content validity means that a test:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "looks professional to respondents" },
              { id: "b", text: "produces consistent scores on repetition" },
              {
                id: "c",
                text: "covers the whole of the construct it claims to measure",
              },
              { id: "d", text: "predicts future performance" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Content validity",
                statement:
                  "The test items adequately cover the entire construct being measured.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Content validity concerns coverage of the construct, not consistency or prediction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Confusing content validity with face validity, which is only about appearance.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A weighing scale consistently reads exactly 5 g too high on every measurement. The scale is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "neither reliable nor valid" },
              { id: "b", text: "reliable but not valid" },
              { id: "c", text: "both reliable and valid" },
              { id: "d", text: "valid but not reliable" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reliability vs validity",
                statement:
                  "Consistency does not imply correctness; a systematic error destroys validity while leaving reliability intact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The same wrong reading every time is perfectly consistent, so it is reliable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But it does not measure mass correctly, so it lacks validity — choice (a).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Assuming a consistent measurement must be accurate.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The length of a rod is measured five times, giving 10.1, 10.3, 10.2, 10.4 and 10.0 cm.\n\n(a) Find the mean measurement.\n\n(b) Find the sample standard deviation of the measurements to 3 significant figures.",
          parts: [
            { label: "a", prompt: "Mean measurement.", marks: 1 },
            {
              label: "b",
              prompt: "Sample standard deviation to 3 s.f.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mean", answer: 10.2 },
              {
                label: "(b) Sample standard deviation",
                answer: 0.158,
                tolerance: 0.001,
              },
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
                name: "Unbiased variance",
                statement: "$s_{n-1}^2=\\frac{\\sum x^2-n\\bar x^2}{n-1}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sum is 51 over 5 measurements.",
                working: "\\bar x=\\frac{51}{5}=10.2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Sum of squared deviations from the mean: $0.01+0.01+0+0.04+0.04=0.10$.",
                working: "\\sum(x-\\bar x)^2=0.10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Divide by $n-1=4$.",
                working: "s_{n-1}^2=\\frac{0.10}{4}=0.025",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Take the square root.",
                working: "s_{n-1}=\\sqrt{0.025}=0.158",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 10.2 cm (b) 0.158 cm",
            commonErrors: ["Dividing by $n=5$ instead of $n-1=4$."],
          },
        },
        {
          id: "aihl-u5-rv-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The correlation between scores on a new spatial reasoning test and an established test of the same construct is $r=0.6$. Find the coefficient of determination.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient of determination", answer: 0.36 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Coefficient of determination",
                statement:
                  "$r^2$ measures the proportion of shared variance between two measures.",
              },
            ],
            steps: [
              {
                reasoning: "The coefficient of determination is $r^2$.",
                working: "r^2=(0.6)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.36",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Interpret: about 36% of the variance is shared between the two tests.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r^2=0.36$ (about 36% of variance shared)",
            commonErrors: ["Reporting $r=0.6$ instead of $r^2$."],
          },
        },
        {
          id: "aihl-u5-rv-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A PE department uses 'the number of press-ups completed in one minute' as its sole measure of 'overall physical fitness' for all students.",
          parts: [
            {
              label: "a",
              prompt: "Comment on the face validity of this measure.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how the criterion validity of the measure could be assessed.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how the reliability of the measure could be assessed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Face validity",
                statement:
                  "Whether the test appears, on its face, to measure what it claims.",
              },
              {
                kind: "definition",
                name: "Criterion validity",
                statement:
                  "Correlation with an established external measure of the same construct.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Press-ups relate to muscular endurance, so some face validity exists.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "But 'overall physical fitness' is broader — cardiovascular fitness, flexibility and body composition are not captured.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Correlate press-up scores with an established fitness battery or a recognised criterion such as VO2 max.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A strong positive correlation supports criterion validity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use test-retest: repeat the test on the same students and correlate the scores.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "High correlation indicates reliability; inter-rater checks could also be used if scoring is subjective.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Partial face validity; misses other fitness components (b) correlate with established criterion (c) test-retest correlation.",
            commonErrors: ["Claiming face validity proves the test is valid."],
          },
        },
        {
          id: "aihl-u5-rv-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement about reliability and validity is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reliability and validity are independent" },
              { id: "b", text: "Reliable $\\Leftrightarrow$ valid" },
              { id: "c", text: "Reliable $\\Rightarrow$ valid" },
              { id: "d", text: "Valid $\\Rightarrow$ reliable" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Relationship",
                statement:
                  "A valid measure must be reliable, but a reliable measure need not be valid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Inconsistent scores cannot consistently reflect the construct, so validity requires reliability — but not conversely.",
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
            commonErrors: ["Reversing the implication."],
          },
        },
        {
          id: "aihl-u5-rv-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Inter-rater reliability of a scoring system is assessed by:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "two independent raters scoring the same work and comparing their scores",
              },
              { id: "b", text: "the same rater scoring the work twice" },
              { id: "c", text: "using a larger sample of students" },
              { id: "d", text: "checking the test blueprint" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inter-rater reliability",
                statement:
                  "Agreement between different observers measuring the same thing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Inter-rater means between raters, so two independent scorers must be compared.",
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
              "Describing test-retest instead — that is the same rater repeating.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q14",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 8,
          stem: "A psychologist has developed a new test intended to measure 'working memory capacity'.",
          parts: [
            {
              label: "a",
              prompt: "Describe how test-retest reliability could be assessed.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how inter-rater reliability could be assessed, assuming scoring is subjective.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe how criterion validity could be assessed.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why establishing reliability is necessary before claiming validity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Types of reliability and validity",
                statement:
                  "Reliability = consistency (test-retest, inter-rater); validity = measuring the intended construct (criterion).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Administer the test twice to the same participants after an interval.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A high correlation between the two sets of scores indicates reliability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Have two independent raters score the same responses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Compare the scores — high agreement (e.g. correlation or percentage agreement) indicates inter-rater reliability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Correlate the new test's scores with an established working memory measure or a relevant real-world criterion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "A strong positive correlation supports criterion validity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "If scores are inconsistent, they cannot consistently reflect the construct being measured.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Therefore a valid measure must be reliable, though reliability alone does not imply validity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) test-retest correlation (b) inter-rater agreement (c) correlate with criterion (d) valid $\\Rightarrow$ reliable.",
            commonErrors: ["Claiming a reliable test is automatically valid."],
          },
        },
        {
          id: "aihl-u5-rv-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Two raters score the same five essays out of 10. Rater A gives 6, 7, 8, 7, 8 and Rater B gives 7, 7, 7, 8, 9.\n\nFind the mean of the differences (Rater B minus Rater A) to 1 decimal place.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean difference", answer: 0.4, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inter-rater agreement",
                statement:
                  "Systematic differences between raters can be measured by the mean of the paired differences.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the five differences B − A.",
                working: "1,\\ 0,\\ -1,\\ 1,\\ 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum the differences.",
                working: "1+0-1+1+1=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide by 5.",
                working: "\\bar d=\\frac{2}{5}=0.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.4",
            commonErrors: [
              "Subtracting in the wrong order and reporting −0.4 without noting the sign convention.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The table describes four measurement tools. Which tool is reliable but not valid?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Classification of measurement tools",
                columns: [
                  "Tool",
                  "Consistent on repetition?",
                  "Measures intended quantity?",
                ],
                rows: [
                  ["1. Scale that always reads 2.0 kg", "Yes", "No"],
                  ["2. Random number generator", "No", "No"],
                  ["3. Calibrated thermometer", "Yes", "Yes"],
                  ["4. Vague survey question", "No", "No"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tool 1" },
              { id: "b", text: "Tool 2" },
              { id: "c", text: "Tool 3" },
              { id: "d", text: "Tool 4" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliable vs valid",
                statement:
                  "Reliable = consistent on repetition; valid = measures what it claims. Reliable does not imply valid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reliable but not valid requires 'Yes' for consistency and 'No' for measuring the intended quantity — only Tool 1.",
                working: "Tool 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Tool 1",
            commonErrors: [
              "Choosing Tool 3, which is both reliable and valid.",
            ],
          },
        },
        {
          id: "aihl-u5-rv-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows the scores $x$ on a new study-skills test and the scores $y$ on an established test for the same five students. Use the GDC to find the Pearson correlation coefficient $r$ for these data, and state what it provides evidence of.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "New test $x$ vs established test $y$",
                columns: ["Student", "$x$", "$y$"],
                rows: [
                  ["1", "$5$", "$4$"],
                  ["2", "$6$", "$6$"],
                  ["3", "$7$", "$5$"],
                  ["4", "$8$", "$8$"],
                  ["5", "$9$", "$7$"],
                ],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "$r$", answer: 0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Criterion validity",
                statement:
                  "A measure has criterion validity if it correlates well with a known standard.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Enter the paired data into the GDC and compute the Pearson correlation coefficient.",
                working: "r=0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify: $\\sum dx^2=10$, $\\sum dy^2=10$, $\\sum dx\\,dy=8$ gives $r=\\frac{8}{\\sqrt{10\\cdot10}}=0.8$.",
                working: "r=\\frac{8}{10}=0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A strong positive correlation provides evidence of criterion validity.",
                working: "criterion validity",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the conclusion.",
                working: "r=0.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r=0.8$ — evidence of criterion validity",
            commonErrors: ["Reporting the covariance or $r^2$ instead of $r$."],
          },
        },
      ],
    },
  ],
};
