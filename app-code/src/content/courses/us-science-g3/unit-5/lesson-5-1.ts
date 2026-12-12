import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson51: Lesson = {
  id: "sci3-u5-lesson-5-1",
  code: "5-1",
  title: "Pushes and Pulls",
  goal: "I CAN describe pushes and pulls as forces.",
  standards: ["PS2.A"],
  vocabulary: [
    { term: "Force", definition: "A push or pull." },
    { term: "Push", definition: "Force away from you." },
    { term: "Pull", definition: "Force toward you." },
    { term: "Motion", definition: "Movement." },
    { term: "Speed", definition: "How fast." },
    { term: "Direction", definition: "Where it goes." },
    { term: "Strength", definition: "How hard." },
    { term: "Contact", definition: "Touching." },
  ],
  concepts: [
    {
      id: "sci3-u5-push-pull",
      title: "Pushes and pulls",
      skill: "Describe pushes and pulls as forces that cause motion.",
      lesson: {
        sections: [
          {
            heading: "Forces cause motion",
            body: "A **force** is a **push** or **pull**. Forces can make things **move**, **stop**, **speed up**, **slow down**, or **change direction**.",
            figure: labeledFigure({
              width: 340,
              height: 210,
              shapes: [
                // Ball.
                { t: "circle", cx: 170, cy: 130, r: 30, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
                // Motion arrow away (push).
                { t: "line", x1: 130, y1: 130, x2: 60, y2: 130, stroke: "#2563eb", strokeWidth: 4 },
                { t: "line", x1: 60, y1: 130, x2: 72, y2: 122, stroke: "#2563eb", strokeWidth: 4 },
                { t: "line", x1: 60, y1: 130, x2: 72, y2: 138, stroke: "#2563eb", strokeWidth: 4 },
                // Push arrow from left.
                { t: "line", x1: 30, y1: 130, x2: 95, y2: 130, stroke: "#16a34a", strokeWidth: 4 },
                { t: "line", x1: 95, y1: 130, x2: 83, y2: 122, stroke: "#16a34a", strokeWidth: 4 },
                { t: "line", x1: 95, y1: 130, x2: 83, y2: 138, stroke: "#16a34a", strokeWidth: 4 },
              ],
              labels: [
                { text: "push — force away", at: [40, 105], anchor: "start" },
                { text: "ball", at: [170, 180], anchor: "middle" },
                { text: "motion", at: [60, 155], anchor: "start" },
              ],
              caption:
                "A push is a force that moves something away — it can start, stop or change motion.",
            }),
          },
          {
            heading: "Push vs pull",
            body: "A **push** moves something **away**; a **pull** moves it **toward** you. The **strength** of the force affects how much motion changes.",
            figure: acctTable(
              ["Force", "Direction", "Example", "Effect"],
              [
                ["Push", "away from you", "pushing a swing", "moves it forward"],
                ["Pull", "toward you", "pulling a wagon", "draws it closer"],
                ["Strong push", "away, harder", "big shove", "moves it faster/farther"],
                ["Gentle push", "away, softer", "small tap", "moves it slowly"],
              ],
              {
                caption:
                  "Pushes move things away, pulls move them toward you — and stronger forces change motion more.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Forces",
            statement:
              "Push (away) + Pull (toward) = force; force -> motion changes.",
          },
        ],
        workedExample: {
          problem:
            "You push a swing to make it go higher. What kind of force is this?",
          solution: "A **push** — it moves the swing away from you.",
          figure: acctTable(
            ["Action", "Force type", "Why"],
            [
              ["Push the swing", "push", "your hands move it away"],
              ["Pull the wagon", "pull", "rope draws it toward you"],
              ["Stop a rolling ball", "push (against it)", "opposes its motion"],
            ],
            {
              caption:
                "Pushes move things away, pulls bring them closer — both are forces.",
            },
          ),
        },
      },
      questions: [
        {
          id: "sci3-u5-push-pull-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'force' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a color",
              },
              {
                id: "b",
                text: "a push or pull",
              },
              {
                id: "c",
                text: "a toy",
              },
              {
                id: "d",
                text: "a number",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Force = push or pull.",
              },
            ],
            steps: [
              {
                reasoning: "Force = push or pull.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a push or pull",
            commonErrors: ["Thinks force is something else."],
          },
        },
        {
          id: "sci3-u5-push-pull-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'pull' moves something...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "away",
              },
              {
                id: "b",
                text: "toward you",
              },
              {
                id: "c",
                text: "nowhere",
              },
              {
                id: "d",
                text: "sideways only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pull = toward you.",
              },
            ],
            steps: [
              {
                reasoning: "Pull = toward you.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "toward you",
            commonErrors: ["Thinks pull moves away."],
          },
        },
        {
          id: "sci3-u5-push-pull-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give an example of a push and a pull. What motion does each cause?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Push/pull",
                statement: "Push+pull+motion.",
              },
            ],
            steps: [
              {
                reasoning: "Gives push example.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives pull example.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Push: push door open. Pull: pull drawer out.'**",
            commonErrors: ["Cannot give examples.", "Only one type."],
          },
        },
        {
          id: "sci3-u5-push-pull-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Forces can change...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only speed",
              },
              {
                id: "b",
                text: "speed, direction, or whether it moves",
              },
              {
                id: "c",
                text: "only direction",
              },
              {
                id: "d",
                text: "only color",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Forces change motion in many ways.",
              },
            ],
            steps: [
              {
                reasoning: "Forces change motion in many ways.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "speed, direction, or whether it moves",
            commonErrors: ["Thinks forces only change speed."],
          },
        },
        {
          id: "sci3-u5-push-pull-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Describe how a force can make something stop moving.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Push/pull",
                statement: "Force -> stop motion.",
              },
            ],
            steps: [
              {
                reasoning: "Describes force stopping motion.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'A force opposite to motion slows and stops it — like friction or pushing back.'**",
            commonErrors: [
              "Cannot describe.",
              "Thinks forces only start motion.",
            ],
          },
        },
        {
          id: "sci3-u5-push-pull-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Force" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Force away from you.",
              },
              {
                id: "b",
                text: "A push or pull.",
              },
              {
                id: "c",
                text: "Force toward you.",
              },
              {
                id: "d",
                text: "Movement.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Force" means A push or pull.',
              },
            ],
            steps: [
              {
                reasoning: '"Force" means A push or pull.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Force** = A push or pull.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-push-pull-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Push" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Force toward you.",
              },
              {
                id: "b",
                text: "Movement.",
              },
              {
                id: "c",
                text: "How fast.",
              },
              {
                id: "d",
                text: "Force away from you.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Push" means Force away from you.',
              },
            ],
            steps: [
              {
                reasoning: '"Push" means Force away from you.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Push** = Force away from you.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-push-pull-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Pull" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Movement.",
              },
              {
                id: "b",
                text: "Force toward you.",
              },
              {
                id: "c",
                text: "How fast.",
              },
              {
                id: "d",
                text: "Where it goes.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Pull" means Force toward you.',
              },
            ],
            steps: [
              {
                reasoning: '"Pull" means Force toward you.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Pull** = Force toward you.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u5-push-pull-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a toy car being pushed with different forces. Predict how far it will roll for each push and explain the pattern using force strength.",
          figure: acctTable(
            ["Push", "Force used", "Distance rolled"],
            [
              ["1", "gentle tap", "10 cm"],
              ["2", "medium push", "40 cm"],
              ["3", "hard shove", "90 cm"],
              ["4", "gentle tap again", "10 cm"],
            ],
            {
              caption:
                "Same toy car, four pushes — the stronger the push, the farther it rolls.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Pushes and pulls",
                statement: "Link force strength to motion change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distance increases with force: gentle tap ~10 cm, medium ~40 cm, hard shove ~90 cm; the repeat tap gives ~10 cm again.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "A stronger push is a bigger force, so it changes the car's motion more — it rolls farther.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**The harder the push, the farther the car rolls — a stronger force changes motion more.**",
            commonErrors: [
              "Says distance is the same for all pushes.",
              "Cannot link force strength to the result.",
            ],
          },
        },
      ],
    },
  ],
};
