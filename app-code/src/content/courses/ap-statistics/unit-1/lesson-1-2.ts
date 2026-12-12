import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "apst-u1-lesson-1-2",
  code: "1-2",
  title: "Comparing Distributions",
  goal: "I CAN compare groups and interpret associations between variables.",
  standards: ["STAT-2"],
  vocabulary: [
    {
      term: "Back-to-back stem plot",
      definition:
        "Displays two distributions sharing a central axis for direct comparison.",
    },
    {
      term: "Side-by-side boxplot",
      definition:
        "Compares medians, spreads, and outliers across groups at a glance.",
    },
    {
      term: "Association",
      definition:
        "A relationship between two quantitative variables, seen in scatterplots.",
    },
    {
      term: "Positive association",
      definition: "Both variables increase together.",
    },
    {
      term: "Lurking variable",
      definition:
        "An unmeasured variable that may explain an observed association.",
    },
  ],
  concepts: [
    {
      id: "apst-u1-comparing-groups",
      title: "Comparing groups",
      skill: "Compare distributions and reason about association vs causation.",
      lesson: {
        sections: [
          {
            heading: "Comparative displays",
            body: "Back-to-back stem plots and side-by-side boxplots put two groups on the same scale so you compare shape, center, and spread directly. Compare medians for skewed data, means for roughly symmetric data.",
            figure: {
              kind: "geometry",
              view: { x: [0, 32], y: [-0.5, 2.2] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "line",
                  through: [
                    [0, 0],
                    [32, 0],
                  ],
                },
                { t: "segment", from: [6, 0.55], to: [11, 0.55] },
                { t: "segment", from: [15, 0.55], to: [21, 0.55] },
                {
                  t: "polygon",
                  points: [
                    [11, 0.4],
                    [15, 0.4],
                    [15, 0.7],
                    [11, 0.7],
                  ],
                },
                { t: "segment", from: [13, 0.4], to: [13, 0.7] },
                { t: "segment", from: [6, 0.45], to: [6, 0.65] },
                { t: "segment", from: [21, 0.45], to: [21, 0.65] },
                { t: "segment", from: [12, 1.15], to: [17, 1.15] },
                { t: "segment", from: [19, 1.15], to: [28, 1.15] },
                {
                  t: "polygon",
                  points: [
                    [17, 1.0],
                    [19, 1.0],
                    [19, 1.3],
                    [17, 1.3],
                  ],
                },
                { t: "segment", from: [24, 1.0], to: [24, 1.3] },
                { t: "segment", from: [12, 1.05], to: [12, 1.25] },
                { t: "segment", from: [28, 1.05], to: [28, 1.25] },
                {
                  t: "label",
                  at: [15, -0.35],
                  text: "Group A",
                  offset: [0, 0],
                },
                {
                  t: "label",
                  at: [24, -0.35],
                  text: "Group B",
                  offset: [0, 0],
                },
              ],
              caption:
                "Side-by-side boxplots: Group B sits higher (median $24 > 13$) but its box is wider (more spread).",
            },
          },
          {
            heading: "Association and causation",
            body: "Scatterplots reveal association — positive, negative, or none. But **association does not imply causation**: a lurking variable (like ice cream sales and drowning both rising in summer) can drive the relationship. Only well-designed experiments support causal claims.",
            figure: {
              kind: "graph",
              x: [0, 10],
              y: [0, 10],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 1.5],
                    [2, 2.5],
                    [3, 3],
                    [4, 4.5],
                    [5, 5],
                    [6, 6],
                    [7, 7],
                    [8, 7.5],
                    [9, 8.5],
                  ],
                  label: "positive association",
                },
              ],
              caption:
                "Both variables rise together — but this pattern alone cannot prove one causes the other.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "IQR comparison",
            statement:
              "Compare spread via IQR, not range, when outliers present",
          },
          {
            name: "Causation rule",
            statement:
              "Association $\\ne$ causation without a controlled experiment",
          },
        ],
        workedExample: {
          problem:
            "Group A median $= 20$, IQR $= 5$; Group B median $= 28$, IQR $= 12$. Compare.",
          solution:
            "Group B has a higher typical value (median $28 > 20$) but is more variable (IQR $12 > 5$). Center and spread tell different stories.",
          figure: {
            kind: "geometry",
            view: { x: [10, 44], y: [-0.5, 2.2] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "line",
                through: [
                  [10, 0],
                  [44, 0],
                ],
              },
              { t: "segment", from: [14, 0.55], to: [17.5, 0.55] },
              { t: "segment", from: [22.5, 0.55], to: [26, 0.55] },
              {
                t: "polygon",
                points: [
                  [17.5, 0.4],
                  [22.5, 0.4],
                  [22.5, 0.7],
                  [17.5, 0.7],
                ],
              },
              { t: "segment", from: [20, 0.4], to: [20, 0.7] },
              { t: "segment", from: [16, 1.15], to: [22, 1.15] },
              { t: "segment", from: [34, 1.15], to: [40, 1.15] },
              {
                t: "polygon",
                points: [
                  [22, 1.0],
                  [34, 1.0],
                  [34, 1.3],
                  [22, 1.3],
                ],
              },
              { t: "segment", from: [28, 1.0], to: [28, 1.3] },
              { t: "segment", from: [16, 1.05], to: [16, 1.25] },
              { t: "segment", from: [40, 1.05], to: [40, 1.25] },
              {
                t: "label",
                at: [20, -0.35],
                text: "A (med $20$, IQR $5$)",
                offset: [0, 0],
              },
              {
                t: "label",
                at: [28, -0.35],
                text: "B (med $28$, IQR $12$)",
                offset: [0, 0],
              },
            ],
            caption:
              "Group B's box is twice as wide — higher center but much more variable.",
          },
        },
      },
      questions: [
        {
          id: "apst-u1-comparing-groups-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A scatterplot shows points rising from lower-left to upper-right. The association is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "negative",
              },
              {
                id: "b",
                text: "positive",
              },
              {
                id: "c",
                text: "none",
              },
              {
                id: "d",
                text: "causal",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Association direction",
                statement: "Both variables increase together.",
              },
            ],
            steps: [
              {
                reasoning: "Upward trend = positive association.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Positive",
            commonErrors: [
              "Saying 'causal' — association alone never proves causation.",
            ],
          },
        },
        {
          id: "apst-u1-comparing-groups-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Ice cream sales and drowning deaths are positively associated. The best explanation is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Ice cream causes drowning",
              },
              {
                id: "b",
                text: "A lurking variable — hot weather",
              },
              {
                id: "c",
                text: "No relationship exists",
              },
              {
                id: "d",
                text: "Random chance only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Lurking variable",
                statement: "A third variable drives both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hot weather increases both ice cream sales and swimming (hence drowning) — classic lurking variable.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(b) Lurking variable",
            commonErrors: [
              "Claiming causation from observational association.",
            ],
          },
        },
        {
          id: "apst-u1-comparing-groups-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Group A: median $15$, IQR $4$. Group B: median $15$, IQR $9$. Which group is more variable? Answer 1 for A, 2 for B.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Group",
                answer: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "IQR as spread",
                statement: "Larger IQR = more spread.",
              },
            ],
            steps: [
              {
                reasoning:
                  "IQR $9 > 4$, so Group B is more variable despite equal medians.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: Group B.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Group B",
            commonErrors: [
              "Comparing medians instead of IQRs for variability.",
            ],
          },
        },
        {
          id: "apst-u1-comparing-groups-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two classes take the same test. Class A: mean $78$, SD $4$. Class B: mean $80$, SD $10$. Compare the distributions and explain which class had more consistent scores.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "SD as consistency",
                statement: "Smaller SD = more consistent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Class B has a slightly higher mean ($80 > 78$) but much larger spread.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Class A's SD of $4$ vs B's $10$ means A's scores cluster tightly — more consistent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher average does not mean more consistent; spread matters separately.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "B higher mean; A more consistent",
            commonErrors: [
              "Equating higher mean with better overall performance.",
            ],
          },
        },
        {
          id: "apst-u1-comparing-groups-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The scatterplot shows daily temperature vs. hot chocolate sales for a café over 10 days. What is the direction of the association?",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [1, 8],
                  [2, 7],
                  [3, 6.5],
                  [4, 5],
                  [5, 5.5],
                  [6, 4],
                  [7, 3],
                  [8, 2.5],
                  [9, 2],
                  [10, 1],
                ],
                label: "temp vs. sales",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive — both increase together" },
              { id: "b", text: "Negative — as temperature rises, sales fall" },
              { id: "c", text: "No association" },
              { id: "d", text: "Causal — cold weather causes sales" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Association direction",
                statement: "Points fall from upper-left to lower-right.",
              },
            ],
            steps: [
              {
                reasoning:
                  "As temperature (x) increases, sales (y) decrease — a negative association. It is still not proof of causation.",
                working: "negative",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Negative association",
            commonErrors: ["Reading the axes backwards or calling it causal."],
          },
        },
        {
          id: "apst-u1-comparing-groups-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A study finds that students who play more video games tend to have lower GPAs. Which conclusion is justified by this observational association alone?",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [1, 8.5],
                  [2, 8],
                  [3, 7],
                  [4, 6.5],
                  [5, 6],
                  [6, 5.5],
                  [7, 5],
                  [8, 4.5],
                  [9, 4],
                  [10, 3.5],
                ],
                label: "games vs. GPA",
              },
            ],
            caption: "Observational data — no random assignment was used.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Video games cause lower GPAs" },
              { id: "b", text: "Lower GPA causes more gaming" },
              {
                id: "c",
                text: "There is a negative association; causation cannot be determined without an experiment",
              },
              { id: "d", text: "The variables are unrelated" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Association vs causation",
                statement:
                  "Observational association alone cannot establish cause.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure shows a negative association, but lurking variables (e.g., time management) or reverse causation could explain it — only a randomized experiment could support a causal claim.",
                working: "association, not causation",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Negative association; causation undetermined",
            commonErrors: [
              "Choosing (a) — confuses association with causation.",
            ],
          },
        },
      ],
    },
  ],
};
