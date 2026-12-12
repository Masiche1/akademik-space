import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson52: Lesson = {
  id: "sci3-u5-lesson-5-2",
  code: "5-2",
  title: "Gravity",
  goal: "I CAN explain how gravity pulls objects toward Earth.",
  standards: ["PS2.B"],
  vocabulary: [
    { term: "Gravity", definition: "Force pulling toward Earth." },
    { term: "Weight", definition: "Gravity's pull on mass." },
    { term: "Fall", definition: "Move down due to gravity." },
    { term: "Drop", definition: "Let go and fall." },
    { term: "Earth", definition: "Planet we live on." },
    { term: "Mass", definition: "Amount of matter." },
    { term: "Heavier", definition: "More mass." },
    { term: "Lighter", definition: "Less mass." },
  ],
  concepts: [
    {
      id: "sci3-u5-gravity",
      title: "Gravity",
      skill: "Explain that gravity pulls objects toward Earth's center.",
      lesson: {
        sections: [
          {
            heading: "What is gravity?",
            body: "**Gravity** is a force that pulls objects **toward Earth**. That's why things **fall** when you drop them.",
            figure: labeledFigure({
              width: 300,
              height: 220,
              shapes: [
                // Ground.
                { t: "line", x1: 20, y1: 180, x2: 280, y2: 180, stroke: "#16a34a", strokeWidth: 4 },
                // Falling ball with arrow down.
                { t: "circle", cx: 150, cy: 80, r: 22, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
                { t: "line", x1: 150, y1: 112, x2: 150, y2: 165, stroke: "#2563eb", strokeWidth: 4 },
                { t: "line", x1: 150, y1: 165, x2: 142, y2: 153, stroke: "#2563eb", strokeWidth: 4 },
                { t: "line", x1: 150, y1: 165, x2: 158, y2: 153, stroke: "#2563eb", strokeWidth: 4 },
                // Second smaller ball also falling.
                { t: "circle", cx: 220, cy: 110, r: 15, fill: "url(#g-slate)", stroke: "#475569", strokeWidth: 2 },
                { t: "line", x1: 220, y1: 133, x2: 220, y2: 165, stroke: "#2563eb", strokeWidth: 3 },
                { t: "line", x1: 220, y1: 165, x2: 213, y2: 155, stroke: "#2563eb", strokeWidth: 3 },
                { t: "line", x1: 220, y1: 165, x2: 227, y2: 155, stroke: "#2563eb", strokeWidth: 3 },
              ],
              labels: [
                { text: "gravity pulls down", at: [170, 60], anchor: "start" },
                { text: "ground", at: [150, 200], anchor: "middle" },
              ],
              caption:
                "Gravity pulls every object toward Earth's surface — that's why dropped things fall.",
            }),
          },
          {
            heading: "Heavier vs lighter",
            body: "Heavier objects have more **mass** — gravity pulls them harder, but they also have more mass to move. In a vacuum, all objects fall at the same rate.",
            figure: acctTable(
              ["Question", "Answer"],
              [
                ["What is mass?", "the amount of matter in an object"],
                ["Does a heavy ball fall faster?", "no — gravity pulls harder but it also has more mass"],
                ["In a vacuum (no air)?", "all objects fall at the same rate"],
                ["Why do things fall on Earth?", "gravity pulls them toward the ground"],
              ],
              {
                caption:
                  "Gravity pulls on mass — heavier things are pulled harder, but their extra mass cancels the advantage.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Gravity",
            statement: "Gravity pulls all objects toward Earth -> things fall.",
          },
        ],
        workedExample: {
          problem: "Why does a ball fall when you drop it?",
          solution: "**Gravity** pulls it toward Earth.",
          figure: acctTable(
            ["Force on the ball", "Direction", "Result"],
            [
              ["Gravity", "down, toward Earth", "ball falls"],
              ["Air resistance", "up, small", "slows the fall a little"],
            ],
            {
              caption:
                "Gravity pulls the ball down toward Earth — that is why it falls when dropped.",
            },
          ),
        },
      },
      questions: [
        {
          id: "sci3-u5-gravity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gravity is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a push",
              },
              {
                id: "b",
                text: "a force pulling objects toward Earth",
              },
              {
                id: "c",
                text: "a pull sideways",
              },
              {
                id: "d",
                text: "a magnet",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Gravity = pull toward Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity = pull toward Earth.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a force pulling objects toward Earth",
            commonErrors: ["Thinks gravity pushes."],
          },
        },
        {
          id: "sci3-u5-gravity-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why do things fall when dropped?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "they're pushed",
              },
              {
                id: "b",
                text: "gravity pulls them down",
              },
              {
                id: "c",
                text: "they're light",
              },
              {
                id: "d",
                text: "the air pushes them",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Gravity pulls down.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity pulls down.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "gravity pulls them down",
            commonErrors: ["Thinks it's wind."],
          },
        },
        {
          id: "sci3-u5-gravity-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Explain why objects fall to the ground. Use the word 'gravity'.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Gravity",
                statement: "Gravity pulls toward Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Explains gravity correctly.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Gravity pulls all objects toward Earth, so they fall.'**",
            commonErrors: ["Says they float.", "Cannot explain."],
          },
        },
        {
          id: "sci3-u5-gravity-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Weight' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "how big something is",
              },
              {
                id: "b",
                text: "gravity's pull on an object's mass",
              },
              {
                id: "c",
                text: "how heavy it looks",
              },
              {
                id: "d",
                text: "a color",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Weight = gravity's pull on mass.",
              },
            ],
            steps: [
              {
                reasoning: "Weight = gravity's pull on mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "gravity's pull on an object's mass",
            commonErrors: ["Thinks weight is just size."],
          },
        },
        {
          id: "sci3-u5-gravity-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Predict: what happens if you drop a feather and a rock in a vacuum (no air)? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Gravity",
                statement: "Both fall same rate in vacuum.",
              },
            ],
            steps: [
              {
                reasoning: "Predicts both fall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains same rate.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Both fall at same rate — gravity pulls equally; air resistance normally slows feather.'**",
            commonErrors: ["Says feather floats.", "Cannot explain."],
          },
        },
        {
          id: "sci3-u5-gravity-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gravity" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Gravity's pull on mass.",
              },
              {
                id: "b",
                text: "Force pulling toward Earth.",
              },
              {
                id: "c",
                text: "Move down due to gravity.",
              },
              {
                id: "d",
                text: "Let go and fall.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gravity" means Force pulling toward Earth.',
              },
            ],
            steps: [
              {
                reasoning: '"Gravity" means Force pulling toward Earth.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gravity** = Force pulling toward Earth.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-gravity-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weight" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move down due to gravity.",
              },
              {
                id: "b",
                text: "Let go and fall.",
              },
              {
                id: "c",
                text: "Planet we live on.",
              },
              {
                id: "d",
                text: "Gravity's pull on mass.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Weight" means Gravity\'s pull on mass.',
              },
            ],
            steps: [
              {
                reasoning: '"Weight" means Gravity\'s pull on mass.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Weight** = Gravity's pull on mass.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-gravity-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fall" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Let go and fall.",
              },
              {
                id: "b",
                text: "Move down due to gravity.",
              },
              {
                id: "c",
                text: "Planet we live on.",
              },
              {
                id: "d",
                text: "Amount of matter.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fall" means Move down due to gravity.',
              },
            ],
            steps: [
              {
                reasoning: '"Fall" means Move down due to gravity.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fall** = Move down due to gravity.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-gravity-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a feather and a rock dropped at the same time. Predict which hits the ground first on Earth and which would hit first in a vacuum, and explain why gravity affects them the way it does.",
          figure: acctTable(
            ["Object", "Mass", "On Earth"],
            [
              ["feather", "very light", "falls slowly — air slows it"],
              ["rock", "heavy", "falls fast"],
              ["both in a vacuum", "—", "fall at the SAME rate"],
            ],
            {
              caption:
                "Feather vs rock — air resistance matters on Earth, but in a vacuum gravity treats them equally.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Gravity",
                statement: "Explain falling with gravity and air resistance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "On Earth the rock hits first — the feather is slowed by air resistance; in a vacuum both fall at the same rate.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity pulls on mass, so heavier objects are pulled harder — but they also have more mass, which cancels the difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**On Earth the rock lands first because air slows the feather; in a vacuum they land together — gravity pulls equally on mass.**",
            commonErrors: [
              "Says the heavy object always falls faster.",
              "Forgets air resistance on Earth.",
            ],
          },
        },
      ],
    },
  ],
};
