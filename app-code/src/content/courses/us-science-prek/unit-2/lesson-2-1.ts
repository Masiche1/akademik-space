import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable } from "../figures.ts";

export const lesson21: Lesson = {
  id: "spk-u2-lesson-2-1",
  code: "2-1",
  title: "Weather Today",
  goal: "I CAN observe and describe today's weather.",
  standards: ["ELOF-PK.SCI.WEATHER.1"],
  vocabulary: [
    { term: "Weather", definition: "What the sky and air are like right now." },
    { term: "Sunny", definition: "Bright with sunshine." },
    { term: "Cloudy", definition: "Covered with clouds." },
    { term: "Rainy", definition: "Water falling from clouds." },
    { term: "Windy", definition: "Air moving fast." },
    { term: "Temperature", definition: "How hot or cold it is." },
  ],
  concepts: [
    {
      id: "spk-u2-weather-today",
      title: "Weather today",
      skill: "Observe and describe current weather conditions.",
      lesson: {
        sections: [
          {
            heading: "What is weather?",
            body: "**Weather** is what the sky and air are like right now: sunny, cloudy, rainy, windy, snowy. Weather can change from day to day.",
            figure: labeledFigure({
              width: 340,
              height: 200,
              shapes: [
                { t: "rect", x: 15, y: 15, w: 310, h: 170, rx: 10, fill: "url(#g-sky)", opacity: 0.5, stroke: "#38bdf8", strokeWidth: 2 },
                { t: "circle", cx: 60, cy: 55, r: 24, fill: "#fbbf24", stroke: "#d97706", strokeWidth: 2 },
                {
                  t: "path",
                  d: "M200 60 Q185 40 205 30 Q215 15 235 25 Q255 15 260 35 Q275 40 265 55 Q255 70 235 65 Q215 75 200 60 Z",
                  fill: "#e2e8f0",
                  stroke: "#94a3b8",
                  strokeWidth: 1.5,
                },
                {
                  t: "path",
                  d: "M220 150 Q210 140 220 132 Q230 124 240 132 Q250 140 240 150 Q230 158 220 150 Z",
                  fill: "#38bdf8",
                  stroke: "#0284c7",
                  strokeWidth: 1,
                },
                {
                  t: "path",
                  d: "M250 150 Q240 140 250 132 Q260 124 270 132 Q280 140 270 150 Q260 158 250 150 Z",
                  fill: "#38bdf8",
                  stroke: "#0284c7",
                  strokeWidth: 1,
                },
              ],
              labels: [
                { text: "sun — sunny", at: [30, 110], target: [60, 60] },
                { text: "cloud — cloudy", at: [300, 30], target: [235, 45] },
                { text: "rain drops — rainy", at: [310, 120], target: [255, 140] },
              ],
              caption: "Different weather in the sky.",
            }),
          },
          {
            heading: "Describe it",
            body: "Look outside and describe: 'Today it is **sunny** and **warm**. I see **blue sky** and a few **white clouds**.'",
            figure: acctTable(
              ["Weather word", "What you see"],
              [
                ["Sunny", "Bright sun, blue sky"],
                ["Cloudy", "Gray or white clouds cover sky"],
                ["Rainy", "Water falling from clouds"],
                ["Windy", "Trees and leaves move"],
                ["Snowy", "White flakes falling"],
              ],
              {
                title: "Weather words",
                caption: "Use words to describe today's weather.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Weather",
            statement:
              "Current conditions: sunny, cloudy, rainy, windy, snowy + temperature.",
          },
        ],
        workedExample: {
          problem:
            "It is bright, the sky is blue, and it is warm. Describe the weather.",
          solution: "The weather is **sunny** and **warm**.",
          figure: labeledFigure({
            width: 300,
            height: 180,
            shapes: [
              { t: "rect", x: 15, y: 15, w: 270, h: 150, rx: 10, fill: "url(#g-sky)", opacity: 0.5, stroke: "#38bdf8", strokeWidth: 2 },
              { t: "circle", cx: 80, cy: 65, r: 28, fill: "#fbbf24", stroke: "#d97706", strokeWidth: 2 },
              {
                t: "path",
                d: "M60 115 L70 105 L80 115 M85 120 L95 110 L105 120 M110 115 L120 105 L130 115",
                fill: "none",
                stroke: "#16a34a",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "bright sun", at: [40, 140], target: [75, 75] },
              { text: "warm, sunny day", at: [230, 160], target: [110, 105] },
            ],
            caption: "Sunny and warm.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u2-weather-today-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which describes 'rainy' weather?",
          figure: labeledFigure({
            width: 280,
            height: 180,
            shapes: [
              { t: "rect", x: 15, y: 15, w: 250, h: 150, rx: 10, fill: "url(#g-sky)", opacity: 0.4, stroke: "#38bdf8", strokeWidth: 2 },
              {
                t: "path",
                d: "M90 60 Q75 42 93 34 Q102 20 120 28 Q138 20 144 36 Q160 42 148 56 Q140 68 122 64 Q102 72 90 60 Z",
                fill: "#cbd5e1",
                stroke: "#94a3b8",
                strokeWidth: 1.5,
              },
              { t: "line", x1: 105, y1: 75, x2: 100, y2: 95, stroke: "#0284c7", strokeWidth: 3 },
              { t: "line", x1: 125, y1: 75, x2: 120, y2: 95, stroke: "#0284c7", strokeWidth: 3 },
              { t: "line", x1: 145, y1: 75, x2: 140, y2: 95, stroke: "#0284c7", strokeWidth: 3 },
            ],
            labels: [
              { text: "dark cloud", at: [230, 35], target: [135, 45] },
              { text: "rain", at: [40, 130], target: [115, 85] },
            ],
            caption: "Rain falls from clouds.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "bright sun",
              },
              {
                id: "b",
                text: "water falling from clouds",
              },
              {
                id: "c",
                text: "strong wind",
              },
              {
                id: "d",
                text: "snow",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rainy = water falling from clouds.",
              },
            ],
            steps: [
              {
                reasoning: "Rainy = water falling from clouds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Water falling**",
            commonErrors: ["Confuses rainy with sunny."],
          },
        },
        {
          id: "spk-u2-weather-today-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Windy' weather means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "no air movement",
              },
              {
                id: "b",
                text: "air moving fast",
              },
              {
                id: "c",
                text: "heavy rain",
              },
              {
                id: "d",
                text: "very cold",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Windy = air moving fast.",
              },
            ],
            steps: [
              {
                reasoning: "Windy = air moving fast.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Air moving fast**",
            commonErrors: ["Thinks windy means still."],
          },
        },
        {
          id: "spk-u2-weather-today-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look outside (or imagine). Describe today's weather using two weather words.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Describe weather",
                statement: "Use weather words.",
              },
            ],
            steps: [
              {
                reasoning: "Describes weather with 2 words.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**e.g., 'It is sunny and warm.'**",
            commonErrors: ["Cannot describe.", "Wrong weather words."],
          },
        },
        {
          id: "spk-u2-weather-today-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Temperature' tells you...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the color of the sky",
              },
              {
                id: "b",
                text: "how hot or cold it is",
              },
              {
                id: "c",
                text: "how windy it is",
              },
              {
                id: "d",
                text: "the time",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Temperature = how hot or cold.",
              },
            ],
            steps: [
              {
                reasoning: "Temperature = how hot or cold.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hot or cold**",
            commonErrors: ["Confuses with wind."],
          },
        },
        {
          id: "spk-u2-weather-today-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Keep a weather journal for 3 days. Each day, draw the sky and write two weather words. How did the weather change?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Weather journal",
                statement: "Observe daily, compare changes.",
              },
            ],
            steps: [
              {
                reasoning: "Records 3 days of weather.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Describes how weather changed.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Day 1 sunny, Day 2 cloudy, Day 3 rainy — it got wetter.'**",
            commonErrors: ["Cannot record.", "No comparison."],
          },
        },
        {
          id: "spk-u2-weather-today-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weather" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bright with sunshine.",
              },
              {
                id: "b",
                text: "What the sky and air are like right now.",
              },
              {
                id: "c",
                text: "Covered with clouds.",
              },
              {
                id: "d",
                text: "Water falling from clouds.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  '"Weather" means What the sky and air are like right now.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Weather" means What the sky and air are like right now.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Weather** = What the sky and air are like right now.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-today-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sunny" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Covered with clouds.",
              },
              {
                id: "b",
                text: "Water falling from clouds.",
              },
              {
                id: "c",
                text: "Air moving fast.",
              },
              {
                id: "d",
                text: "Bright with sunshine.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sunny" means Bright with sunshine.',
              },
            ],
            steps: [
              {
                reasoning: '"Sunny" means Bright with sunshine.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sunny** = Bright with sunshine.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-today-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Cloudy" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Water falling from clouds.",
              },
              {
                id: "b",
                text: "Covered with clouds.",
              },
              {
                id: "c",
                text: "Air moving fast.",
              },
              {
                id: "d",
                text: "How hot or cold it is.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Cloudy" means Covered with clouds.',
              },
            ],
            steps: [
              {
                reasoning: '"Cloudy" means Covered with clouds.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cloudy** = Covered with clouds.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-today-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture of today's sky. How would you describe the weather?",
          figure: labeledFigure({
            width: 300,
            height: 190,
            shapes: [
              { t: "rect", x: 15, y: 15, w: 270, h: 160, rx: 10, fill: "url(#g-sky)", opacity: 0.4, stroke: "#38bdf8", strokeWidth: 2 },
              { t: "circle", cx: 65, cy: 60, r: 26, fill: "#fbbf24", stroke: "#d97706", strokeWidth: 2 },
              {
                t: "path",
                d: "M160 150 Q145 135 158 128 Q168 118 180 124 Q192 118 198 130 Q210 136 200 148 Q192 158 178 154 Q164 162 160 150 Z",
                fill: "#e2e8f0",
                stroke: "#94a3b8",
                strokeWidth: 1.5,
              },
              { t: "line", x1: 150, y1: 90, x2: 135, y2: 70, stroke: "#38bdf8", strokeWidth: 3 },
              { t: "line", x1: 165, y1: 95, x2: 150, y2: 75, stroke: "#38bdf8", strokeWidth: 3 },
            ],
            labels: [
              { text: "sun", at: [25, 110], target: [60, 70] },
              { text: "one cloud", at: [290, 130], target: [185, 140] },
            ],
            caption: "Today's sky — mostly sunny with one cloud.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sunny",
              },
              {
                id: "b",
                text: "rainy",
              },
              {
                id: "c",
                text: "snowy",
              },
              {
                id: "d",
                text: "dark and stormy",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "The sun is out and only one cloud — it is sunny.",
              },
            ],
            steps: [
              {
                reasoning: "The sun is out and only one cloud — it is sunny.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sunny**",
            commonErrors: ["Sees one cloud and says cloudy."],
          },
        },
      ],
    },
  ],
};
