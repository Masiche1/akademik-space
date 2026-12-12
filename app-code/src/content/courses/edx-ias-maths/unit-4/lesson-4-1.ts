import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "edias-maths-u4-lesson-4-1",
  code: "4-1",
  title: "Summarising Data and Probability",
  goal: "I CAN summarise data using mean, variance and cumulative frequency, and apply probability rules including conditional probability.",
  standards: ["WST01 S1", "Representation and summary of data", "Probability"],
  vocabulary: [
    {
      term: "Mean",
      definition:
        "$\\bar{x}=\\frac{\\sum x}{n}$ for raw data; for frequency tables $\\bar{x}=\\frac{\\sum fx}{\\sum f}$.",
    },
    {
      term: "Variance",
      definition:
        "$\\text{Var}(X)=\\frac{\\sum(x-\\bar{x})^2}{n}$ or $\\frac{\\sum x^2}{n}-\\bar{x}^2$; standard deviation is its square root.",
    },
    {
      term: "Cumulative frequency",
      definition:
        "A running total of frequencies up to each class boundary, used to find medians and quartiles graphically.",
    },
    {
      term: "Mutually exclusive events",
      definition: "Events that cannot both occur; $P(A\\cup B)=P(A)+P(B)$.",
    },
    {
      term: "Conditional probability",
      definition:
        "$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$ — the probability of $A$ given that $B$ has occurred.",
    },
  ],
  concepts: [
    {
      id: "edias-maths-u4-data-summary",
      title: "Mean, variance and cumulative frequency",
      skill:
        "Calculate the mean and variance of data sets and frequency tables, and use cumulative frequency graphs to estimate medians and quartiles.",
      lesson: {
        sections: [
          {
            heading: "Mean and variance",
            body: "For raw data $\\bar{x}=\\frac{\\sum x}{n}$ and $\\text{Var}(X)=\\frac{\\sum x^2}{n}-\\bar{x}^2$ (the 'calculator formula'). For a frequency table use $\\sum fx$ and $\\sum fx^2$ divided by $\\sum f$. Variance measures spread; standard deviation $\\sigma=\\sqrt{\\text{Var}}$.",
          },
          {
            heading: "Cumulative frequency graphs",
            body: "Plot cumulative frequency against the upper class boundary and join with a smooth curve (or straight lines for grouped data). Read off: median at $\\frac{n}{2}$, lower quartile at $\\frac{n}{4}$, upper quartile at $\\frac{3n}{4}$; the interquartile range is $Q_3-Q_1$.",
            figure: {
              kind: "graph",
              x: [0, 55],
              y: [0, 85],
              series: [
                {
                  kind: "points",
                  points: [
                    [10, 10],
                    [20, 30],
                    [30, 50],
                    [40, 70],
                    [50, 80],
                  ],
                  label: "cumulative frequency",
                },
              ],
              points: [
                {
                  at: [25, 40],
                  label: "$Q_2$ (median)",
                  labelOffset: [0.8, 0.8],
                },
                { at: [15, 20], label: "$Q_1$", labelOffset: [-1.5, 0.6] },
                { at: [35, 60], label: "$Q_3$", labelOffset: [0.8, -0.8] },
              ],
              caption:
                "For $n=80$: read across at $20$, $40$ and $60$ on the cumulative frequency axis to find $Q_1$, the median and $Q_3$.",
            },
          },
          {
            heading: "Choosing a measure",
            body: "The mean uses every value but is sensitive to outliers; the median is robust; the mode is simplest. For skewed data report the median and interquartile range.",
          },
        ],
        keyFormulas: [
          { name: "Mean", statement: "$\\bar{x}=\\frac{\\sum x}{n}$" },
          {
            name: "Variance",
            statement: "$\\text{Var}(X)=\\frac{\\sum x^2}{n}-\\bar{x}^2$",
          },
          {
            name: "Quartiles",
            statement:
              "Read at $\\frac{n}{4}$, $\\frac{n}{2}$, $\\frac{3n}{4}$ on the cumulative frequency curve",
          },
        ],
        workedExample: {
          problem: "Find the mean and variance of $2,4,4,5,10$.",
          solution:
            "$\\bar{x}=\\frac{25}{5}=5$. $\\sum x^2=4+16+16+25+100=161$. $\\text{Var}=\\frac{161}{5}-25=32.2-25=7.2$.",
        },
      },
      questions: [
        {
          id: "edias-maths-u4-data-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the mean of $3, 7, 8, 10, 12$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8$" },
              { id: "b", text: "$10$" },
              { id: "c", text: "$6$" },
              { id: "d", text: "$40$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x}=\\frac{\\sum x}{n}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{3+7+8+10+12}{5}=\\frac{40}{5}=8$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $8$",
            commonErrors: ["Forgetting to divide by $n$."],
          },
        },
        {
          id: "edias-maths-u4-data-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the variance of $1, 2, 3, 4, 5$.",
          response: {
            type: "numeric",
            parts: [{ label: "variance", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Variance",
                statement: "$\\text{Var}(X)=\\frac{\\sum x^2}{n}-\\bar{x}^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\bar{x}=3$ and $\\sum x^2=1+4+9+16+25=55$.",
                working: "\\bar{x}=3,\\ \\sum x^2=55",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the formula.",
                working: "\\text{Var}=\\frac{55}{5}-9=11-9=2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the variance.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\text{Var}=2$",
            commonErrors: [
              "Using $\\frac{\\sum(x-\\bar{x})^2}{n}$ incorrectly — both forms are valid but arithmetic must be right.",
            ],
          },
        },
        {
          id: "edias-maths-u4-data-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The mean of five numbers is $8$. When a sixth number is added, the mean of all six numbers becomes $9$. Find the sixth number.",
          response: {
            type: "numeric",
            parts: [{ label: "sixth number", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement:
                  "$\\bar{x}=\\frac{\\sum x}{n}$, so $\\sum x=n\\bar{x}$.",
              },
            ],
            steps: [
              {
                reasoning: "Sum of the first five: $5\\times8=40$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum of all six: $6\\times9=54$.",
                working: "\\sum x=6\\times9=54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "x_6=54-40=14",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the sixth number.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$14$",
            commonErrors: [
              "Adding $9$ to the mean of five instead of using sums.",
              "Using $n=5$ for the six-number mean.",
            ],
          },
        },
        {
          id: "edias-maths-u4-data-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A frequency table records the times (in minutes) taken by 30 students to complete a puzzle.",
          parts: [
            {
              label: "a",
              prompt:
                "Given $\\sum fx=645$ and $\\sum fx^2=14820$, find the mean and variance of the times.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "State one advantage and one disadvantage of using the mean to summarise this data.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Events $A$ and $B$ satisfy $P(A)=0.4$, $P(B)=0.3$ and $P(A\\cap B)=0.1$. Find $P(A\\cup B)$ and state whether $A$ and $B$ are mutually exclusive.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and variance from frequency table",
                statement:
                  "$\\bar{x}=\\frac{\\sum fx}{\\sum f}$; $\\text{Var}=\\frac{\\sum fx^2}{\\sum f}-\\bar{x}^2$.",
              },
              {
                kind: "formula",
                name: "Addition rule",
                statement: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mean: $\\bar{x}=\\frac{645}{30}=21.5$.",
                working: "\\bar{x}=21.5\\text{ min}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Second moment: $\\frac{14820}{30}=494$.",
                working: "\\frac{\\sum fx^2}{\\sum f}=494",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Variance: $494-21.5^2=494-462.25=31.75$.",
                working: "\\text{Var}=31.75",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State mean and variance.",
                working: "\\bar{x}=21.5,\\ \\text{Var}=31.75",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Advantage: uses all the data.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Disadvantage: sensitive to outliers / can be distorted by extreme values.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Apply the addition rule.",
                working: "P(A\\cup B)=0.4+0.3-0.1=0.6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $P(A\\cup B)$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Since $P(A\\cap B)=0.1\\neq0$, the events are not mutually exclusive.",
                marks: 1,
                markCode: "R",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) mean $21.5$ min, variance $31.75$ (b) uses all data but sensitive to outliers (c) $P(A\\cup B)=0.6$; not mutually exclusive",
            commonErrors: [
              "Using $\\sum fx^2$ without dividing by $n$.",
              "Forgetting to subtract $\\bar{x}^2$.",
              "Claiming mutual exclusivity despite $P(A\\cap B)>0$.",
            ],
            examinerNote:
              "In (a) accept variance $31.75$ min$^2$; standard deviation $\\approx5.64$ min if asked.",
          },
        },
        {
          id: "edias-maths-u4-data-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The cumulative frequency graph shows the times taken by $80$ students to complete a puzzle. Use the graph to estimate the median time.",
          figure: {
            kind: "graph",
            x: [0, 55],
            y: [0, 85],
            series: [
              {
                kind: "points",
                points: [
                  [10, 10],
                  [20, 30],
                  [30, 50],
                  [40, 70],
                  [50, 80],
                ],
                label: "cumulative frequency",
              },
            ],
            points: [
              { at: [25, 40], label: "$n/2=40$", labelOffset: [0.8, 0.8] },
            ],
            caption:
              "Read across from $\\frac{n}{2}=40$ on the cumulative frequency axis, then down to the time axis.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "median", answer: 25, unit: "min", tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Median from ogive",
                statement:
                  "The median is the $x$-value where cumulative frequency $=\\frac{n}{2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With $n=80$, read across from cumulative frequency $40$ to the curve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read down to the time axis: median $\\approx25$ min.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Median $\\approx25$ minutes",
            commonErrors: [
              "Reading the median at cumulative frequency $n=80$ instead of $\\frac{n}{2}=40$.",
              "Reading the upper class boundary rather than interpolating on the curve.",
            ],
            examinerNote:
              "Accept answers in the range $24$–$26$ minutes from graphical reading.",
          },
        },
        {
          id: "edias-maths-u4-data-q6",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the number of goals scored in each of $20$ hockey matches.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Goals per match",
                columns: ["Goals $x$", "Frequency $f$"],
                rows: [
                  ["$0$", "$2$"],
                  ["$1$", "$5$"],
                  ["$2$", "$8$"],
                  ["$3$", "$3$"],
                  ["$4$", "$2$"],
                ],
              },
            ],
            caption: "$n=\\sum f=20$ matches.",
          },
          parts: [
            {
              label: "a",
              prompt: "Find the mean number of goals per match.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the variance of the number of goals per match.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "mean", answer: 1.9 },
              { label: "variance", answer: 1.19 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean from frequency table",
                statement: "$\\bar{x}=\\frac{\\sum fx}{\\sum f}$.",
              },
              {
                kind: "formula",
                name: "Variance from frequency table",
                statement:
                  "$\\text{Var}(X)=\\frac{\\sum fx^2}{\\sum f}-\\bar{x}^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\sum fx=0(2)+1(5)+2(8)+3(3)+4(2)=38$.",
                working: "\\sum fx=38",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$\\bar{x}=\\frac{38}{20}=1.9$ goals.",
                working: "\\bar{x}=1.9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$\\sum fx^2=0+5+32+27+32=96$, so $\\frac{96}{20}=4.8$.",
                working: "\\frac{\\sum fx^2}{n}=4.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$\\text{Var}=4.8-1.9^2=4.8-3.61=1.19$.",
                working: "\\text{Var}=1.19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean $=1.9$ goals, variance $=1.19$ goals$^2$",
            commonErrors: [
              "Using $\\sum f$ instead of $\\sum fx$ for the mean.",
              "Forgetting to square $\\bar{x}$ when subtracting, or subtracting $\\bar{x}$ instead of $\\bar{x}^2$.",
            ],
          },
        },
      ],
    },
    {
      id: "edias-maths-u4-probability",
      title: "Probability rules and conditional probability",
      skill:
        "Apply the addition and multiplication rules, use Venn diagrams and compute conditional probabilities.",
      lesson: {
        sections: [
          {
            heading: "Addition and multiplication rules",
            body: "For any two events: $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$. For independent events $P(A\\cap B)=P(A)P(B)$. For conditional probability $P(A|B)=\\frac{P(A\\cap B)}{P(B)}$, which rearranges to $P(A\\cap B)=P(A|B)P(B)$ — the multiplication rule.",
          },
          {
            heading: "Tree diagrams",
            body: "For sequential events, multiply along branches and add across outcomes. Conditional probabilities go on the second set of branches. Check that the final probabilities sum to $1$.",
          },
          {
            heading: "Venn diagrams",
            body: "Two-set Venn diagrams show $A$, $B$ and $A\\cap B$ inside the universal set. Fill in known regions from the outside in: start with $P(A\\cap B)$, then $P(A\\cap B')$ and $P(A'\\cap B)$, then the outside.",
            figure: {
              kind: "geometry",
              view: { x: [-3.2, 3.2], y: [-3.2, 3.2] },
              grid: false,
              axes: false,
              elements: [
                { t: "circle", center: [-0.9, 0], r: 1.7, label: "$A$" },
                { t: "circle", center: [0.9, 0], r: 1.7, label: "$B$" },
                { t: "label", at: [-1.6, 0.6], text: "$24$", anchor: "middle" },
                { t: "label", at: [0, 0], text: "$16$", anchor: "middle" },
                { t: "label", at: [1.6, 0.6], text: "$20$", anchor: "middle" },
                {
                  t: "label",
                  at: [0, -2.5],
                  text: "$20$ (neither)",
                  anchor: "middle",
                },
              ],
              caption:
                "Region counts out of $80$ students: $A$ only $24$, $A\\cap B$ $16$, $B$ only $20$, neither $20$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Addition rule",
            statement: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$",
          },
          {
            name: "Multiplication rule",
            statement: "$P(A\\cap B)=P(A|B)P(B)$",
          },
          {
            name: "Conditional probability",
            statement: "$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$",
          },
        ],
        workedExample: {
          problem:
            "In a class, $P(\\text{art})=0.4$, $P(\\text{music})=0.3$ and $P(\\text{both})=0.1$. Find $P(\\text{art}|\\text{music})$.",
          solution:
            "$P(A|M)=\\frac{P(A\\cap M)}{P(M)}=\\frac{0.1}{0.3}=\\frac13$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Region probabilities",
                columns: ["Region", "Probability"],
                rows: [
                  ["Art only", "$0.3$"],
                  ["Music only", "$0.2$"],
                  ["Both", "$0.1$"],
                  ["Neither", "$0.4$"],
                ],
                strongRows: [2],
              },
            ],
            caption:
              "$P(A\\cap M)=0.1$ is the 'both' region; $P(M)=0.2+0.1=0.3$ is the whole music region.",
          },
        },
      },
      questions: [
        {
          id: "edias-maths-u4-prob-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Events $A$ and $B$ are independent with $P(A)=0.5$ and $P(B)=0.4$. What is $P(A\\cap B)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.9$" },
              { id: "b", text: "$0.2$" },
              { id: "c", text: "$0.1$" },
              { id: "d", text: "$0.45$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\cap B)=P(A)P(B)$.",
              },
            ],
            steps: [
              {
                reasoning: "$P(A\\cap B)=0.5\\times0.4=0.2$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $0.2$",
            commonErrors: [
              "Adding probabilities instead of multiplying for independent events.",
            ],
          },
        },
        {
          id: "edias-maths-u4-prob-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A bag contains $5$ red and $3$ blue counters. Two counters are drawn at random without replacement. Find the probability that both are red.",
          response: {
            type: "numeric",
            parts: [
              { label: "probability", answer: 0.35714, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Multiplication rule",
                statement: "$P(A\\cap B)=P(A)P(B|A)$ for dependent events.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First red: $\\frac{5}{8}$; then second red from $7$ remaining: $\\frac{4}{7}$.",
                working: "\\frac57\\times\\frac47",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "\\frac{20}{56}=\\frac{5}{14}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{5}{14}\\approx0.357",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{5}{14}\\approx0.357$",
            commonErrors: [
              "Using $\\frac{5}{8}\\times\\frac{5}{8}$ (with replacement).",
              "Numerator/denominator mismatch.",
            ],
            examinerNote: "Accept $0.357$; exact $\\frac{5}{14}$ preferred.",
          },
        },
        {
          id: "edias-maths-u4-prob-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In a school, $40\\%$ of students play football, $30\\%$ play cricket and $10\\%$ play both. A student is chosen at random.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement: "$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the required probability: football given cricket, $P(F|C)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use $P(F\\cap C)=0.1$ (the 'both' group) and $P(C)=0.3$.",
                working: "P(F\\cap C)=0.1,\\ P(C)=0.3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the conditional probability formula.",
                working: "P(F|C)=\\frac{0.1}{0.3}=\\frac13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the probability and interpret it.",
                working: "P(F|C)=\\frac13\\approx0.333",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P(F|C)=\\frac13\\approx0.333$",
            commonErrors: [
              "Dividing by $P(F)$ instead of $P(C)$.",
              "Using $P(F\\cap C)$ alone as the answer.",
            ],
          },
        },
        {
          id: "edias-maths-u4-prob-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A factory produces components on two machines. Machine A produces $60\\%$ of output with $2\\%$ defective; Machine B produces $40\\%$ with $5\\%$ defective.",
          parts: [
            {
              label: "a",
              prompt: "Draw a tree diagram for the process.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that a randomly chosen component is defective.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Given that a component is defective, find the probability it came from Machine A.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tree diagram",
                statement: "Multiply along branches, add across outcomes.",
              },
              {
                kind: "formula",
                name: "Conditional probability / Bayes",
                statement: "$P(A|D)=\\frac{P(D|A)P(A)}{P(D)}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "First branches: A $0.6$, B $0.4$; second branches: defective $0.02$/$0.05$, good $0.98$/$0.95$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete the tree with all four outcomes.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Defective paths: $0.6\\times0.02=0.012$ and $0.4\\times0.05=0.02$.",
                working: "0.012+0.02",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "P(D)=0.032",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the probability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Apply Bayes: $P(A|D)=\\frac{0.012}{0.032}$.",
                working: "\\frac{0.012}{0.032}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Simplify.",
                working: "=\\frac{12}{32}=\\frac38=0.375",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the probability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Interpret: although A makes most components, B contributes more defectives proportionally.",
                marks: 1,
                markCode: "R",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) tree with A/B then defective/good (b) $P(D)=0.032$ (c) $P(A|D)=\\frac38=0.375$",
            commonErrors: [
              "Forgetting to multiply along branches.",
              "Using $P(A)$ instead of $P(D)$ in the denominator of Bayes.",
              "Rounding intermediate probabilities.",
            ],
            examinerNote:
              "Accept $0.375$ or $\\frac38$; the tree in (a) can be described in words if not drawn.",
          },
        },
        {
          id: "edias-maths-u4-prob-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The Venn diagram shows $80$ students split by whether they study art ($A$) or music ($B$). A student is chosen at random. Find the probability that the student studies music given that they study art.",
          figure: {
            kind: "geometry",
            view: { x: [-3.2, 3.2], y: [-3.2, 3.2] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [-0.9, 0], r: 1.7, label: "$A$" },
              { t: "circle", center: [0.9, 0], r: 1.7, label: "$B$" },
              { t: "label", at: [-1.6, 0.6], text: "$24$", anchor: "middle" },
              { t: "label", at: [0, 0], text: "$16$", anchor: "middle" },
              { t: "label", at: [1.6, 0.6], text: "$20$", anchor: "middle" },
              { t: "label", at: [0, -2.5], text: "$20$", anchor: "middle" },
            ],
            caption: "Region counts out of $80$ students.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "P(music | art)", answer: 0.4, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$P(B|A)=\\frac{P(A\\cap B)}{P(A)}$; from the diagram $P(A\\cap B)=\\frac{16}{80}$ and $P(A)=\\frac{24+16}{80}=\\frac{40}{80}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the regions: $A\\cap B=16$, $A$ only $=24$, so $P(A)=\\frac{40}{80}=0.5$.",
                working: "P(A)=\\frac{40}{80}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply conditional probability.",
                working: "P(B|A)=\\frac{16/80}{40/80}=\\frac{16}{40}=\\frac25",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the probability.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P(B|A)=\\frac25=0.4$",
            commonErrors: [
              "Dividing by $P(B)$ instead of $P(A)$ — the condition is 'given art'.",
              "Using $16$ alone as the answer without dividing by the size of $A$.",
            ],
            examinerNote: "Accept $0.4$ or $\\frac25$.",
          },
        },
        {
          id: "edias-maths-u4-prob-q6",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the output of two machines and their defective rates. A component is chosen at random and found to be defective. Find the probability that it was made by Machine A.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Machine output",
                columns: [
                  "Machine",
                  "Proportion of output",
                  "Proportion defective",
                ],
                rows: [
                  ["A", "$0.6$", "$0.02$"],
                  ["B", "$0.4$", "$0.05$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "P(A | defective)", answer: 0.375, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bayes' theorem",
                statement:
                  "$P(A|D)=\\frac{P(D|A)P(A)}{P(D)}$ where $P(D)=P(D|A)P(A)+P(D|B)P(B)$.",
              },
            ],
            steps: [
              {
                reasoning: "Defective contribution from each machine.",
                working:
                  "P(D\\cap A)=0.6\\times0.02=0.012;\\ P(D\\cap B)=0.4\\times0.05=0.02",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total probability of defective.",
                working: "P(D)=0.012+0.02=0.032",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply Bayes.",
                working: "P(A|D)=\\frac{0.012}{0.032}=\\frac{12}{32}=\\frac38",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the probability.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P(A|D)=\\frac38=0.375$",
            commonErrors: [
              "Answering $P(D|A)=0.02$ — that is not conditioned on the component being defective.",
              "Using $0.6$ as the denominator instead of $P(D)=0.032$.",
            ],
          },
        },
      ],
    },
  ],
};
