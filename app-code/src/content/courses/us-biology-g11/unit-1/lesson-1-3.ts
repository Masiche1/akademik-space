import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "bio11-u1-lesson-1-3",
  code: "1-3",
  title: "Homeostasis and Feedback",
  goal: "I CAN explain how organisms maintain homeostasis through feedback loops.",
  standards: ["HS-LS1-3"],
  vocabulary: [
    { term: "Homeostasis", definition: "Stable internal conditions." },
    { term: "Feedback loop", definition: "Response to change." },
    { term: "Negative feedback", definition: "Counters the change." },
    { term: "Positive feedback", definition: "Amplifies the change." },
    { term: "Hormone", definition: "Chemical messenger." },
  ],
  concepts: [
    {
      id: "bio11-u1-homeostasis",
      title: "Homeostasis and feedback",
      skill: "Explain feedback loops maintaining homeostasis.",
      lesson: {
        sections: [
          {
            heading: "Negative feedback",
            figure: processFigure(
              [
                {
                  title: "Stimulus",
                  subtitle: "Internal condition drifts from set point",
                  icon: "thermometer",
                },
                {
                  title: "Sensor",
                  subtitle: "Detects the change",
                  icon: "microscope",
                },
                {
                  title: "Integrator",
                  subtitle: "Compares with set point",
                  icon: "brain",
                },
                {
                  title: "Effector",
                  subtitle: "Carries out the response",
                  icon: "zap",
                },
                {
                  title: "Response",
                  subtitle: "Counters the change",
                  icon: "check-circle",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "Negative feedback loop: the response opposes the stimulus, returning the variable to its set point.",
              },
            ),
            body: "Most homeostatic loops are negative feedback — they counteract change. Body temperature: if too hot, sweat to cool; if too cold, shiver to warm. Blood sugar: insulin lowers it, glucagon raises it.",
          },
          {
            heading: "Positive feedback",
            figure: acctTable(
              ["Example", "What amplifies", "Outcome"],
              [
                ["Childbirth", "Oxytocin release", "Stronger contractions until birth"],
                ["Blood clotting", "Clotting factors", "Cascade until bleeding stops"],
                ["Lactation", "Prolactin/oxytocin", "More milk on suckling"],
              ],
              {
                caption:
                  "Positive feedback amplifies a change — used only when a rapid, self-limiting response is needed.",
              },
            ),
            body: "Positive feedback amplifies change — rare, used for rapid completion: childbirth contractions intensify until birth, blood clotting cascades.",
          },
        ],
        keyFormulas: [
          { name: "Negative", statement: "Counters change." },
          { name: "Positive", statement: "Amplifies change." },
          { name: "Homeostasis", statement: "Stable conditions." },
        ],
        workedExample: {
          problem:
            "Is body temperature regulation negative or positive feedback?",
          figure: graphFigure({
            x: [0, 10],
            y: [35, 39],
            series: [
              {
                kind: "points",
                points: [
                  [0, 37.0],
                  [2, 38.2],
                  [4, 37.0],
                  [6, 36.2],
                  [8, 37.0],
                  [10, 37.0],
                ],
                color: "#dc2626",
                label: "body temperature",
              },
            ],
            points: [
              { at: [4, 37.0], label: "set point 37 °C" },
            ],
            caption:
              "Body temperature oscillates around the $37\\ \\text{°C}$ set point — sweats when hot, shivers when cold.",
          }),
          solution:
            "Negative — sweating when hot and shivering when cold counteract temperature changes, returning to set point.",
        },
      },
      questions: [
        {
          id: "bio11-u1-homeostasis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Homeostasis is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "constant growth",
              },
              {
                id: "b",
                text: "maintaining stable internal conditions",
              },
              {
                id: "c",
                text: "rapid change",
              },
              {
                id: "d",
                text: "extinction",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homeostasis",
                statement: "Stable internal conditions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Homeostasis is maintaining stable internal conditions despite external changes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** maintaining stable internal conditions",
            commonErrors: ["Thinking it means no change ever."],
          },
        },
        {
          id: "bio11-u1-homeostasis-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sweating when hot is an example of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "positive feedback",
              },
              {
                id: "b",
                text: "negative feedback",
              },
              {
                id: "c",
                text: "homeostasis failure",
              },
              {
                id: "d",
                text: "osmosis",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative feedback",
                statement: "Counters temperature rise.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sweating counters the temperature rise — negative feedback.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** negative feedback",
            commonErrors: ["Choosing positive feedback."],
          },
        },
        {
          id: "bio11-u1-homeostasis-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A feedback loop has a sensor, integrator and effector — 3 parts. How many parts?",
          figure: acctTable(
            ["Part", "Role in the loop"],
            [
              ["Sensor", "Detects the change from the set point"],
              ["Integrator", "Compares input with the set point"],
              ["Effector", "Produces the response that counters the change"],
            ],
            {
              caption: "The three components every feedback loop shares.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Parts",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Count",
                statement: "Count loop parts.",
              },
            ],
            steps: [
              {
                reasoning: "3 parts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Counting only sensor+effector."],
          },
        },
        {
          id: "bio11-u1-homeostasis-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain how blood glucose is regulated by insulin and glucagon using negative feedback.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative feedback",
                statement: "Counters change.",
              },
              {
                kind: "skill",
                name: "Hormones",
                statement: "Insulin lowers, glucagon raises.",
              },
            ],
            steps: [
              {
                reasoning:
                  "When blood sugar rises, pancreas releases insulin → cells absorb glucose → sugar drops. When sugar falls, glucagon releases stored glucose → sugar rises. Each hormone counters the change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both hormones and their counteracting roles explained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Insulin lowers, glucagon raises — negative feedback.**",
            commonErrors: ["Describing only one hormone."],
          },
        },
        {
          id: "bio11-u1-homeostasis-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows blood glucose concentration in a healthy person for $150$ minutes after a meal.\n\n(a) State the blood glucose concentration at $30$ minutes after the meal.\n(b) State the blood glucose concentration at $120$ minutes.\n(c) Calculate the total fall in blood glucose concentration from its peak value to the value at $120$ minutes.",
          figure: graphFigure({
            x: [0, 150],
            y: [0, 160],
            series: [
              {
                kind: "points",
                points: [
                  [0, 90],
                  [30, 140],
                  [60, 120],
                  [90, 100],
                  [120, 95],
                  [150, 90],
                ],
                color: "#7c3aed",
                label: "blood glucose",
              },
            ],
            points: [
              { at: [30, 140], label: "140 mg/dL" },
              { at: [120, 95], label: "95 mg/dL" },
            ],
            caption:
              "Blood glucose rises after a meal, then insulin brings it back toward the fasting level.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Glucose at 30 min",
                answer: 140,
                unit: "mg/dL",
              },
              {
                label: "Glucose at 120 min",
                answer: 95,
                unit: "mg/dL",
              },
              {
                label: "Fall from peak",
                answer: 45,
                unit: "mg/dL",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reading a graph",
                statement:
                  "Read values directly from the plotted points on the blood-glucose curve.",
              },
              {
                kind: "principle",
                name: "Peak and set point",
                statement:
                  "The peak is the highest point of the curve; the fall is measured from that peak.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the graph, blood glucose at $30$ minutes is $140\\ \\text{mg/dL}$.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "From the graph, blood glucose at $120$ minutes is $95\\ \\text{mg/dL}$.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The peak value is $140\\ \\text{mg/dL}$ at $30$ minutes, so the total fall is $140 - 95 = 45\\ \\text{mg/dL}$.",
                working: "140 - 95 = 45\\text{ mg/dL}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$140\\ \\text{mg/dL}$, $95\\ \\text{mg/dL}$, $45\\ \\text{mg/dL}$",
            commonErrors: [
              "Using the fasting value $90\\ \\text{mg/dL}$ as the starting point instead of the peak $140\\ \\text{mg/dL}$.",
              "Reporting the fall as $140 - 90 = 50\\ \\text{mg/dL}$.",
            ],
            examinerNote:
              "B1 each graph reading. A1 for correct subtraction from the peak.",
          },
        },
      ],
    },
  ],
};
