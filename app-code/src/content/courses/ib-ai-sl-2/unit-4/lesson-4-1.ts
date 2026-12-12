import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "aisl-u4-lesson-4-1",
  code: "4-1",
  title: "Collecting and Describing Data",
  goal: "I CAN choose and critique sampling methods, classify data, and summarize distributions with measures, box plots and cumulative frequency.",
  standards: ["SL 4.1", "SL 4.2", "SL 4.3"],
  vocabulary: [
    {
      term: "Population",
      definition:
        "The complete set of individuals or items about which information is wanted.",
    },
    {
      term: "Sample",
      definition:
        "A subset of the population that is actually studied, used to draw conclusions about the population.",
    },
    {
      term: "Stratified sampling",
      definition:
        "Dividing the population into groups (strata) and sampling from each group in proportion to its size.",
    },
    {
      term: "Systematic sampling",
      definition:
        "Selecting every $k$th item from an ordered list after a random starting point.",
    },
    {
      term: "Outlier",
      definition:
        "A value more than $1.5\\times\\text{IQR}$ above $Q_3$ or below $Q_1$.",
    },
    {
      term: "Interquartile range",
      definition:
        "$\\text{IQR}=Q_3-Q_1$, the spread of the middle half of the data.",
    },
    {
      term: "Cumulative frequency",
      definition:
        "The running total of frequencies up to the upper boundary of each class.",
    },
  ],
  concepts: [
    {
      id: "aisl-u4-sampling",
      title: "Sampling methods, data types and bias",
      skill:
        "Choose an appropriate sampling method, classify data, and identify sources of bias.",
      lesson: {
        sections: [
          {
            heading: "Sampling methods",
            body: "A **simple random** sample gives every member of the population the same chance of selection. **Systematic** sampling takes every $k$th item. **Stratified** sampling splits the population into groups and samples each group in proportion to its size, so the sample mirrors the population. **Quota** sampling fills fixed quotas but the choice of individuals is not random. **Convenience** sampling uses whoever is easiest to reach and is the most likely to be biased.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Sampling methods compared",
                  columns: ["Method", "How it works", "Random?"],
                  rows: [
                    ["Simple random", "Every member has equal chance", "Yes"],
                    [
                      "Systematic",
                      "Every $k$th item from a list",
                      "Yes (if list unordered)",
                    ],
                    [
                      "Stratified",
                      "Groups sampled in proportion to size",
                      "Yes, within strata",
                    ],
                    [
                      "Quota",
                      "Fixed numbers per group, chosen by researcher",
                      "No",
                    ],
                    [
                      "Convenience",
                      "Easiest people to reach",
                      "No — highest bias risk",
                    ],
                  ],
                },
              ],
              caption:
                "Only random methods give every member a known chance of selection.",
            },
          },
          {
            heading: "Data types and bias",
            body: "**Categorical** data can be nominal (no order, e.g. colour) or ordinal (ordered, e.g. poor, fair, good). **Numerical** data is discrete (counted) or continuous (measured). A sample is biased if it systematically over- or under-represents part of the population, for example by sampling only at one place or time. In a stratified sample, the number from a stratum is $\\dfrac{\\text{stratum size}}{\\text{population size}}\\times\\text{sample size}$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Types of data",
                  columns: ["Type", "Sub-type", "Example"],
                  rows: [
                    ["Categorical", "Nominal (unordered)", "Favourite colour"],
                    [
                      "Categorical",
                      "Ordinal (ordered)",
                      "Rating: poor / fair / good",
                    ],
                    ["Numerical", "Discrete (counted)", "Number of siblings"],
                    ["Numerical", "Continuous (measured)", "Height in cm"],
                  ],
                },
              ],
              caption:
                "Decide first whether data is categorical or numerical, then discrete or continuous.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Stratified sample size",
            statement:
              "$n_{\\text{stratum}}=\\dfrac{N_{\\text{stratum}}}{N}\\times n$",
          },
        ],
        workedExample: {
          problem:
            "A college has 900 students: 600 in Year 1 and 300 in Year 2. A stratified sample of 60 is needed. How many come from Year 2?",
          solution:
            "Year 2 is $\\frac{300}{900}=\\frac13$ of the population, so the sample contains $\\frac13\\times60=20$ Year 2 students.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Stratified sample allocation",
                columns: ["Year group", "Population", "Fraction", "Sample"],
                rows: [
                  ["Year 1", "$600$", "$\\frac{600}{900}=\\frac23$", "$40$"],
                  ["Year 2", "$300$", "$\\frac{300}{900}=\\frac13$", "$20$"],
                  ["Total", "$900$", "$1$", "$60$"],
                ],
              },
            ],
            caption:
              "Each stratum contributes in proportion to its share of the population.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-sampling-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A school has 600 students on an alphabetical register. A researcher picks a random starting student from the first 10 and then every 10th student after that. Which sampling method is this?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Quota sampling" },
              { id: "b", text: "Systematic sampling" },
              { id: "c", text: "Simple random sampling" },
              { id: "d", text: "Stratified sampling" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systematic sampling",
                statement:
                  "Every $k$th item is chosen from an ordered list after a random start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Choosing every 10th student from an ordered register after a random start is the definition of systematic sampling.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Systematic sampling",
            commonErrors: [
              "Calling any sample chosen with some randomness 'simple random'; here not every group of students is equally likely.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A school has 480 students in Year 12 and 320 students in Year 13. A stratified sample of 50 students is to be taken. Find the number of Year 12 students in the sample.",
          response: {
            type: "numeric",
            parts: [{ label: "Year 12 students", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The population is $480+320=800$. Take the Year 12 proportion of the sample size.",
                working: "\\frac{480}{800}\\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 students",
            commonErrors: [
              "Dividing by 480 or 320 instead of the total population of 800.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A researcher wants to know what proportion of a town's residents exercise regularly. She stands outside a gym on a Saturday morning and asks the first 80 people who leave.\n\n**(a)** Name the sampling method used.\n\n**(b)** Identify the main source of bias, and state its effect on the estimate.\n\n**(c)** Describe a better way to obtain the sample.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sampling bias",
                statement:
                  "A sample is biased when some part of the population is more likely to be chosen than others.",
              },
            ],
            steps: [
              {
                reasoning: "The researcher takes whoever is easiest to reach.",
                working: "\\text{Convenience sampling}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "People leaving a gym are far more likely to exercise than a typical resident, so the sample is not representative (sampling bias).",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Hence the estimated proportion who exercise regularly will be too high.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Use a list of all residents (for example the electoral register) and choose people with a random number generator, giving everyone an equal chance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Convenience sampling. (b) Sampling bias: gym users exercise more, so the estimate is too high. (c) Take a simple random sample from a register of all residents.",
            commonErrors: [
              "Naming the bias without saying which direction it pushes the result.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A town council wants to survey residents about local bus services. The town has 8400 residents living in three districts: North (3150), Central (2800) and South (2450). The council will take a stratified sample of 240 residents.\n\nThe survey records the number of bus journeys each resident makes per week and a satisfaction rating of poor, fair or good.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the number of residents to be sampled from each district.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State the type of data for (i) the number of journeys per week, (ii) the satisfaction rating.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A council worker instead surveys 240 people at the central bus station. Explain why this sample is biased.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Describe how residents within each district should be selected.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
              {
                kind: "definition",
                name: "Data types",
                statement:
                  "Counted numerical data is discrete; ordered categories are ordinal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Each district's share of the 8400 residents is applied to the sample of 240.",
                working: "\\frac{3150}{8400}\\times 240",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "North and Central.",
                working:
                  "\\text{North}=90,\\quad \\text{Central}=\\frac{2800}{8400}\\times240=80",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "South; check that the total is 240.",
                working:
                  "\\text{South}=\\frac{2450}{8400}\\times240=70,\\quad 90+80+70=240",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Journeys are counted whole numbers.",
                working: "\\text{(i) discrete numerical}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Poor, fair and good are ordered categories.",
                working: "\\text{(ii) ordinal categorical}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "People at the central bus station are, by definition, bus users and mostly come from or pass through one district, so not all residents have a chance of being chosen (sampling bias).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Because non-users are excluded, journey counts will be overestimated and the satisfaction ratings are not representative of all residents.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Within each district, number the residents and choose the required quantity with a random number generator (simple random sampling).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) North 90, Central 80, South 70. (b) (i) discrete numerical, (ii) ordinal categorical. (c) Sampling bias: only bus users near one location are reached. (d) Random selection within each district.",
            commonErrors: [
              "Calling the number of journeys continuous.",
              "Using equal numbers (80) per district rather than proportional numbers.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A researcher wants every member of a population of 600 people to have an equal chance of being selected. Which sampling method should be used?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Quota sampling" },
              { id: "b", text: "Simple random sampling" },
              { id: "c", text: "Convenience sampling" },
              { id: "d", text: "Systematic sampling" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Simple random sampling",
                statement:
                  "Every member of the population has an equal chance of selection.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The requirement that every member has an equal chance is the definition of simple random sampling.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only simple random sampling guarantees this for the whole population.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Simple random sampling",
            commonErrors: [
              "Confusing systematic sampling, which gives equal spacing but not necessarily equal probability for every group.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is discrete numerical data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mass of a school bag, in kilograms" },
              { id: "b", text: "The time taken to run 100 metres, in seconds" },
              { id: "c", text: "The height of a student in centimetres" },
              { id: "d", text: "The number of siblings a student has" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Discrete numerical data",
                statement: "Numerical data that is counted in whole numbers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The number of siblings is counted in whole numbers, so it is discrete numerical data; the others are measured and continuous.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** The number of siblings a student has",
            commonErrors: [
              "Treating any whole-number-looking measurement (such as time in seconds) as discrete; it can take any value in an interval.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a stratified sample, the number of individuals chosen from each stratum is proportional to which of the following?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How easy it is to reach members of the stratum",
              },
              { id: "b", text: "The size of the stratum" },
              {
                id: "c",
                text: "The variability of the data within the stratum",
              },
              { id: "d", text: "The number of strata in the population" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stratified sampling",
                statement:
                  "Each stratum contributes $\\frac{N_{\\text{stratum}}}{N}\\times n$ members of the sample, so larger strata contribute more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stratified sampling mirrors the population, so allocation is proportional to stratum size.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** The size of the stratum",
            commonErrors: [
              "Thinking equal numbers should be taken from each stratum regardless of size.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A school has 1200 students: 600 in Year 12, 400 in Year 13 and 200 in Year 14. A stratified sample of 90 students is to be selected. Find the number of Year 13 students in the sample.",
          response: {
            type: "numeric",
            parts: [{ label: "Year 13 students", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
            ],
            steps: [
              {
                reasoning: "Year 13 is $\\frac{400}{1200}$ of the population.",
                working: "\\frac{400}{1200}=\\frac13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply this proportion to the sample of 90.",
                working: "\\frac13\\times 90",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 students",
            commonErrors: [
              "Dividing by 400 instead of the total population of 1200.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A register lists 480 names in a fixed order. Every 16th name is selected after a random start. How many names are selected?",
          response: {
            type: "numeric",
            parts: [{ label: "Number selected", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systematic sampling",
                statement:
                  "Every $k$th item is chosen, so the sample size is approximately $\\frac{N}{k}$.",
              },
            ],
            steps: [
              {
                reasoning: "Divide the population size by the interval.",
                working: "\\frac{480}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 names",
            commonErrors: ["Multiplying 480 by 16 instead of dividing."],
          },
        },
        {
          id: "aisl-u4-sampling-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A researcher wants to find out what proportion of students at a school prefer mathematics. She interviews the students she meets in the school cafeteria at lunchtime. What is the main problem with this approach?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The sample may not represent students who eat elsewhere or have lessons at lunchtime",
              },
              {
                id: "b",
                text: "Mathematics cannot be compared with other subjects",
              },
              { id: "c", text: "The sample is too small to be useful" },
              { id: "d", text: "The method used is systematic sampling" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sampling bias",
                statement:
                  "A sample is biased when some members of the population are more likely to be selected than others.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only students present in the cafeteria at lunchtime are reached, so students with lessons or who eat elsewhere have no chance of selection.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "The result may therefore not represent the whole school.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Saying the sample is 'random' because the students are chosen without a list.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Customers rate a product as 'very poor', 'poor', 'fair', 'good' or 'very good'. Which type of data is this?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nominal categorical data" },
              { id: "b", text: "Ordinal categorical data" },
              { id: "c", text: "Continuous numerical data" },
              { id: "d", text: "Discrete numerical data" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ordinal data",
                statement:
                  "Categorical data with a natural order, such as ratings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The categories have a clear order from very poor to very good, so the data are ordinal categorical.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Ordinal categorical data",
            commonErrors: [
              "Calling ordered categories 'nominal'; nominal data have no order, like colours.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A company employs 720 staff: 560 in production and 160 in administration. A stratified sample of 72 employees is taken, with members of each stratum selected at random. Find the number of production staff in the sample.",
          response: {
            type: "numeric",
            parts: [{ label: "Production staff", answer: 56 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
            ],
            steps: [
              {
                reasoning: "Production is $\\frac{560}{720}$ of the workforce.",
                working: "\\frac{560}{720}=\\frac79",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply this proportion to the sample of 72.",
                working: "\\frac79\\times 72",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "56 production staff",
            commonErrors: [
              "Using 160/720 for production, or dividing by the sample size 72.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A student wants to estimate the mean number of hours per week that students at her school spend on homework. She plans to ask the first 40 students she meets in the school library after school.\n\n**(a)** Name the sampling method she is using.\n\n**(b)** Explain one reason why this sample may be biased.\n\n**(c)** Describe a better way to select the 40 students.",
          parts: [
            { label: "a", prompt: "Name the sampling method.", marks: 2 },
            {
              label: "b",
              prompt: "Explain one reason why the sample may be biased.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe a better way to select the 40 students.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convenience sampling",
                statement:
                  "Sampling whoever is easiest to reach; it is the most likely method to be biased.",
              },
              {
                kind: "principle",
                name: "Sampling bias",
                statement:
                  "A sample is biased when some members of the population have less chance of selection.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "She takes whoever is easiest to reach.",
                working: "\\text{Convenience sampling}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "Award the second mark for a correct identification even if the name is given in words.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Students in the library after school may be more likely to do homework, or students with other commitments are excluded, so the sample over-represents some groups (sampling bias).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "The estimate of mean homework time may therefore be too high.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Obtain a list of all students (for example from the school register) and select 40 using a random number generator so that every student has an equal chance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Alternatively a stratified sample across year groups with random selection within each year group would also be appropriate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Convenience sampling (b) Students in the library are more likely to do homework, so the estimate may be too high (c) Simple random sample from the school register",
            commonErrors: [
              "Naming the method 'random' because no list is used.",
              "Describing a better method without saying how individuals are chosen.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A city has 12 000 residents: 6000 aged under 40, 3000 aged 40 to 64 and 3000 aged 65 or over. A survey of 300 residents is planned. The survey asks each resident for their age group and the number of bus journeys made per week.\n\n**(a)** The survey uses stratified sampling by age group. Find the number of residents to be sampled from each age group.\n\n**(b)** State the type of data for (i) age group, (ii) number of bus journeys per week.\n\n**(c)** A worker instead surveys 300 people at the main shopping centre. Explain why this sample is biased.\n\n**(d)** Describe how residents within each age group should be selected.",
          parts: [
            {
              label: "a",
              prompt: "Find the number sampled from each age group.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State the type of data for (i) age group and (ii) number of journeys.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why the shopping-centre sample is biased.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Describe the selection within each age group.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
              {
                kind: "definition",
                name: "Data types",
                statement:
                  "Ordered categories are ordinal; counted whole numbers are discrete numerical.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply each age group's share of 12 000 to the sample of 300.",
                working:
                  "\\frac{6000}{12000}\\times300,\\quad \\frac{3000}{12000}\\times300",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Under 40.",
                working: "150",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "The two older groups, checking the total is 300.",
                working: "75\\text{ and }75,\\quad 150+75+75=300",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Age groups are ordered categories.",
                working: "\\text{(i) ordinal categorical}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Journeys are counted whole numbers.",
                working: "\\text{(ii) discrete numerical}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "People at the shopping centre are not a random cross-section of residents: older residents and non-shoppers may be under-represented, so not every resident has an equal chance (sampling bias).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Journey counts and travel patterns from this sample will not represent all residents.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Within each age group, number the residents and choose the required number with a random number generator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 150, 75, 75 (b) (i) ordinal categorical, (ii) discrete numerical (c) sampling bias: shoppers are not representative of all residents (d) random selection within each age group",
            commonErrors: [
              "Taking equal numbers (100) from each age group.",
              "Calling age group 'nominal' even though the groups are ordered.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A quota sample is one in which:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only the most convenient people are interviewed",
              },
              {
                id: "b",
                text: "fixed numbers are chosen from groups, but the individuals within each group are not selected randomly",
              },
              { id: "c", text: "every $k$th person on a list is chosen" },
              {
                id: "d",
                text: "every member of the population has an equal chance of selection",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Quota sampling",
                statement:
                  "Fixed quotas are filled for subgroups, but the choice of individuals is not random.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Quota sampling fills fixed numbers from each subgroup without random selection of individuals.",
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
            commonErrors: [
              "Confusing quota sampling with stratified sampling, which uses random selection within strata.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A town has 2500 households: 1400 with at least one car and 1100 without. A stratified sample of 200 households is taken. Find the number of households without a car in the sample.",
          response: {
            type: "numeric",
            parts: [{ label: "Households without a car", answer: 88 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sampling",
                statement:
                  "$n_{\\text{stratum}}=\\frac{N_{\\text{stratum}}}{N}\\times n$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Households without a car are $\\frac{1100}{2500}$ of the population.",
                working: "\\frac{1100}{2500}=0.44",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply this proportion to the sample of 200.",
                working: "0.44\\times 200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "88",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "88 households",
            commonErrors: [
              "Using 1400/2500 (the 'with a car' group) by mistake.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is MOST likely to produce a representative sample of the students in a school?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A stratified sample by year group, with students chosen randomly within each year group",
              },
              {
                id: "b",
                text: "Interviewing the first 50 students found at the school gate one morning",
              },
              {
                id: "c",
                text: "Surveying only students who are members of the school sports teams",
              },
              {
                id: "d",
                text: "Asking a teacher to pick 50 students who 'typify' the school",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Representative sample",
                statement:
                  "A sample mirrors the population when every member has a known, typically equal, chance of selection.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stratified sampling with random selection within strata mirrors the population's year-group structure and gives every student a chance of selection.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "The other options use convenience, judgement or restricted groups, all of which risk bias.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Assuming any large sample is automatically representative.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the population of a town by district and the size of a stratified sample of 200 residents. Find the number of residents sampled from the Harbour district.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Population and sample by district",
                columns: ["District", "Population", "Sample size"],
                rows: [
                  ["Old Town", "$1200$", "$48$"],
                  ["Harbour", "$800$", "?"],
                  ["Northgate", "$2000$", "$80$"],
                  ["Total", "$4000$", "$200$"],
                ],
              },
            ],
            caption:
              "Strata are sampled in proportion to their population share.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Harbour sample size", answer: 40 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stratified sample size",
                statement:
                  "$n_{\\text{stratum}} = \\frac{N_{\\text{stratum}}}{N} \\times n$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Harbour is $\\frac{800}{4000} = \\frac{1}{5}$ of the population.",
                working: "800/4000 = 0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the proportion to the sample size.",
                working: "0.2 \\times 200 = 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "40 residents",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 residents",
            commonErrors: [
              "Using the population fraction with the wrong total.",
              "Sampling equally from each district instead of proportionally.",
            ],
          },
        },
        {
          id: "aisl-u4-sampling-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A researcher surveys shoppers at a single supermarket on a Tuesday morning to estimate the shopping habits of all adults in the city. Which statement best describes this sample?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sampling scenario",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Where", "One supermarket only"],
                  ["When", "Tuesday morning only"],
                  ["Who", "Shoppers present at that time"],
                ],
              },
            ],
            caption: "A single place and time restricts who can be selected.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convenience sample, likely biased" },
              { id: "b", text: "Stratified sample, unbiased" },
              { id: "c", text: "Systematic sample, unbiased" },
              { id: "d", text: "Random sample, unbiased" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convenience sampling",
                statement:
                  "Sampling whoever is easiest to reach — highest risk of bias.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only shoppers at one place and time can be selected, so the sample is a convenience sample.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It over-represents regular morning shoppers, so it is likely biased.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Convenience sample, likely biased",
            commonErrors: [
              "Calling it random because shoppers were not deliberately chosen.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u4-describing-data",
      title: "Measures, box plots, cumulative frequency and histograms",
      skill:
        "Calculate and interpret measures of centre and spread, detect outliers, and estimate quartiles from cumulative frequency.",
      lesson: {
        sections: [
          {
            heading: "Centre and spread",
            body: "The mean uses every value but is affected by outliers; the median is resistant. For a frequency table use $\\bar x=\\dfrac{\\sum fx}{n}$ (for grouped data use class midpoints, giving an estimate). Spread is measured by the range, the interquartile range $Q_3-Q_1$ and the standard deviation $\\sigma$. On a GDC, enter the values and frequencies into lists and use one-variable statistics.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Measures of centre and spread",
                  columns: [
                    "Measure",
                    "What it tells you",
                    "Effect of outliers",
                  ],
                  rows: [
                    [
                      "Mean $\\bar x$",
                      "Average of all values",
                      "Strongly affected",
                    ],
                    ["Median", "Middle value", "Resistant"],
                    ["Mode", "Most frequent value", "Unaffected"],
                    [
                      "IQR $= Q_3 - Q_1$",
                      "Spread of the middle 50%",
                      "Resistant",
                    ],
                    [
                      "Standard deviation $\\sigma$",
                      "Typical distance from mean",
                      "Affected",
                    ],
                  ],
                },
              ],
              caption:
                "Choose resistant measures when the data contain outliers.",
            },
          },
          {
            heading: "Outliers, box plots and cumulative frequency",
            body: "A value is an outlier if it is greater than $Q_3+1.5\\times\\text{IQR}$ or less than $Q_1-1.5\\times\\text{IQR}$. A box plot shows the minimum, $Q_1$, median, $Q_3$ and maximum, with outliers marked separately. For grouped data, plot cumulative frequency against upper class boundary and join with a smooth curve or straight lines; the median is read at $\\frac12 n$, $Q_1$ at $\\frac14 n$ and $Q_3$ at $\\frac34 n$. Within a class, linear interpolation estimates the value. In a histogram with unequal widths, the area (not the height) is proportional to frequency.",
            figure: {
              kind: "graph",
              x: [0, 12],
              y: [0, 60],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [2, 5],
                    [4, 12],
                    [6, 25],
                    [8, 40],
                    [10, 52],
                  ],
                  label: "cumulative frequency",
                },
              ],
              points: [
                { at: [6, 25], label: "median at $\\frac{n}{2}$" },
                { at: [6, 0], label: "$x = 6$" },
              ],
              caption:
                "On a cumulative frequency graph, the median is read where cumulative frequency is $\\frac12 n$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Mean from a frequency table",
            statement: "$\\bar x=\\dfrac{\\sum fx}{n}$",
          },
          {
            name: "Outlier fences",
            statement: "$Q_1-1.5(Q_3-Q_1)$ and $Q_3+1.5(Q_3-Q_1)$",
          },
        ],
        workedExample: {
          problem:
            "A data set has $Q_1=10$ and $Q_3=18$. The largest value is 33. Is it an outlier?",
          solution:
            "$\\text{IQR}=18-10=8$. Upper fence $=18+1.5\\times8=30$. Since $33>30$, the value 33 is an outlier.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Outlier fence check",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$Q_1$", "$10$"],
                  ["$Q_3$", "$18$"],
                  ["IQR $= Q_3 - Q_1$", "$8$"],
                  ["Upper fence $= Q_3 + 1.5\\,\\text{IQR}$", "$30$"],
                  ["Largest value", "$33 > 30$ — outlier"],
                ],
              },
            ],
            caption: "Values beyond either fence are flagged as outliers.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-describing-data-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Find the median of the data set 2, 4, 4, 5, 7, 9, 11.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5.5" },
              { id: "b", text: "6" },
              { id: "c", text: "4" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "The middle value of the ordered data.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There are 7 ordered values, so the median is the 4th value.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 5",
            commonErrors: ["Choosing 4 (the mode) or 6 (the mean)."],
          },
        },
        {
          id: "aisl-u4-describing-data-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The number of goals $x$ scored by a team in 50 matches is shown.\n\n| $x$ | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|\n| Frequency | 5 | 12 | 15 | 10 | 8 |\n\nUse your GDC to find the mean and the standard deviation of the number of goals. Give the standard deviation to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Mean", answer: 4.08, tolerance: 0.005 },
              { label: "Standard deviation", answer: 1.21, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and standard deviation",
                statement:
                  "$\\bar x=\\frac{\\sum fx}{n}$ and $\\sigma=\\sqrt{\\frac{\\sum fx^2}{n}-\\bar x^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Enter the values and frequencies in two GDC lists and run one-variable statistics.",
                working: "\\sum fx=204,\\quad \\sum fx^2=906,\\quad n=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean.",
                working: "\\bar x=\\frac{204}{50}=4.08",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Standard deviation (population value, as in the GDC).",
                working: "\\sigma=\\sqrt{\\frac{906}{50}-4.08^2}=1.21",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean 4.08, standard deviation 1.21",
            commonErrors: [
              "Entering the frequencies as data values.",
              "Using the sample standard deviation $s_{n-1}=1.23$ instead of $\\sigma_n$.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The ages of visitors to a museum have lower quartile $Q_1=24$ and upper quartile $Q_3=36$. The youngest visitor is 10 and the oldest is 61.\n\nFind the interquartile range and the upper boundary above which a value is classed as an outlier. Hence decide whether the age 61 is an outlier.",
          response: {
            type: "numeric",
            parts: [
              { label: "Interquartile range", answer: 12 },
              { label: "Upper outlier boundary", answer: 54 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Outlier",
                statement:
                  "A value above $Q_3+1.5\\,\\text{IQR}$ or below $Q_1-1.5\\,\\text{IQR}$.",
              },
            ],
            steps: [
              {
                reasoning: "Interquartile range.",
                working: "\\text{IQR}=36-24=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct value.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the outlier rule at the top.",
                working: "36+1.5\\times12=54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $61>54$, the age 61 is an outlier (the lower fence is $24-18=6$, and $10>6$ is not an outlier).",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "IQR $=12$; upper boundary $=54$; 61 is an outlier.",
            commonErrors: [
              "Using $1.5\\times$ the range, or adding $1.5\\,\\text{IQR}$ to the median.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "The times $t$ minutes taken by 100 people to complete a puzzle are summarized in the cumulative frequency table.\n\n| $t <$ | 10 | 20 | 30 | 40 | 50 |\n|---|---|---|---|---|---|\n| Cumulative frequency | 8 | 26 | 58 | 86 | 100 |\n\nAssume the times are evenly spread within each class, so linear interpolation may be used. Give answers to 3 significant figures.",
          parts: [
            { label: "a", prompt: "Estimate the median time.", marks: 2 },
            {
              label: "b",
              prompt: "Estimate the lower quartile and the upper quartile.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Estimate the number of people who took more than 35 minutes.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Using class midpoints, estimate the mean time.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Median", answer: 27.5, tolerance: 0.05 },
              { label: "(b) Lower quartile", answer: 19.4, tolerance: 0.05 },
              { label: "(b) Upper quartile", answer: 36.1, tolerance: 0.05 },
              {
                label: "(c) Number taking more than 35 minutes",
                answer: 28,
                tolerance: 0.5,
              },
              { label: "(d) Mean", answer: 27.2, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Quartile positions",
                statement:
                  "The median, lower quartile and upper quartile correspond to cumulative frequencies $\\frac12 n$, $\\frac14 n$ and $\\frac34 n$.",
              },
              {
                kind: "formula",
                name: "Grouped mean",
                statement:
                  "$\\bar x\\approx\\frac{\\sum f\\,m}{n}$ where $m$ is the class midpoint.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The median is at cumulative frequency 50, which lies in the class $20$-$30$ (26 to 58). Interpolate.",
                working: "20+\\frac{50-26}{58-26}\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "27.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Quartiles are at cumulative frequencies 25 and 75; interpolate in the classes $10$-$20$ and $30$-$40$.",
                working:
                  "Q_1=10+\\frac{25-8}{18}\\times10,\\quad Q_3=30+\\frac{75-58}{28}\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Lower quartile.",
                working: "Q_1=19.4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Upper quartile.",
                working: "Q_3=36.1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Cumulative frequency at 35 is found by interpolation in the class $30$-$40$; the number above 35 is $100$ minus this.",
                working: "58+\\tfrac{5}{10}\\times28=72,\\quad 100-72",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "28",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Class frequencies are $8,18,32,28,14$ with midpoints $5,15,25,35,45$.",
                working: "\\frac{8(5)+18(15)+32(25)+28(35)+14(45)}{100}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\frac{2720}{100}=27.2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 27.5 (b) $Q_1=19.4$, $Q_3=36.1$ (c) 28 people (d) 27.2 minutes",
            commonErrors: [
              "Reading the median at cumulative frequency 100 instead of $\\frac12 n=50$.",
              "Subtracting the cumulative frequency from the time rather than from $n$ in part (c).",
            ],
            examinerNote:
              "Answers read from a hand-drawn graph are accepted within a suitable tolerance; interpolation gives the values above.",
          },
        },
        {
          id: "aisl-u4-describing-data-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the mode of the data set 3, 5, 5, 7, 9, 5, 2.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9" },
              { id: "b", text: "3" },
              { id: "c", text: "5" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mode",
                statement: "The value that occurs most frequently.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The value 5 appears three times, more than any other value.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 5",
            commonErrors: [
              "Choosing the median or mean instead of the most frequent value.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A data set contains one very large outlier. Which measure of centre is LEAST affected by this outlier?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mean" },
              { id: "b", text: "The midrange" },
              { id: "c", text: "The median" },
              { id: "d", text: "All measures are equally affected" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Resistance",
                statement:
                  "The median depends only on the middle position, so extreme values do not move it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The mean uses every value and is pulled towards the outlier; the median is resistant to extreme values.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** The median",
            commonErrors: [
              "Thinking the mean is always the best measure of centre.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The number of goals scored by a team in 14 matches is summarized in the table.\n\n| $x$ | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| Frequency | 3 | 5 | 4 | 2 |\n\nFind the mean number of goals per match, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 2.36, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean from a frequency table",
                statement: "$\\bar x=\\frac{\\sum fx}{n}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compute $\\sum fx=1(3)+2(5)+3(4)+4(2)=33$ with $n=14$.",
                working: "\\sum fx=33,\\quad n=14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and round.",
                working: "\\bar x=\\frac{33}{14}=2.36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.36 goals",
            commonErrors: [
              "Dividing $\\sum fx$ by the number of classes (4) instead of the total frequency 14.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The five-number summary of a data set is: minimum 4, $Q_1=12$, median 16, $Q_3=22$, maximum 30. Find the interquartile range.",
          response: {
            type: "numeric",
            parts: [{ label: "Interquartile range", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interquartile range",
                statement: "$\\text{IQR}=Q_3-Q_1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract the lower quartile from the upper quartile.",
                working: "22-12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
            commonErrors: [
              "Using the range (30 - 4 = 26) or subtracting the median instead of $Q_1$.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A data set has $Q_1=20$ and $Q_3=32$. One recorded value is 55. Applying the $1.5\\times\\text{IQR}$ rule, is 55 an outlier?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Yes, because 55 is greater than the upper fence of 50",
              },
              { id: "b", text: "Yes, because 55 is greater than $Q_3$" },
              {
                id: "c",
                text: "No, because 55 is less than the upper fence of 56",
              },
              {
                id: "d",
                text: "No, because the range is too small to contain outliers",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Outlier",
                statement:
                  "A value above $Q_3+1.5\\,\\text{IQR}$ or below $Q_1-1.5\\,\\text{IQR}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\text{IQR}=32-20=12$, so the upper fence is $32+1.5\\times12=50$.",
                working: "32+1.5\\times12=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Since $55>50$, the value 55 is an outlier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Comparing 55 with $Q_3$ alone rather than the fence $Q_3+1.5\\,\\text{IQR}$.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A data set has $Q_1=8$ and $Q_3=24$.\n\nFind (a) the upper boundary above which a value is an outlier, and (b) the lower boundary below which a value is an outlier.",
          parts: [
            { label: "a", prompt: "Upper boundary", marks: 2 },
            { label: "b", prompt: "Lower boundary", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Upper boundary", answer: 48 },
              { label: "(b) Lower boundary", answer: -16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Outlier fences",
                statement:
                  "Fences are $Q_1-1.5\\,\\text{IQR}$ and $Q_3+1.5\\,\\text{IQR}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$\\text{IQR}=24-8=16$, so the upper fence is $24+1.5\\times16$.",
                working: "24+1.5\\times16=48",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the boundary.",
                working: "48",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The lower fence is $8-1.5\\times16=-16$.",
                working: "8-1.5\\times16=-16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 48 (b) -16",
            commonErrors: [
              "Adding 1.5 IQR to the median instead of the quartiles.",
              "Forgetting that the lower fence can be negative.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "On a box plot, the box itself (the rectangle between the two walls of the whiskers) represents which of the following?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The interquartile range" },
              { id: "b", text: "The range of the data" },
              {
                id: "c",
                text: "One standard deviation either side of the mean",
              },
              { id: "d", text: "The middle 95% of the data" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Box plot",
                statement:
                  "The box runs from $Q_1$ to $Q_3$, so its width represents the interquartile range.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The walls of the box are at $Q_1$ and $Q_3$, so the box shows the IQR.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The interquartile range",
            commonErrors: [
              "Confusing the box with the whiskers, which extend towards the extremes.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "The times $t$ minutes taken by 80 commuters to reach work are summarized in the cumulative frequency table.\n\n| $t <$ | 10 | 20 | 30 | 40 | 50 |\n|---|---|---|---|---|---|\n| Cumulative frequency | 6 | 20 | 48 | 72 | 80 |\n\nAssume times are evenly spread within each class, so linear interpolation may be used. Give answers to 3 significant figures.",
          parts: [
            { label: "a", prompt: "Estimate the median time.", marks: 2 },
            { label: "b", prompt: "Estimate the upper quartile.", marks: 2 },
            {
              label: "c",
              prompt:
                "Estimate the number of commuters who took more than 35 minutes.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Median", answer: 27.1, tolerance: 0.05 },
              { label: "(b) Upper quartile", answer: 35, tolerance: 0.05 },
              {
                label: "(c) Number taking more than 35 minutes",
                answer: 20,
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Quartile positions",
                statement:
                  "The median and upper quartile correspond to cumulative frequencies $\\frac12 n$ and $\\frac34 n$.",
              },
              {
                kind: "principle",
                name: "Interpolation",
                statement:
                  "Within a class, assume values are evenly spread and interpolate linearly.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The median is at cumulative frequency 40, in the class 20-30 (20 to 48). Interpolate.",
                working: "20+\\frac{40-20}{48-20}\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "27.1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The upper quartile is at cumulative frequency 60, in the class 30-40 (48 to 72). Interpolate.",
                working: "30+\\frac{60-48}{72-48}\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "35",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Cumulative frequency at 35 is $48+\\frac{5}{10}(72-48)=60$, so 20 commuters took more than 35 minutes.",
                working: "80-(48+12)=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 27.1 (b) 35 (c) 20",
            commonErrors: [
              "Reading the median at cumulative frequency 80 instead of $\\frac12 n=40$.",
              "Forgetting to subtract the interpolated cumulative frequency from $n$.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "The masses (in grams) of 60 apples are summarized by a box plot: minimum 95, $Q_1=108$, median 115, $Q_3=124$, maximum 150. The upper outlier fence is $Q_3+1.5\\times\\text{IQR}$.\n\n**(a)** Find the interquartile range.\n\n**(b)** Show that the maximum value is an outlier.\n\n**(c)** Comment on the skew of the distribution and which average it would be sensible to quote.",
          parts: [
            { label: "a", prompt: "Find the interquartile range.", marks: 2 },
            { label: "b", prompt: "Show that 150 is an outlier.", marks: 2 },
            {
              label: "c",
              prompt: "Comment on skew and the appropriate average.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interquartile range",
                statement:
                  "$\\text{IQR}=Q_3-Q_1$; outliers lie beyond $1.5\\,\\text{IQR}$ fences.",
              },
              {
                kind: "principle",
                name: "Skew and averages",
                statement:
                  "A long upper whisker indicates right skew; the median is then a better representative than the mean.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract the quartiles.",
                working: "\\text{IQR}=124-108=16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the value.",
                working: "16",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Upper fence $=124+1.5\\times16=148$.",
                working: "124+24=148",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Since $150>148$, the maximum is an outlier.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The upper whisker (124 to 150, length 26) is much longer than the lower whisker (108 to 95, length 13), and the median 115 is closer to $Q_1$ than to $Q_3$, so the distribution is skewed right.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "In a skewed distribution the mean is pulled towards the long tail, so the median (115 g) is the better average to quote.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Award a further mark for a consistent justification linking skew to the choice of average.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 16 (b) fence is 148, and $150>148$ so 150 is an outlier (c) skewed right; quote the median",
            commonErrors: [
              "Claiming the distribution is symmetric because the box is roughly central.",
              "Quoting the mean despite the outlier and skew.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A histogram shows the times (minutes) taken by students to travel to school. The class $0\\le t<10$ has frequency 12 and is drawn with bar height 6 cm. The class $10\\le t<30$ has frequency 20. The histogram is drawn correctly, so the AREA of each bar is proportional to frequency.\n\n**(a)** Explain why the heights of the bars cannot be compared directly to compare frequencies.\n\n**(b)** Find the height of the bar for the class $10\\le t<30$.\n\n**(c)** A third class $30\\le t<50$ has bar height 9 cm. Find its frequency.",
          parts: [
            {
              label: "a",
              prompt: "Explain why heights cannot be compared directly.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the height of the second bar.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the frequency of the third class.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Histogram with unequal widths",
                statement:
                  "Bar area, not height, is proportional to frequency: $\\text{area}=\\text{frequency}\\times k$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The classes have different widths (10 and 20 minutes), so equal frequencies would give different heights; only the area is proportional to frequency.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning:
                  "Comparing heights alone would wrongly suggest the wider class has a much larger frequency.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "First bar: area $=10\\times6=60$ for frequency 12, so frequency $=\\frac{\\text{area}}{5}$. The second class needs area $20\\times5=100$.",
                working: "\\text{area}=20\\times5=100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Height $=\\frac{100}{20}=5$ cm.",
                working: "h=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Third bar area $=20\\times9=180$.",
                working: "\\text{area}=180",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Frequency $=\\frac{180}{5}=36$.",
                working: "f=36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) area not height is proportional to frequency because widths differ (b) 5 cm (c) 36",
            commonErrors: [
              "Setting frequency proportional to height rather than area.",
              "Using the wrong class width when converting area to height.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q15",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A data set of house prices has a mean of 500 000 dollars, but one extreme value of 5 000 000 dollars pulls the mean upwards. Why might the median be a better measure of centre here?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The mean cannot be calculated when an outlier is present",
              },
              {
                id: "b",
                text: "The median uses every value in the data set, so it is always more accurate",
              },
              { id: "c", text: "The median is always larger than the mean" },
              {
                id: "d",
                text: "The median is not affected by the extreme value, so it better represents a typical price",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Resistance of the median",
                statement:
                  "The median depends only on the middle position(s), so extreme values do not affect it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The mean is pulled towards the extreme value, while the median is resistant to outliers.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Believing the mean is always superior because it uses all the data.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the median of the data set 4, 8, 9, 11, 14, 20.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10" },
              { id: "b", text: "11" },
              { id: "c", text: "9" },
              { id: "d", text: "10.5" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement:
                  "For an even number of ordered values, the median is the mean of the two middle values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There are 6 values, so the median is the mean of the 3rd and 4th values, 9 and 11.",
                working: "\\frac{9+11}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and select.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 10",
            commonErrors: [
              "Choosing 9 or 11 (a single middle value) instead of averaging the two middle values.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "To estimate the median of grouped data from a cumulative frequency graph, the median is read at a cumulative frequency of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac12 n$" },
              { id: "b", text: "$n$, the total frequency" },
              { id: "c", text: "$\\frac14 n$" },
              { id: "d", text: "$\\frac34 n$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median from cumulative frequency",
                statement:
                  "The median corresponds to cumulative frequency $\\frac12 n$; quartiles to $\\frac14 n$ and $\\frac34 n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The median splits the data into two equal halves, so it is read at half the total frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac12 n$",
            commonErrors: [
              "Confusing the median position $\\frac12 n$ with the quartile positions.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The figure is a box plot of the same data set described in words: minimum $1$, $Q_1 = 3$, median $5$, $Q_3 = 7$, maximum $9$, with one outlier at $12$. Find the interquartile range.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 14], y: [-1, 3] },
            grid: true,
            axes: false,
            elements: [
              { t: "segment", from: [1, 1], to: [3, 1] },
              { t: "segment", from: [1, 0.8], to: [1, 1.2] },
              { t: "segment", from: [3, 0.6], to: [7, 0.6] },
              { t: "segment", from: [3, 1.4], to: [7, 1.4] },
              { t: "segment", from: [3, 0.6], to: [3, 1.4] },
              { t: "segment", from: [7, 0.6], to: [7, 1.4] },
              { t: "segment", from: [7, 1], to: [9, 1] },
              { t: "segment", from: [9, 0.8], to: [9, 1.2] },
              { t: "segment", from: [5, 0.6], to: [5, 1.4] },
              { t: "point", at: [12, 1], label: "outlier" },
              { t: "label", at: [3, 0.2], text: "$Q_1 = 3$" },
              { t: "label", at: [7, 0.2], text: "$Q_3 = 7$" },
              { t: "label", at: [5, 1.7], text: "median $5$" },
              { t: "label", at: [1, 0.2], text: "min" },
              { t: "label", at: [9, 0.2], text: "max" },
            ],
            caption:
              "A box plot: box from $Q_1$ to $Q_3$, whiskers to min and max.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "IQR", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interquartile range",
                statement: "$\\text{IQR} = Q_3 - Q_1$",
              },
            ],
            steps: [
              {
                reasoning: "Read $Q_1 = 3$ and $Q_3 = 7$ from the box plot.",
                working: "Q_1 = 3,\\ Q_3 = 7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "\\text{IQR} = 7 - 3 = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\text{IQR} = 4$",
            commonErrors: [
              "Using the range $9 - 1 = 8$ instead of the IQR.",
              "Including the outlier in the quartiles.",
            ],
          },
        },
        {
          id: "aisl-u4-describing-data-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows the cumulative frequency of exam scores. The total number of candidates is $n = 50$. Use the graph to estimate the median score.",
          figure: {
            kind: "graph",
            x: [0, 12],
            y: [0, 60],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [2, 5],
                  [4, 12],
                  [6, 25],
                  [8, 40],
                  [10, 52],
                ],
                label: "cumulative frequency",
              },
            ],
            points: [{ at: [6, 25], label: "$(6, 25)$" }],
            caption:
              "The median is read at cumulative frequency $\\frac{n}{2} = 25$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Estimated median", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Median from cumulative frequency",
                statement:
                  "Read across at $\\frac12 n$ and down to the score axis.",
              },
            ],
            steps: [
              {
                reasoning: "Compute half the total frequency.",
                working: "\\frac{1}{2} \\times 50 = 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Find where cumulative frequency $= 25$ on the graph.",
                working: "cf = 25 \\Rightarrow x = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the estimate.",
                working: "Median $\\approx 6$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Estimated median $= 6$",
            commonErrors: [
              "Reading at cumulative frequency $50$ (the maximum) instead of $25$.",
              "Reading the median at $\\frac14 n$ (that gives $Q_1$).",
            ],
          },
        },
      ],
    },
  ],
};
