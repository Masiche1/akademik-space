import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "stats-u3-lesson-3-3",
  code: "3-3",
  title: "Statistical Literacy",
  goal: "I CAN critically evaluate statistical claims and studies.",
  standards: [
    "S-ID.A.1",
    "S-ID.A.2",
    "S-ID.A.3",
    "S-ID.A.4",
    "S-ID.B.5",
    "S-ID.B.6",
  ],
  vocabulary: [
    { term: "Correlation", definition: "Relationship between variables." },
    { term: "Causation", definition: "One causes another." },
    { term: "Confounding", definition: "Hidden third variable." },
    { term: "Statistical significance", definition: "Unlikely by chance." },
    { term: "Misleading graph", definition: "Distorted display." },
  ],
  concepts: [
    {
      id: "stats-u3-statistical-literacy",
      title: "Statistical literacy",
      skill: "Critically evaluate statistical claims.",
      lesson: {
        sections: [
          {
            heading: "Correlation vs causation",
            body: "Correlation shows association, not causation. Ice cream sales correlate with drowning — both driven by summer heat (confounding variable). Causation requires controlled experiments or strong evidence.",
            figure: {
              kind: "graph",
              x: [0, 10],
              y: [0, 10],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2],
                    [2, 3],
                    [3, 2.5],
                    [4, 5],
                    [5, 4.5],
                    [6, 7],
                    [7, 6.5],
                    [8, 9],
                    [9, 8],
                  ],
                  label: "positive association",
                },
              ],
              caption:
                "Points trend upward together, but association alone does not prove one variable causes the other.",
            },
          },
          {
            heading: "Evaluating claims",
            body: "Check: sample size, randomization, bias, confounding variables, and how data is displayed. Misleading graphs (truncated axes, cherry-picked ranges) distort perception. Statistical significance doesn't mean practical importance.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Checklist for evaluating a statistical claim",
                  columns: ["Question", "Why it matters"],
                  rows: [
                    ["How large is the sample?", "Small samples are unstable"],
                    ["Was selection random?", "Bias skews results"],
                    ["Are there confounders?", "Hidden variables mislead"],
                    ["Are axes truncated?", "Exaggerates differences"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          { name: "Correlation", statement: "Association." },
          { name: "Causation", statement: "Cause." },
          { name: "Confounding", statement: "Third variable." },
          { name: "Significance", statement: "Not by chance." },
        ],
        workedExample: {
          problem:
            "A study claims coffee causes heart disease because coffee drinkers have higher rates. What's a confounding variable?",
          solution:
            "Stress or smoking — people who drink coffee may also smoke more or have higher-stress jobs, which could cause heart disease instead.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Possible confounders",
                columns: [
                  "Variable",
                  "Link to coffee",
                  "Link to heart disease",
                ],
                rows: [
                  [
                    "Smoking",
                    "Smokers drink more coffee",
                    "Smoking damages heart",
                  ],
                  [
                    "Stress",
                    "Stressed people drink more coffee",
                    "Stress raises heart risk",
                  ],
                  [
                    "Age",
                    "Older people drink more coffee",
                    "Age raises heart risk",
                  ],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "stats-u3-statistical-literacy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Correlation between two variables means ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "one causes the other",
              },
              {
                id: "b",
                text: "they are associated",
              },
              {
                id: "c",
                text: "they are identical",
              },
              {
                id: "d",
                text: "no relationship",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation",
                statement: "Association, not causation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Correlation means two variables are associated — it does NOT prove causation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** they are associated",
            commonErrors: ["Assuming correlation = causation."],
          },
        },
        {
          id: "stats-u3-statistical-literacy-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A confounding variable is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the main variable",
              },
              {
                id: "b",
                text: "a hidden third variable affecting both",
              },
              {
                id: "c",
                text: "a random error",
              },
              {
                id: "d",
                text: "the outcome",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Confounding",
                statement: "Hidden variable affects both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A confounding variable is a third variable that affects both the independent and dependent variables, creating a spurious association.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** a hidden third variable affecting both",
            commonErrors: ["Thinking it's the outcome."],
          },
        },
        {
          id: "stats-u3-statistical-literacy-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Statistical significance means the result is ___.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Meaning",
                answer: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Significance",
                statement: "Unlikely by chance.",
              },
            ],
            steps: [
              {
                reasoning: "1 (unimodal answer: unlikely by chance).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$",
            commonErrors: ["Thinking it means important."],
          },
        },
        {
          id: "stats-u3-statistical-literacy-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why 'statistically significant' doesn't necessarily mean 'practically important', with an example.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Significance",
                statement: "Not by chance.",
              },
              {
                kind: "skill",
                name: "Practical",
                statement: "Real-world impact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With huge sample sizes, tiny differences become statistically significant but have no real-world impact. Example: a drug might reduce symptoms by 0.01% — statistically significant with 1 million patients but clinically meaningless.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains the distinction with example.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Significant ≠ important; effect size matters.**",
            commonErrors: ["Treating significance as importance."],
          },
        },
        {
          id: "stats-u3-statistical-literacy-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph claims 'Dramatic increase in sales!' but the y-axis starts at 98 instead of 0. Sales went from 100 to 102. Why is this graph misleading?",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [97, 103],
            series: [
              {
                kind: "points",
                points: [
                  [2, 100],
                  [8, 102],
                ],
                label: "sales",
              },
            ],
            points: [
              { at: [2, 100], label: "100", labelOffset: [0, -0.8] },
              { at: [8, 102], label: "102", labelOffset: [0, 0.6] },
            ],
            caption: "Truncated axis makes a 2% rise look enormous.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The data is wrong" },
              {
                id: "b",
                text: "The truncated y-axis exaggerates a tiny change",
              },
              { id: "c", text: "There are too few points" },
              { id: "d", text: "The x-axis is missing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Misleading graph",
                statement: "Truncated axes distort visual perception.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Starting the y-axis at 98 makes the 100→102 change fill most of the chart height, exaggerating a small real increase.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** The truncated y-axis exaggerates a tiny change",
            commonErrors: ["Not noticing the axis range."],
          },
        },
        {
          id: "stats-u3-statistical-literacy-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The scatterplot shows ice cream sales (x) and drowning incidents (y) rising together through the summer months. Which is the best explanation for the association?",
          figure: {
            kind: "graph",
            x: [1, 12],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [1, 1],
                  [3, 2],
                  [5, 4],
                  [7, 7],
                  [9, 8],
                  [11, 9],
                ],
                label: "summer months",
              },
            ],
            caption: "Both variables peak in mid-summer.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ice cream causes drowning" },
              {
                id: "b",
                text: "A confounding variable — hot weather — drives both",
              },
              { id: "c", text: "The data must be fake" },
              { id: "d", text: "Drowning causes ice cream sales" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Confounding",
                statement: "A third variable can create spurious correlation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hot weather increases both ice cream sales and swimming (hence drowning). The association is real but the causal story is confounded.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** A confounding variable — hot weather — drives both",
            commonErrors: ["Assuming correlation proves causation."],
          },
        },
      ],
    },
  ],
};
