import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson82: Lesson = {
  id: "sci3-u8-lesson-8-2",
  code: "8-2",
  title: "Severe Weather",
  goal: "I CAN describe severe weather and how to stay safe.",
  standards: ["ESS3.B"],
  vocabulary: [
    { term: "Severe", definition: "Dangerous/extreme." },
    { term: "Hurricane", definition: "Strong storm with wind/rain." },
    { term: "Tornado", definition: "Spinning column of air." },
    { term: "Thunderstorm", definition: "Storm with thunder/lightning." },
    { term: "Flood", definition: "Too much water." },
    { term: "Warning", definition: "Danger alert." },
    { term: "Safe", definition: "Protected." },
    { term: "Shelter", definition: "Safe place." },
  ],
  concepts: [
    {
      id: "sci3-u8-severe-weather",
      title: "Severe weather",
      skill: "Describe severe weather types and safety measures.",
      lesson: {
        sections: [
          {
            heading: "Dangerous weather",
            body: "**Severe weather** includes **hurricanes** (strong wind/rain), **tornadoes** (spinning air), **thunderstorms** (thunder/lightning), and **floods** (too much water).",
            figure: acctTable(
              ["Severe weather", "What makes it dangerous", "Main risk"],
              [
                ["Hurricane", "very strong wind and heavy rain", "storm surge and flying debris"],
                ["Tornado", "spinning column of air", "destroys buildings in its path"],
                ["Thunderstorm", "lightning and thunder", "lightning strikes, flash floods"],
                ["Flood", "too much water", "drowning, washed-out roads"],
              ],
              {
                caption:
                  "Each kind of severe weather has its own dangers — all need caution.",
              },
            ),
          },
          {
            heading: "Staying safe",
            body: "When there's a **warning**, go to a **safe** place or **shelter**. Stay indoors during storms, away from windows during tornadoes.",
            figure: labeledFigure({
              width: 340,
              height: 190,
              shapes: [
                // House.
                { t: "rect", x: 110, y: 90, w: 120, h: 80, fill: "url(#g-amber)", opacity: 0.7, stroke: "#b45309", strokeWidth: 2 },
                { t: "path", d: "M 100 90 L 170 45 L 240 90 Z", fill: "url(#g-rose)", opacity: 0.7, stroke: "#be123c", strokeWidth: 2 },
                // Safe interior room (basement arrow).
                { t: "rect", x: 150, y: 140, w: 40, h: 30, fill: "url(#g-green)", opacity: 0.6, stroke: "#16a34a", strokeWidth: 2 },
                // Tornado swirl on right.
                { t: "path", d: "M 300 40 Q 285 70 300 95 Q 315 120 300 150", fill: "none", stroke: "#64748b", strokeWidth: 5 },
                { t: "path", d: "M 320 40 Q 305 70 320 95 Q 335 120 320 150", fill: "none", stroke: "#94a3b8", strokeWidth: 4 },
              ],
              labels: [
                { text: "go inside", at: [170, 185], anchor: "middle" },
                { text: "lowest floor, away from windows", at: [170, 120], anchor: "middle" },
                { text: "tornado outside", at: [320, 30], anchor: "middle" },
              ],
              caption:
                "During a tornado warning: get inside, go to the lowest level and stay away from windows.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Severe weather",
            statement:
              "Hurricane + tornado + thunderstorm + flood = dangerous weather.",
          },
        ],
        workedExample: {
          problem: "What should you do during a tornado warning?",
          solution:
            "Go to a **safe** place — lowest level of building, away from windows.",
          figure: acctTable(
            ["Severe weather", "Safest action"],
            [
              ["Tornado", "lowest floor or basement, away from windows"],
              ["Thunderstorm", "stay indoors, away from windows and plumbing"],
              ["Hurricane", "stay inside until warning is lifted"],
              ["Flood", "move to higher ground, never walk through floodwater"],
            ],
            {
              caption:
                "Every severe weather type has a safest response — know yours before it happens.",
            },
          ),
        },
      },
      questions: [
        {
          id: "sci3-u8-severe-weather-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'tornado' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "rain",
              },
              {
                id: "b",
                text: "a spinning column of air",
              },
              {
                id: "c",
                text: "snow",
              },
              {
                id: "d",
                text: "wind only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Tornado = spinning air.",
              },
            ],
            steps: [
              {
                reasoning: "Tornado = spinning air.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a spinning column of air",
            commonErrors: ["Thinks tornado is rain."],
          },
        },
        {
          id: "sci3-u8-severe-weather-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "During a severe weather warning, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "go outside",
              },
              {
                id: "b",
                text: "go to a safe place or shelter",
              },
              {
                id: "c",
                text: "ignore it",
              },
              {
                id: "d",
                text: "play outside",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Go to safe place.",
              },
            ],
            steps: [
              {
                reasoning: "Go to safe place.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "go to a safe place or shelter",
            commonErrors: ["Thinks it's safe to go out."],
          },
        },
        {
          id: "sci3-u8-severe-weather-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two types of severe weather and one safety rule for each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Severe weather",
                statement: "2 types + safety.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 types.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives safety rules.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Tornado: shelter low. Flood: move to higher ground.'**",
            commonErrors: ["Cannot name types.", "No safety."],
          },
        },
        {
          id: "sci3-u8-severe-weather-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'hurricane' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "light rain",
              },
              {
                id: "b",
                text: "a strong storm with wind and rain",
              },
              {
                id: "c",
                text: "snow",
              },
              {
                id: "d",
                text: "wind only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Hurricane = strong storm.",
              },
            ],
            steps: [
              {
                reasoning: "Hurricane = strong storm.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a strong storm with wind and rain",
            commonErrors: ["Thinks hurricane is light rain."],
          },
        },
        {
          id: "sci3-u8-severe-weather-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is it important to pay attention to weather warnings? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Severe weather",
                statement: "Warnings = safety.",
              },
            ],
            steps: [
              {
                reasoning: "Explains importance.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Warnings tell us dangerous weather is coming so we can get to safety.'**",
            commonErrors: ["Says warnings don't matter.", "Cannot explain."],
          },
        },
        {
          id: "sci3-u8-severe-weather-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Severe" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Strong storm with wind/rain.",
              },
              {
                id: "b",
                text: "Dangerous/extreme.",
              },
              {
                id: "c",
                text: "Spinning column of air.",
              },
              {
                id: "d",
                text: "Storm with thunder/lightning.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Severe" means Dangerous/extreme.',
              },
            ],
            steps: [
              {
                reasoning: '"Severe" means Dangerous/extreme.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Severe** = Dangerous/extreme.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u8-severe-weather-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hurricane" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Spinning column of air.",
              },
              {
                id: "b",
                text: "Storm with thunder/lightning.",
              },
              {
                id: "c",
                text: "Too much water.",
              },
              {
                id: "d",
                text: "Strong storm with wind/rain.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hurricane" means Strong storm with wind/rain.',
              },
            ],
            steps: [
              {
                reasoning: '"Hurricane" means Strong storm with wind/rain.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hurricane** = Strong storm with wind/rain.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u8-severe-weather-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tornado" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Storm with thunder/lightning.",
              },
              {
                id: "b",
                text: "Spinning column of air.",
              },
              {
                id: "c",
                text: "Too much water.",
              },
              {
                id: "d",
                text: "Danger alert.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tornado" means Spinning column of air.',
              },
            ],
            steps: [
              {
                reasoning: '"Tornado" means Spinning column of air.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tornado** = Spinning column of air.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u8-severe-weather-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a weather alert for your town. Decide which alert is most dangerous for someone outdoors and explain the safest action for each alert type.",
          figure: acctTable(
            ["Alert", "What it means", "Safest action"],
            [
              ["Tornado warning", "tornado spotted nearby", "lowest floor, away from windows"],
              ["Flood watch", "flooding possible", "watch for rising water, move to higher ground"],
              ["Heat advisory", "very hot temperatures", "stay cool, drink water, limit activity"],
            ],
            {
              caption:
                "Three different alerts — each needs its own safety response.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Severe weather",
                statement: "Match alerts to safety actions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The tornado warning is most dangerous for someone outdoors — they should get inside immediately to the lowest level; flood and heat alerts need different responses.",
                marks: 3,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Tornado warning is most urgent — get inside to the lowest level away from windows; floods need higher ground, heat needs cooling and hydration.**",
            commonErrors: [
              "Treats all alerts the same.",
              "Stays outside during a tornado warning.",
            ],
          },
        },
      ],
    },
  ],
};
