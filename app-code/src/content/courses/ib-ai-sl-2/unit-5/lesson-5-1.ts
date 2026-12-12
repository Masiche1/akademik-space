import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "aisl-u5-lesson-5-1",
  code: "5-1",
  title: "Probability Concepts",
  goal: "I CAN find and interpret probabilities from theory and experiment, and use Venn diagrams, tree diagrams and conditional probability.",
  standards: ["SL 4.5", "SL 4.6"],
  vocabulary: [
    {
      term: "Sample space",
      definition: "The set of all possible outcomes of an experiment.",
    },
    {
      term: "Relative frequency",
      definition:
        "The fraction of trials in which an event occurred; an experimental estimate of its probability.",
    },
    {
      term: "Mutually exclusive events",
      definition:
        "Events that cannot occur together: $\\mathrm{P}(A\\cap B)=0$.",
    },
    {
      term: "Independent events",
      definition:
        "Events for which $\\mathrm{P}(A\\cap B)=\\mathrm{P}(A)\\,\\mathrm{P}(B)$, equivalently $\\mathrm{P}(A\\mid B)=\\mathrm{P}(A)$.",
    },
    {
      term: "Conditional probability",
      definition:
        "$\\mathrm{P}(A\\mid B)=\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$, the probability of $A$ given that $B$ has occurred.",
    },
    {
      term: "Complement",
      definition:
        "The event $A'$ that $A$ does not occur: $\\mathrm{P}(A')=1-\\mathrm{P}(A)$.",
    },
  ],
  concepts: [
    {
      id: "aisl-u5-probability-basics",
      title: "Theoretical and experimental probability",
      skill:
        "Calculate theoretical probabilities, relative frequencies and expected numbers of occurrences.",
      lesson: {
        sections: [
          {
            heading: "Theoretical and experimental probability",
            body: "For equally likely outcomes, $\\mathrm{P}(A)=\\dfrac{n(A)}{n(U)}$. The complement rule gives $\\mathrm{P}(A')=1-\\mathrm{P}(A)$. An experiment gives a **relative frequency** $\\dfrac{\\text{number of successes}}{\\text{number of trials}}$, which estimates the probability and tends to the theoretical value as the number of trials increases.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Sample space of one die roll",
                  columns: [
                    "Outcome",
                    "$1$",
                    "$2$",
                    "$3$",
                    "$4$",
                    "$5$",
                    "$6$",
                  ],
                  rows: [
                    [
                      "Probability",
                      "$\\frac16$",
                      "$\\frac16$",
                      "$\\frac16$",
                      "$\\frac16$",
                      "$\\frac16$",
                      "$\\frac16$",
                    ],
                  ],
                },
              ],
              caption:
                "Six equally likely outcomes — each has probability $\\frac16$.",
            },
          },
          {
            heading: "Expected occurrences",
            body: "If an event has probability $p$ in each trial, the expected number of occurrences in $n$ trials is $np$. This is an average over many repetitions, not a guaranteed outcome. When sampling **without replacement**, the probabilities change after each draw.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Expected occurrences for $p = 0.04$",
                  columns: ["Trials $n$", "Expected $np$"],
                  rows: [
                    ["$1000$", "$40$"],
                    ["$2500$", "$100$"],
                    ["$5000$", "$200$"],
                  ],
                },
              ],
              caption:
                "Expected count grows linearly with the number of trials.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Probability of an event",
            statement: "$\\mathrm{P}(A)=\\dfrac{n(A)}{n(U)}$",
          },
          {
            name: "Expected occurrences",
            statement: "$np$ for $n$ trials with success probability $p$",
          },
        ],
        workedExample: {
          problem:
            "The probability that a component is faulty is $0.04$. How many faulty components are expected in a batch of 2500?",
          solution: "$2500\\times0.04=100$ faulty components are expected.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Expected faults",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Probability faulty $p$", "$0.04$"],
                  ["Batch size $n$", "$2500$"],
                  ["Expected faults $np$", "$2500 \\times 0.04 = 100$"],
                ],
              },
            ],
            caption:
              "Expected number = trials $\\times$ probability per trial.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-probability-basics-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A fair six-sided die is rolled once. Find the probability that the score is greater than 4.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac23$" },
              { id: "b", text: "$\\dfrac12$" },
              { id: "c", text: "$\\dfrac16$" },
              { id: "d", text: "$\\dfrac13$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equally likely outcomes",
                statement: "$\\mathrm{P}(A)=\\frac{n(A)}{n(U)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Scores greater than 4 are 5 and 6, so 2 of the 6 outcomes.",
                working: "\\frac26=\\frac13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac13$",
            commonErrors: [
              "Including 4 and giving $\\frac12$.",
              "Counting only the single outcome 6.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A machine produces light bulbs, and the probability that a bulb is defective is $0.03$. In a delivery of 2500 bulbs, find the expected number of defective bulbs.",
          response: {
            type: "numeric",
            parts: [{ label: "Expected defective bulbs", answer: 75 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "Expected number $=np$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the number of trials by the probability.",
                working: "2500\\times0.03",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "75 bulbs",
            commonErrors: ["Dividing by 0.03 instead of multiplying."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A spinner has red, blue and green sectors. Theory says $\\mathrm{P}(\\text{red})=0.25$. In an experiment the spinner is spun 200 times and lands on red 62 times.\n\n**(a)** Find the relative frequency of red.\n\n**(b)** Find the expected number of reds in 200 spins.\n\n**(c)** Hence find the difference between the observed and expected numbers of reds, and comment.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Relative frequency",
                answer: 0.31,
                tolerance: 0.0005,
              },
              { label: "(b) Expected number", answer: 50 },
              { label: "(c) Difference", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Relative frequency",
                statement: "$\\frac{\\text{successes}}{\\text{trials}}$",
              },
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the number of reds by the number of spins.",
                working: "\\frac{62}{200}=0.31",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply spins by the theoretical probability.",
                working: "200\\times0.25=50",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Observed minus expected.",
                working: "62-50=12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Red occurred more often than expected, but 200 trials is modest, so random variation is plausible; a larger experiment would bring the relative frequency closer to 0.25 if the spinner is fair.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 0.31 (b) 50 (c) 12 more than expected; random variation, repeat with more trials",
            commonErrors: [
              "Concluding the spinner is definitely biased from one experiment.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A bag contains 10 counters: 6 red, 3 blue and 1 green. A counter is drawn, its colour recorded, and it is replaced. This is repeated 150 times, with the following results.\n\n| Colour | Red | Blue | Green |\n|---|---|---|---|\n| Frequency | 95 | 40 | 15 |",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the probability of drawing a blue counter in one draw.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the expected number of green counters in 150 draws.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the relative frequency of red in the experiment, to 3 significant figures, and the expected number of reds.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A student says: 'We drew fewer blues than expected, so the bag must contain fewer than 3 blue counters.' Comment on this claim.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Two counters are now drawn without replacement. Find the probability that both are red.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(blue)", answer: 0.3, tolerance: 0.0005 },
              { label: "(b) Expected greens", answer: 15 },
              {
                label: "(c) Relative frequency of red",
                answer: 0.633,
                tolerance: 0.0006,
              },
              { label: "(c) Expected reds", answer: 90 },
              { label: "(e) P(both red)", answer: 0.333, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equally likely outcomes",
                statement: "$\\mathrm{P}(A)=\\frac{n(A)}{n(U)}$",
              },
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
              {
                kind: "principle",
                name: "Without replacement",
                statement:
                  "The second draw is made from 9 counters, so the probabilities change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "3 of the 10 counters are blue.",
                working: "\\frac3{10}=0.3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Green has probability $0.1$ per draw.",
                working: "150\\times0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Relative frequency and expected number of reds.",
                working: "\\frac{95}{150}=0.633,\\quad 150\\times0.6=90",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Expected blues is $150\\times0.3=45$ and 40 were observed, a difference of only 5.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This is consistent with random variation, so the claim is not justified; the true probability is known from the bag contents.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "First draw red, then red from the remaining 9 counters.",
                working: "\\frac{6}{10}\\times\\frac{5}{9}",
                marks: 2,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Simplify.",
                working: "\\frac{30}{90}=\\frac13=0.333",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.3 (b) 15 (c) 0.633 and 90 (d) the difference from 45 is small, so the claim is unjustified (e) $\\frac13=0.333$",
            commonErrors: [
              "Using $\\frac{6}{10}\\times\\frac{6}{10}$ for a draw without replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A card is chosen at random from a standard pack of 52 cards. Find the probability that the card is a heart.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{13}$" },
              { id: "b", text: "$\\frac1{52}$" },
              { id: "c", text: "$\\frac12$" },
              { id: "d", text: "$\\frac14$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equally likely outcomes",
                statement: "$\\mathrm{P}(A)=\\frac{n(A)}{n(U)}$",
              },
            ],
            steps: [
              {
                reasoning: "There are 13 hearts in a pack of 52 cards.",
                working: "\\frac{13}{52}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "\\frac{13}{52}=\\frac14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac14$",
            commonErrors: ["Counting only one heart and giving $\\frac1{52}$."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A fair six-sided die is rolled once. Find the probability that the score is not even.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac23$" },
              { id: "b", text: "$\\frac13$" },
              { id: "c", text: "$\\frac12$" },
              { id: "d", text: "$\\frac56$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement rule",
                statement: "$\\mathrm{P}(A')=1-\\mathrm{P}(A)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The even scores are 2, 4, 6, so $\\mathrm{P}(\\text{even})=\\frac36=\\frac12$.",
                working: "\\mathrm{P}(\\text{even})=\\frac36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the complement.",
                working: "1-\\frac12=\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\frac12$",
            commonErrors: [
              "Counting 1, 3, 5 as two outcomes instead of three.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a quality-control process, the probability that a component fails inspection is $0.05$. Find the expected number of failures in a batch of 400 components.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$15$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$25$" },
              { id: "d", text: "$20$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "Expected number $=np$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the number of trials by the probability.",
                working: "400\\times0.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 20",
            commonErrors: ["Dividing 400 by 0.05 instead of multiplying."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q8",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Two cards are drawn from a standard pack of 52 cards without replacement. Find the probability that both cards are aces, giving your answer to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.00305$" },
              { id: "b", text: "$0.00592$" },
              { id: "c", text: "$0.00452$" },
              { id: "d", text: "$0.00610$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Without replacement",
                statement:
                  "After the first ace is drawn, only 3 aces remain among 51 cards.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the probability of an ace on each draw.",
                working: "\\frac4{52}\\times\\frac3{51}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{12}{2652}=0.00452",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $0.00452$",
            commonErrors: [
              "Using $\\frac4{52}\\times\\frac4{52}$ as if the draw were with replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An event occurred in 22 of 80 trials. Find the relative frequency of the event.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.275$" },
              { id: "b", text: "$0.800$" },
              { id: "c", text: "$0.360$" },
              { id: "d", text: "$0.220$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Relative frequency",
                statement: "$\\frac{\\text{successes}}{\\text{trials}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the number of occurrences by the number of trials.",
                working: "\\frac{22}{80}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.275",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $0.275$",
            commonErrors: ["Dividing 80 by 22 instead of 22 by 80."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Two fair coins are tossed once. Find the probability of obtaining exactly one head.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$\\frac12$" },
              { id: "c", text: "$\\frac14$" },
              { id: "d", text: "$\\frac34$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equally likely outcomes",
                statement: "$\\mathrm{P}(A)=\\frac{n(A)}{n(U)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The sample space is $\\{HH, HT, TH, TT\\}$, and two outcomes contain exactly one head.",
                working: "HT,\\ TH",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two of the four outcomes are favourable.",
                working: "\\frac24=\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\frac12$",
            commonErrors: [
              "Counting HT and TH as a single outcome and giving $\\frac14$.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The probability that a light bulb is defective is $0.02$. A shop receives a delivery of 1500 bulbs. Find the expected number of defective bulbs in the delivery.",
          response: {
            type: "numeric",
            parts: [{ label: "Expected defective bulbs", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "Expected number $=np$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the number of bulbs by the probability of defect.",
                working: "1500\\times0.02",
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
            finalAnswer: "30 bulbs",
            commonErrors: ["Dividing by 0.02 instead of multiplying."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A spinner has four equal sectors coloured red, blue, green and yellow. Theory predicts $\\mathrm{P}(\\text{red})=0.25$. In an experiment the spinner is spun 250 times and lands on red 105 times.\n\n**(a)** Find the relative frequency of red.\n\n**(b)** Find the expected number of reds in 250 spins.\n\n**(c)** Find how many more reds were observed than expected.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Relative frequency",
                answer: 0.42,
                tolerance: 0.0005,
              },
              { label: "(b) Expected number", answer: 62.5, tolerance: 0.001 },
              { label: "(c) Difference", answer: 42.5, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Relative frequency",
                statement: "$\\frac{\\text{successes}}{\\text{trials}}$",
              },
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
            ],
            steps: [
              {
                reasoning: "Divide the number of reds by the number of spins.",
                working: "\\frac{105}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.42",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply spins by the theoretical probability.",
                working: "250\\times0.25=62.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Observed minus expected.",
                working: "105-62.5=42.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.42 (b) 62.5 (c) 42.5 more than expected",
            commonErrors: [
              "Rounding the expected number to 63 before subtracting.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A bag contains 8 counters: 5 red and 3 blue. Two counters are drawn at random without replacement. Find the probability that both counters are red, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "P(both red)", answer: 0.357, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Without replacement",
                statement:
                  "The second draw is made from the 7 remaining counters.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the probabilities on the two draws.",
                working: "\\frac58\\times\\frac47",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify and evaluate.",
                working: "\\frac{20}{56}=\\frac5{14}=0.357",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer to 3 significant figures.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.357$",
            commonErrors: [
              "Using $\\frac58\\times\\frac58$ as if the draw were with replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A fair die is rolled 60 times.\n\n**(a)** Find the expected number of times the die shows 6.\n\n**(b)** In the experiment the die showed 6 exactly 14 times. Find the relative frequency of rolling a 6.\n\n**(c)** Find the difference between the observed and expected numbers of sixes.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Expected number", answer: 10 },
              {
                label: "(b) Relative frequency",
                answer: 0.233,
                tolerance: 0.0006,
              },
              { label: "(c) Difference", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
              {
                kind: "definition",
                name: "Relative frequency",
                statement: "$\\frac{\\text{successes}}{\\text{trials}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the number of rolls by $\\mathrm{P}(6)=\\frac16$.",
                working: "60\\times\\frac16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide sixes by rolls.",
                working: "\\frac{14}{60}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and subtract.",
                working: "0.233,\\quad 14-10=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 10 (b) 0.233 (c) 4 more than expected",
            commonErrors: ["Using $\\frac16\\approx0.17$ rounded too early."],
          },
        },
        {
          id: "aisl-u5-probability-basics-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A bag contains 12 counters: 7 red and 5 blue. One counter is drawn, its colour recorded, and it is replaced. This is repeated 240 times, giving 130 reds and 110 blues.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the probability of drawing a blue counter in one draw.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find the expected number of blue counters in 240 draws.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the relative frequency of blue in the experiment, to 3 significant figures.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Two counters are now drawn without replacement. Find the probability that both are blue, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Comment on the difference between the observed and expected numbers of blue counters.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equally likely outcomes",
                statement: "$\\mathrm{P}(A)=\\frac{n(A)}{n(U)}$",
              },
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
              {
                kind: "principle",
                name: "Without replacement",
                statement:
                  "The second draw is made from 11 counters, so the probabilities change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "5 of the 12 counters are blue.",
                working: "\\frac5{12}=0.417",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Blue has probability $\\frac5{12}$ per draw.",
                working: "240\\times\\frac5{12}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "100",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Divide blues by draws.",
                working: "\\frac{110}{240}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "First blue, then blue from the remaining 11 counters.",
                working: "\\frac5{12}\\times\\frac4{11}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\frac{20}{132}=0.152",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Expected blues is 100 and 110 were observed, a difference of 10, about 10% of the expected value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "This is consistent with random variation; repeating with more draws would bring the relative frequency closer to $\\frac5{12}$ if the bag contents are as stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac5{12}=0.417$ (b) 100 (c) 0.458 (d) 0.152 (e) 110 against an expected 100 is plausibly random variation; more trials needed",
            commonErrors: [
              "Using $\\frac5{12}\\times\\frac5{12}$ for the draw without replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A fair die is rolled 180 times and shows a 6 exactly 36 times.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the theoretical probability of not rolling a 6.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find the expected number of sixes in 180 rolls.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the relative frequency of rolling a 6, to 3 significant figures.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "A die is rolled 4 times. Find the probability of at least one six, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement rule",
                statement: "$\\mathrm{P}(A')=1-\\mathrm{P}(A)$",
              },
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use the complement of rolling a 6.",
                working: "1-\\frac16=\\frac56",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Multiply rolls by $\\mathrm{P}(6)=\\frac16$.",
                working: "180\\times\\frac16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Divide sixes by rolls.",
                working: "\\frac{36}{180}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "At least one six is the complement of no sixes in 4 rolls.",
                working: "1-\\left(\\frac56\\right)^4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "1-\\frac{625}{1296}=0.518",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac56$ (b) 30 (c) 0.200 (d) 0.518",
            commonErrors: [
              "Computing $\\left(\\frac16\\right)^4$ instead of $\\left(\\frac56\\right)^4$ for 'no sixes'.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A bag contains 4 red, 7 blue and 5 green counters. One counter is drawn at random. Find the probability that it is not blue.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Counters in the bag",
                columns: ["Colour", "Count", "Probability"],
                rows: [
                  ["Red", "$4$", "$\\frac{4}{16}$"],
                  ["Blue", "$7$", "$\\frac{7}{16}$"],
                  ["Green", "$5$", "$\\frac{5}{16}$"],
                  ["Total", "$16$", "$1$"],
                ],
              },
            ],
            caption:
              "Use the complement rule: $\\mathrm{P}(\\text{not blue}) = 1 - \\mathrm{P}(\\text{blue})$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.5625, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Complement rule",
                statement: "$\\mathrm{P}(A') = 1 - \\mathrm{P}(A)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total counters $= 4 + 7 + 5 = 16$; blue probability is $\\frac{7}{16}$.",
                working: "P(blue) = 7/16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the complement rule.",
                working: "P(not blue) = 1 - 7/16 = 9/16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate (or count directly: $4 + 5 = 9$ favourable).",
                working: "$9/16 = 0.5625$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{9}{16} = 0.5625$",
            commonErrors: [
              "Answering $\\frac{7}{16}$ (the blue probability) instead of its complement.",
            ],
          },
        },
        {
          id: "aisl-u5-probability-basics-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A factory produces components of which $3\\%$ are defective. In a large order of $4000$ components, how many defective components are expected?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Order details",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Defect probability $p$", "$0.03$"],
                  ["Order size $n$", "$4000$"],
                  ["Expected defects $np$", "$4000 \\times 0.03$"],
                ],
              },
            ],
            caption:
              "Expected value = number of trials $\\times$ probability per trial.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Expected defects", answer: 120 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected occurrences",
                statement: "$np$ for $n$ trials with success probability $p$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $n = 4000$ and $p = 0.03$.",
                working: "n = 4000,\\ p = 0.03",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "4000 \\times 0.03 = 120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "120 defective components",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 defective components",
            commonErrors: [
              "Dividing instead of multiplying.",
              "Treating the expectation as a guaranteed exact count.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u5-diagrams-conditional",
      title: "Venn diagrams, tree diagrams and conditional probability",
      skill:
        "Use Venn, tree and sample space diagrams to find combined and conditional probabilities and test independence.",
      lesson: {
        sections: [
          {
            heading: "Combined events",
            body: "For any events, $\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)-\\mathrm{P}(A\\cap B)$. A Venn diagram displays counts or probabilities in each region; fill the intersection first, then the rest of each set, then the outside. A tree diagram multiplies along branches for 'and' and adds across branches for 'or'.",
            figure: {
              kind: "geometry",
              view: { x: [-5, 5], y: [-3, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "circle", center: [-1.5, 0], r: 2.5, label: "$A$" },
                { t: "circle", center: [1.5, 0], r: 2.5, label: "$B$" },
                { t: "label", at: [-2.6, 0], text: "only $A$" },
                { t: "label", at: [0, 0], text: "$A\\cap B$" },
                { t: "label", at: [2.6, 0], text: "only $B$" },
                { t: "label", at: [0, 3], text: "outside both" },
              ],
              caption:
                "The intersection is counted in both sets, so subtract $\\mathrm{P}(A\\cap B)$ once in the union formula.",
            },
          },
          {
            heading: "Conditional probability and independence",
            body: "$\\mathrm{P}(A\\mid B)=\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$: restrict attention to outcomes in $B$. Events $A$ and $B$ are independent exactly when $\\mathrm{P}(A\\cap B)=\\mathrm{P}(A)\\mathrm{P}(B)$. Mutually exclusive events with non-zero probabilities are never independent.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Conditional probability calculation",
                  columns: ["Quantity", "Value"],
                  rows: [
                    ["$\\mathrm{P}(A)$", "$0.6$"],
                    ["$\\mathrm{P}(B)$", "$0.5$"],
                    ["$\\mathrm{P}(A\\cap B)$", "$0.3$"],
                    ["$\\mathrm{P}(A\\mid B)$", "$\\frac{0.3}{0.5} = 0.6$"],
                    [
                      "$\\mathrm{P}(A)\\mathrm{P}(B)$",
                      "$0.3$ — equal to $\\mathrm{P}(A\\cap B)$, so independent",
                    ],
                  ],
                },
              ],
              caption:
                "Conditioning on $B$ divides by $\\mathrm{P}(B)$; independence needs $\\mathrm{P}(A\\cap B)=\\mathrm{P}(A)\\mathrm{P}(B)$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Union",
            statement:
              "$\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)-\\mathrm{P}(A\\cap B)$",
          },
          {
            name: "Conditional probability",
            statement:
              "$\\mathrm{P}(A\\mid B)=\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
          },
          {
            name: "Independence",
            statement:
              "$\\mathrm{P}(A\\cap B)=\\mathrm{P}(A)\\,\\mathrm{P}(B)$",
          },
        ],
        workedExample: {
          problem:
            "$\\mathrm{P}(A)=0.6$, $\\mathrm{P}(B)=0.5$, $\\mathrm{P}(A\\cap B)=0.3$. Are $A$ and $B$ independent?",
          solution:
            "$\\mathrm{P}(A)\\mathrm{P}(B)=0.6\\times0.5=0.3=\\mathrm{P}(A\\cap B)$, so $A$ and $B$ are independent.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-3, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [-1.5, 0], r: 2.5, label: "$A$" },
              { t: "circle", center: [1.5, 0], r: 2.5, label: "$B$" },
              { t: "label", at: [-2.6, 0], text: "$0.3$" },
              { t: "label", at: [0, 0], text: "$0.3$" },
              { t: "label", at: [2.6, 0], text: "$0.2$" },
              { t: "label", at: [0, 3], text: "$0.2$" },
            ],
            caption:
              "Venn regions: $A$ only $0.3$, $A\\cap B$ $0.3$, $B$ only $0.2$, outside $0.2$ — check $\\mathrm{P}(A)\\mathrm{P}(B)=\\mathrm{P}(A\\cap B)$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u5-diagrams-conditional-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Events $A$ and $B$ satisfy $\\mathrm{P}(A)=0.5$, $\\mathrm{P}(B)=0.4$ and $\\mathrm{P}(A\\cap B)=0.2$. Find $\\mathrm{P}(A\\cup B)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.3$" },
              { id: "b", text: "$0.7$" },
              { id: "c", text: "$0.9$" },
              { id: "d", text: "$0.2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Union",
                statement:
                  "$\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)-\\mathrm{P}(A\\cap B)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the union formula.",
                working: "0.5+0.4-0.2=0.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.7$",
            commonErrors: [
              "Forgetting to subtract the intersection and giving $0.9$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For events $A$ and $B$, $\\mathrm{P}(A\\cap B)=0.2$ and $\\mathrm{P}(B)=0.4$. Find $\\mathrm{P}(A\\mid B)$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(A\\mid B)$",
                answer: 0.5,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the probability of both by the probability of the given event.",
                working: "\\frac{0.2}{0.4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5$",
            commonErrors: [
              "Dividing by $\\mathrm{P}(A)$ instead of $\\mathrm{P}(B)$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The probability that it rains on a given day is $0.3$. If it rains, the probability that a bus is late is $0.4$; if it does not rain, the probability that a bus is late is $0.1$.\n\nFind (a) the probability that the bus is late, and (b) the probability that it rained given that the bus was late. Give (b) to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(late)", answer: 0.19, tolerance: 0.0005 },
              { label: "(b) P(rain | late)", answer: 0.632, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tree diagram",
                statement:
                  "Multiply along branches; add the branches that lead to the event.",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(R\\mid L)=\\frac{\\mathrm{P}(R\\cap L)}{\\mathrm{P}(L)}$",
              },
            ],
            steps: [
              {
                reasoning: "Add the two paths that end with a late bus.",
                working: "0.3\\times0.4+0.7\\times0.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.12+0.07=0.19",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Rain and late, divided by late.",
                working: "\\frac{0.12}{0.19}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.632",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.19 (b) 0.632",
            commonErrors: [
              "Giving $0.12$, the joint probability, as the conditional probability.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "In a group of 60 students, 28 study French ($F$), 22 study Spanish ($S$) and 8 study both languages.",
          parts: [
            {
              label: "a",
              prompt:
                "Draw a Venn diagram and write down the number of students in each region.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find $\\mathrm{P}(F\\cup S)$ for a randomly chosen student.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(S\\mid F)$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Determine whether studying French and studying Spanish are independent. Justify your answer.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Two students are chosen at random without replacement. Find the probability that neither studies a language. Give your answer to 3 significant figures.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Neither language", answer: 18 },
              {
                label: "(b) $\\mathrm{P}(F\\cup S)$",
                answer: 0.7,
                tolerance: 0.0005,
              },
              {
                label: "(c) $\\mathrm{P}(S\\mid F)$",
                answer: 0.286,
                tolerance: 0.0006,
              },
              {
                label: "(e) Probability neither studies a language",
                answer: 0.0864,
                tolerance: 0.00006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(S\\mid F)=\\frac{\\mathrm{P}(S\\cap F)}{\\mathrm{P}(F)}$",
              },
              {
                kind: "property",
                name: "Independence",
                statement:
                  "$F$ and $S$ are independent iff $\\mathrm{P}(F\\cap S)=\\mathrm{P}(F)\\mathrm{P}(S)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fill the intersection first: both $=8$.",
                working: "F\\cap S=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "French only and Spanish only.",
                working: "F\\text{ only}=28-8=20,\\quad S\\text{ only}=22-8=14",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Outside both sets.",
                working: "60-(20+8+14)=18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Students in at least one set.",
                working: "\\frac{42}{60}=0.7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Restrict to the 28 French students, of whom 8 also study Spanish.",
                working: "\\frac{8}{28}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.286",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Compare $\\mathrm{P}(F)\\mathrm{P}(S)=\\frac{28}{60}\\times\\frac{22}{60}=0.171$ with $\\mathrm{P}(F\\cap S)=\\frac{8}{60}=0.133$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The values differ, so the events are not independent.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "Both chosen from the 18 who study neither, without replacement.",
                working: "\\frac{18}{60}\\times\\frac{17}{59}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "\\frac{306}{3540}=0.0864",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 20, 8, 14, 18 (b) 0.7 (c) 0.286 (d) not independent (e) 0.0864",
            commonErrors: [
              "Using $\\frac{18}{60}\\times\\frac{18}{60}$ for sampling without replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Events $A$ and $B$ satisfy $\\mathrm{P}(A)=0.6$, $\\mathrm{P}(B)=0.3$ and $\\mathrm{P}(A\\cap B)=0.1$. Find $\\mathrm{P}(A\\cup B)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.8$" },
              { id: "b", text: "$0.9$" },
              { id: "c", text: "$0.7$" },
              { id: "d", text: "$0.2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Union",
                statement:
                  "$\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)-\\mathrm{P}(A\\cap B)$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the union formula.",
                working: "0.6+0.3-0.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $0.8$",
            commonErrors: [
              "Forgetting to subtract the intersection and giving $0.9$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Events $A$ and $B$ satisfy $\\mathrm{P}(A)=0.5$, $\\mathrm{P}(B)=0.4$ and $\\mathrm{P}(A\\cap B)=0.2$. Are $A$ and $B$ independent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yes, because $\\mathrm{P}(A\\cup B)=0.7$" },
              {
                id: "b",
                text: "No, because $\\mathrm{P}(A\\cap B)=0.2\\ne\\mathrm{P}(A)+\\mathrm{P}(B)$",
              },
              {
                id: "c",
                text: "Yes, because $\\mathrm{P}(A\\cap B)=0.2=\\mathrm{P}(A)\\,\\mathrm{P}(B)$",
              },
              { id: "d", text: "No, because $\\mathrm{P}(A\\cap B)=0$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Independence",
                statement:
                  "$A$ and $B$ are independent iff $\\mathrm{P}(A\\cap B)=\\mathrm{P}(A)\\,\\mathrm{P}(B)$",
              },
            ],
            steps: [
              {
                reasoning: "Compute the product of the marginal probabilities.",
                working: "\\mathrm{P}(A)\\,\\mathrm{P}(B)=0.5\\times0.4=0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compare with the joint probability.",
                working:
                  "0.2=\\mathrm{P}(A\\cap B)\\ \\Rightarrow\\ \\text{independent}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Independent",
            commonErrors: [
              "Comparing $\\mathrm{P}(A\\cap B)$ with $\\mathrm{P}(A)+\\mathrm{P}(B)$ instead of the product.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Events $A$ and $B$ are mutually exclusive, with $\\mathrm{P}(A)=0.4$ and $\\mathrm{P}(B)=0.3$. Find $\\mathrm{P}(A\\cup B)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$0.12$" },
              { id: "c", text: "$0.7$" },
              { id: "d", text: "$0.1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mutually exclusive events",
                statement: "$\\mathrm{P}(A\\cap B)=0$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mutually exclusive events cannot occur together, so the intersection is 0.",
                working: "\\mathrm{P}(A\\cap B)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The union is the sum of the probabilities.",
                working: "0.4+0.3-0=0.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $0.7$",
            commonErrors: ["Multiplying the probabilities to get $0.12$."],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which expression gives the conditional probability $\\mathrm{P}(A\\mid B)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathrm{P}(A\\cap B)\\,\\mathrm{P}(B)$" },
              {
                id: "b",
                text: "$\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(A)}$",
              },
              {
                id: "c",
                text: "$\\dfrac{\\mathrm{P}(A\\cup B)}{\\mathrm{P}(B)}$",
              },
              {
                id: "d",
                text: "$\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The given event $B$ forms the new sample space, so divide by $\\mathrm{P}(B)$.",
                working:
                  "\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match the correct expression.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** $\\dfrac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
            commonErrors: [
              "Dividing by $\\mathrm{P}(A)$, which gives $\\mathrm{P}(B\\mid A)$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The probability that it rains on a given day is $0.3$. If it rains, the probability that the school closes is $0.5$. Find the probability that it rains and the school closes.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.80$" },
              { id: "b", text: "$0.35$" },
              { id: "c", text: "$0.65$" },
              { id: "d", text: "$0.15$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tree diagram",
                statement: "Multiply along branches for 'and'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the probability of rain by the conditional probability of closure.",
                working: "0.3\\times0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0.15$",
            commonErrors: ["Adding the probabilities instead of multiplying."],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement correctly describes how to find $\\mathrm{P}(A\\mid B)$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Add $\\mathrm{P}(A)$ and $\\mathrm{P}(B)$ and divide by $\\mathrm{P}(B)$.",
              },
              {
                id: "b",
                text: "Restrict attention to the outcomes in $B$, then find the fraction that are also in $A$.",
              },
              {
                id: "c",
                text: "Divide $\\mathrm{P}(A)$ by $\\mathrm{P}(B)$ without using the intersection.",
              },
              {
                id: "d",
                text: "Find the fraction of all outcomes that are in both $A$ and $B$.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)$ is the probability of $A$ when $B$ is known to have occurred.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conditioning on $B$ means only the outcomes in $B$ are possible.",
                working:
                  "\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Option (a) describes this restriction of the sample space.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Restrict to outcomes in $B$",
            commonErrors: [
              "Describing $\\mathrm{P}(A\\cap B)$, which is the joint probability.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For events $A$ and $B$, $\\mathrm{P}(A\\cap B)=0.15$ and $\\mathrm{P}(B)=0.3$. Find $\\mathrm{P}(A\\mid B)$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\mathrm{P}(A\\mid B)$",
                answer: 0.5,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(A\\mid B)=\\frac{\\mathrm{P}(A\\cap B)}{\\mathrm{P}(B)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the joint probability by the probability of the given event.",
                working: "\\frac{0.15}{0.3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5$",
            commonErrors: [
              "Dividing by $\\mathrm{P}(A)$ instead of $\\mathrm{P}(B)$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The probability that it rains on a given day is $0.2$. If it rains, the probability that a delivery is late is $0.5$; if it does not rain, the probability that a delivery is late is $0.15$.\n\n**(a)** Find the probability that a delivery is late.\n\n**(b)** Find the probability that it rained given that the delivery was late. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(late)", answer: 0.22, tolerance: 0.0005 },
              { label: "(b) P(rain | late)", answer: 0.455, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tree diagram",
                statement:
                  "Multiply along branches; add the branches that lead to the event.",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(R\\mid L)=\\frac{\\mathrm{P}(R\\cap L)}{\\mathrm{P}(L)}$",
              },
            ],
            steps: [
              {
                reasoning: "Add the two paths that end with a late delivery.",
                working: "0.2\\times0.5+0.8\\times0.15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.1+0.12=0.22",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Rain and late, divided by late.",
                working: "\\frac{0.1}{0.22}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.455",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.22 (b) 0.455",
            commonErrors: [
              "Giving $0.1$, the joint probability, as the conditional probability.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "In a group of 80 students, 30 play a musical instrument ($M$), 25 act in the school play ($D$) and 10 do both.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\mathrm{P}(M\\cup D)$ for a randomly chosen student.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\mathrm{P}(D\\mid M)$, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\mathrm{P}(M\\cup D)$",
                answer: 0.563,
                tolerance: 0.0006,
              },
              {
                label: "(b) $\\mathrm{P}(D\\mid M)$",
                answer: 0.333,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Union",
                statement:
                  "$\\mathrm{P}(M\\cup D)=\\mathrm{P}(M)+\\mathrm{P}(D)-\\mathrm{P}(M\\cap D)$",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(D\\mid M)=\\frac{\\mathrm{P}(D\\cap M)}{\\mathrm{P}(M)}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Students in at least one activity: $30+25-10=45$.",
                working: "\\frac{45}{80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.563",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Restrict to the 30 musicians, of whom 10 also act.",
                working: "\\frac{10}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.333",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.563 (b) 0.333",
            commonErrors: [
              "Using $\\frac{10}{25}$ for $\\mathrm{P}(D\\mid M)$, which reverses the conditioning.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A bag contains 5 red and 4 blue counters. Two counters are drawn at random without replacement.\n\n**(a)** Find the probability that both counters are blue.\n\n**(b)** Find the probability that at least one counter is red. Give your answers to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) P(both blue)", answer: 0.167, tolerance: 0.0006 },
              {
                label: "(b) P(at least one red)",
                answer: 0.833,
                tolerance: 0.0006,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Without replacement",
                statement: "The second draw is made from 8 counters.",
              },
              {
                kind: "formula",
                name: "Complement",
                statement:
                  "$\\mathrm{P}(\\text{at least one red})=1-\\mathrm{P}(\\text{both blue})$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the probabilities of blue on each draw.",
                working: "\\frac49\\times\\frac38",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac4{24}=0.167",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the complement of both blue.",
                working: "1-\\frac16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.833",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.167 (b) 0.833",
            commonErrors: [
              "Using $\\frac49\\times\\frac49$ for the second draw.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "In a group of 100 students, 40 cycle to school ($C$), 35 swim for the school team ($S$) and 15 do both activities.",
          parts: [
            {
              label: "a",
              prompt:
                "Draw a Venn diagram and write down the number of students in each region.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find $\\mathrm{P}(C\\cup S)$ for a randomly chosen student.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Find $\\mathrm{P}(S\\mid C)$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Determine whether cycling and swimming are independent. Justify your answer.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Two students are chosen at random without replacement. Find the probability that neither does either activity. Give your answer to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(S\\mid C)=\\frac{\\mathrm{P}(S\\cap C)}{\\mathrm{P}(C)}$",
              },
              {
                kind: "property",
                name: "Independence",
                statement:
                  "$C$ and $S$ are independent iff $\\mathrm{P}(C\\cap S)=\\mathrm{P}(C)\\mathrm{P}(S)$.",
              },
              {
                kind: "principle",
                name: "Without replacement",
                statement: "The second student is chosen from 99 students.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fill the intersection first: both $=15$.",
                working: "C\\cap S=15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Cycling only and swimming only.",
                working:
                  "C\\text{ only}=40-15=25,\\quad S\\text{ only}=35-15=20",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Outside both sets.",
                working: "100-(25+15+20)=40",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Students in at least one activity.",
                working: "\\frac{80}{100}=0.8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Restrict to the 40 cyclists, of whom 15 also swim.",
                working: "\\frac{15}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "0.375",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Compare $\\mathrm{P}(C)\\mathrm{P}(S)=0.4\\times0.35=0.14$ with $\\mathrm{P}(C\\cap S)=0.15$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The values differ, so the events are not independent.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Both chosen from the 40 who do neither activity, without replacement.",
                working: "\\frac{40}{100}\\times\\frac{39}{99}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "\\frac{1560}{9900}=0.158",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 25, 15, 20, 40 (b) 0.8 (c) 0.375 (d) not independent (e) 0.158",
            commonErrors: [
              "Using $\\frac{40}{100}\\times\\frac{40}{100}$ for sampling without replacement.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A factory has two machines. Machine P1 produces 60% of the items and 5% of its items are defective. Machine P2 produces the remaining 40% of items and 8% of its items are defective. An item is chosen at random.",
          parts: [
            {
              label: "a",
              prompt: "Find the probability that the item is defective.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the probability that the item was made by P1 given that it is defective. Give your answer to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Comment on whether knowing an item is defective makes P1 or P2 more likely to have produced it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tree diagram",
                statement:
                  "Multiply along branches; add the branches that lead to the event.",
              },
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(P1\\mid D)=\\frac{\\mathrm{P}(P1\\cap D)}{\\mathrm{P}(D)}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the two paths that end with a defective item.",
                working: "0.6\\times0.05+0.4\\times0.08",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "0.03+0.032=0.062",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "P1 and defective, divided by defective.",
                working: "\\frac{0.03}{0.062}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "0.484",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A defective item is more likely to have come from P2: $\\mathrm{P}(P2\\mid D)=\\frac{0.032}{0.062}=0.516>0.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Although P1 makes more items overall, its lower defect rate means defectives are more often from P2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.062 (b) 0.484 (c) defectives are more likely from P2 (0.516)",
            commonErrors: [
              "Answering 0.6 for (b), confusing $\\mathrm{P}(P1)$ with $\\mathrm{P}(P1\\mid D)$.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The Venn diagram shows the numbers of students in a year group who play a sport ($S$) and who play a musical instrument ($M$). Find $\\mathrm{P}(S \\mid M)$.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-3, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [-1.5, 0], r: 2.5, label: "$S$" },
              { t: "circle", center: [1.5, 0], r: 2.5, label: "$M$" },
              { t: "label", at: [-2.6, 0], text: "$20$" },
              { t: "label", at: [0, 0], text: "$10$" },
              { t: "label", at: [2.6, 0], text: "$30$" },
              { t: "label", at: [0, 3], text: "$40$" },
            ],
            caption:
              "Regions: $S$ only $20$, $S\\cap M$ $10$, $M$ only $30$, outside $40$ (total $100$).",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$\\mathrm{P}(S\\mid M)$", answer: 0.25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conditional probability",
                statement:
                  "$\\mathrm{P}(S\\mid M) = \\frac{\\mathrm{P}(S\\cap M)}{\\mathrm{P}(M)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the regions: $S\\cap M = 10$; $M$ total $= 10 + 30 = 40$.",
                working: "S\\cap M = 10,\\ n(M) = 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Restrict to outcomes in $M$.",
                working: "\\mathrm{P}(S\\mid M) = \\frac{10}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "$0.25$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathrm{P}(S \\mid M) = 0.25$",
            commonErrors: [
              "Using $\\frac{10}{100}$ — forgetting to condition on $M$.",
              "Using only the 'M only' region $30$ as the denominator.",
            ],
          },
        },
        {
          id: "aisl-u5-diagrams-conditional-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The tree diagram shows a product tested in two stages: first it is checked for a manufacturing defect (probabilities on the first branches), then, if it passes, it is checked for a cosmetic flaw (second branches). Find the probability that a product passes the first check AND has a cosmetic flaw.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 9], y: [-4, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 0], label: "start" },
              { t: "point", at: [3, 2], label: "Pass $0.9$" },
              { t: "point", at: [3, -2], label: "Fail $0.1$" },
              { t: "point", at: [7, 3], label: "Flaw $0.05$" },
              { t: "point", at: [7, 1], label: "No flaw $0.95$" },
              { t: "segment", from: [0, 0], to: [3, 2], label: "$0.9$" },
              { t: "segment", from: [0, 0], to: [3, -2], label: "$0.1$" },
              { t: "segment", from: [3, 2], to: [7, 3], label: "$0.05$" },
              { t: "segment", from: [3, 2], to: [7, 1], label: "$0.95$" },
            ],
            caption: "Multiply along branches for 'and': $0.9 \\times 0.05$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.045 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Multiplication along branches",
                statement:
                  "The probability of a path is the product of its branch probabilities.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the required path: Pass then Flaw.",
                working: "0.9 \\times 0.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "$0.045$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.045$",
            commonErrors: [
              "Adding the branch probabilities instead of multiplying.",
              "Using the Fail branch probability.",
            ],
          },
        },
      ],
    },
  ],
};
