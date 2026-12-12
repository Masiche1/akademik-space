import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "satm-u3-lesson-3-3",
  code: "3-3",
  title: "Probability",
  goal: "I CAN calculate probabilities of events.",
  standards: ["SAT M 3.x"],
  vocabulary: [
    { term: "Probability", definition: "Likelihood of event — $0$ to $1$." },
    { term: "Sample space", definition: "All possible outcomes." },
    { term: "Favorable outcomes", definition: "Outcomes matching the event." },
    {
      term: "Independent events",
      definition: "One doesn't affect other — multiply probabilities.",
    },
    {
      term: "Mutually exclusive",
      definition: "Can't happen together — add probabilities.",
    },
    {
      term: "Conditional",
      definition: "Probability given another event occurred.",
    },
  ],
  concepts: [
    {
      id: "satm-u3-probability",
      title: "Probability",
      skill: "Calculate probabilities of simple and compound events.",
      lesson: {
        sections: [
          {
            heading: "Basic probability",
            body: "$P(E) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$ — assumes equally likely outcomes. Range: 0 (impossible) to 1 (certain). Example: rolling a 3 on die = $1/6$; rolling even = $3/6 = 1/2$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Sums when rolling two dice",
                  columns: [
                    "Sum",
                    "2",
                    "3",
                    "4",
                    "5",
                    "6",
                    "7",
                    "8",
                    "9",
                    "10",
                    "11",
                    "12",
                  ],
                  rows: [
                    [
                      "Ways",
                      "1",
                      "2",
                      "3",
                      "4",
                      "5",
                      "6",
                      "5",
                      "4",
                      "3",
                      "2",
                      "1",
                    ],
                  ],
                },
              ],
              caption:
                "There are $36$ equally likely outcomes; the counts are symmetric about $7$.",
            },
          },
          {
            heading: "Compound events",
            body: "**Independent** (with replacement, separate trials): multiply — $P(A \\text{ and } B) = P(A) \\times P(B)$. **Mutually exclusive** (can't both happen): add — $P(A \\text{ or } B) = P(A) + P(B)$. **Dependent**: conditional — $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$. Identify the relationship first.",
          },
        ],
        keyFormulas: [
          {
            name: "Basic",
            statement: "$P(E) = \\frac{\\text{favorable}}{\\text{total}}$",
          },
          {
            name: "Independent",
            statement: "$P(A \\cap B) = P(A) \\times P(B)$",
          },
        ],
        workedExample: {
          problem: "Flip a coin twice. Probability of heads both times?",
          solution:
            "Independent events: $P(H) = 1/2$ each flip. $P(HH) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Outcomes of two flips",
                columns: ["Outcome", "HH", "HT", "TH", "TT"],
                rows: [
                  [
                    "Probability",
                    "$\\frac14$",
                    "$\\frac14$",
                    "$\\frac14$",
                    "$\\frac14$",
                  ],
                ],
                strongRows: [0],
              },
            ],
            caption: "Only $HH$ is favorable: $P = \\frac14$.",
          },
        },
      },
      questions: [
        {
          id: "satm-u3-probability-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Probability ranges from ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "-1 to 1",
              },
              {
                id: "b",
                text: "0 to 1",
              },
              {
                id: "c",
                text: "0 to 100",
              },
              {
                id: "d",
                text: "1 to infinity",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability range",
                statement: "0=impossible, 1=certain.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Probability is always between 0 (impossible) and 1 (certain) — never negative, never exceeds 1.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0 to 1",
            commonErrors: ["Using percentages or negative values."],
          },
        },
        {
          id: "satm-u3-probability-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Rolling two dice, P(sum = 7) is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$1/36$",
              },
              {
                id: "b",
                text: "$6/36 = 1/6$",
              },
              {
                id: "c",
                text: "$1/12$",
              },
              {
                id: "d",
                text: "$7/36$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count favorable",
                statement: "6 ways to sum 7.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ways to get 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 ways out of 36 → $6/36 = 1/6$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1/6$",
            commonErrors: [
              "Counting only one ordering — dice are distinguishable.",
            ],
          },
        },
        {
          id: "satm-u3-probability-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Draw a card, replace it, draw again. P(both hearts) from standard 52-card deck?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "P",
                answer: 0.0625,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Independent multiply",
                statement: "$13/52 \\times 13/52$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "P(heart) = $13/52 = 1/4$ each draw; independent (replacement): $(1/4)(1/4) = 1/16 = 0.0625$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: 0.0625.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "0.0625",
            commonErrors: ["Using without-replacement probability."],
          },
        },
        {
          id: "satm-u3-probability-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain the difference between independent and mutually exclusive events, with examples.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Event relationships",
                statement: "Multiply vs add.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Independent: one doesn't affect other — P(A and B) = P(A)×P(B) (coin flips, dice rolls with replacement); Mutually exclusive: can't both happen — P(A or B) = P(A)+P(B) (rolling 3 OR 5 on one die).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Key distinction: independent asks 'AND' (both can happen, probabilities multiply); mutually exclusive asks 'OR' (can't both happen, probabilities add).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Tricky: mutually exclusive events are DEPENDENT (if A happens, B can't) — they have P(A and B) = 0.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Independent=multiply (AND); exclusive=add (OR)",
            commonErrors: ["Confusing the two relationships."],
          },
        },
        {
          id: "satm-u3-probability-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The two-way table shows 30 students cross-classified by gender and whether they prefer math. If a student is chosen at random from the boys, what is the probability the student prefers math?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Students by gender and math preference",
                columns: ["", "Prefers math", "Does not prefer math", "Total"],
                rows: [
                  ["Boys", "$10$", "$4$", "$14$"],
                  ["Girls", "$6$", "$10$", "$16$"],
                  ["Total", "$16$", "$14$", "$30$"],
                ],
                strongRows: [2],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "P", answer: 0.714, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Conditional probability",
                statement: "Restrict to boys: $\\frac{10}{14}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Given the student is a boy, the sample space shrinks to the boys row: $10$ prefer math out of $14$ boys.",
                working: "P = \\frac{10}{14}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{10}{14} = \\frac{5}{7} \\approx 0.714$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\frac{5}{7} \\approx 0.714$",
            commonErrors: [
              "Using $\\frac{10}{30}$ (all students) instead of conditioning on boys.",
            ],
          },
        },
        {
          id: "satm-u3-probability-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Using the dice-sum table, what is the probability that the sum of two dice is $10$ or greater?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sums when rolling two dice",
                columns: ["Sum", "10", "11", "12"],
                rows: [["Ways", "$3$", "$2$", "$1$"]],
              },
            ],
            caption:
              "Sums $10, 11, 12$ have $3+2+1=6$ favorable outcomes out of $36$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{12}$" },
              { id: "b", text: "$\\frac{1}{6}$" },
              { id: "c", text: "$\\frac{1}{4}$" },
              { id: "d", text: "$\\frac{1}{3}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count favorable outcomes",
                statement: "$3 + 2 + 1 = 6$ ways out of $36$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the table, sums $10, 11, 12$ have $3, 2, 1$ ways respectively: $6/36 = 1/6$.",
                working: "\\frac{6}{36}=\\frac16",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $\\frac{1}{6}$",
            commonErrors: [
              "Counting only the sum $10$ and forgetting $11$ and $12$.",
            ],
          },
        },
      ],
    },
  ],
};
