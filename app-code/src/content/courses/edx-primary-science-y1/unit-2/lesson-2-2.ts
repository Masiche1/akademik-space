import type { Lesson } from "../../../types.ts";
import { acctTable, dataGraph, moonPhasesFigure, shadowFigure, soundFigure } from "../figures.ts";

export const lesson112: Lesson = {
  id: "edps1-u2-lesson-2-2",
  code: "2-2",
  title: "Light and Sound",
  goal: "I CAN describe how light and sound travel and their effects.",
  standards: ["Year 1 Science: Light and sound"],
  vocabulary: [
    {
      term: "Light",
      definition:
        "What lets us see — comes from sources like the sun or lamps.",
    },
    { term: "Sound", definition: "What we hear — made by vibrations." },
    { term: "Source", definition: "Where light or sound comes from." },
    { term: "Vibrate", definition: "Move quickly back and forth." },
  ],
  concepts: [
    {
      id: "edps1-u2-light",
      title: "Light",
      skill: "Understand light sources and how we see.",
      lesson: {
        sections: [
          {
            heading: "Light sources",
            body: "Light comes from sources: **sun**, **lamps**, **candles**, **fireflies**, **stars**. Some things make their own light (natural sources); others reflect light (moon reflects sunlight).",
            figure: moonPhasesFigure({ caption: "Light sources" }),
          },
          {
            heading: "Seeing things",
            body: "We see objects when light bounces off them into our eyes. In the dark, we can't see because there's no light. Shadows are made when light is blocked.",
            figure: shadowFigure({ lowSun: false, caption: "Seeing things" }),
          },
        ],
        keyFormulas: [
          { name: "Light source", statement: "Makes own light" },
          { name: "Reflect", statement: "Bounces light back" },
          { name: "Shadow", statement: "Dark area where light blocked" },
        ],
        workedExample: {
          problem: "Why can't we see in a dark room?",
          solution: "No light — light is needed to see objects.",
          figure: acctTable(["Key point"], [["No light — light is needed to see objects."]], { caption: "Why can't we see in a dark room?" }),
        },
      },
      questions: [
        {
          id: "edps1-u2-li-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a natural light source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Torch" },
              { id: "b", text: "Sun" },
              { id: "c", text: "Candle" },
              { id: "d", text: "Lamp" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light source",
                statement: "Sun is natural.",
              },
            ],
            steps: [
              { reasoning: "Sun = natural source.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** Sun",
            commonErrors: ["Choosing man-made."],
          },
        },
        {
          id: "edps1-u2-li-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does the moon look bright?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It's hot" },
              { id: "b", text: "It's close" },
              { id: "c", text: "It reflects sunlight" },
              { id: "d", text: "It makes its own light" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reflection",
                statement: "Moon reflects sunlight.",
              },
            ],
            steps: [
              { reasoning: "Reflection identified.", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: reflects sunlight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** It reflects sunlight",
            commonErrors: ["Thinking moon makes light."],
          },
        },
        {
          id: "edps1-u2-li-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "What makes a shadow?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Shadows",
                statement: "Light blocked by an object.",
              },
            ],
            steps: [
              { reasoning: "Light source needed.", marks: 1, markCode: "M" },
              { reasoning: "Object blocks light.", marks: 1, markCode: "A" },
              { reasoning: "Explanation clear.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Light is blocked by an object, creating a dark area",
            commonErrors: ["No blocking explanation."],
          },
        },
        {
          id: "edps1-u2-li-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why we can see a red apple but not in complete darkness.",
          parts: [
            { label: "a", prompt: "Light needed", marks: 1 },
            { label: "b", prompt: "Reflection", marks: 1 },
            { label: "c", prompt: "Darkness effect", marks: 1 },
            { label: "d", prompt: "Full explanation", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Seeing",
                statement:
                  "Light reflects off apple into eyes; darkness = no light.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Light required.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Reflection occurs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Darkness blocks light.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Coherent explanation.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Light reflects off the apple into our eyes; in darkness there's no light to reflect",
            commonErrors: ["Incomplete explanation."],
          },
        },
      ],
    },
    {
      id: "edps1-u2-sound",
      title: "Sound",
      skill: "Understand how sound is made and travels.",
      lesson: {
        sections: [
          {
            heading: "Making sound",
            body: "Sound is made when things **vibrate** (move back and forth quickly). Plucking a guitar string, hitting a drum, or speaking all make vibrations that we hear as sound.",
            figure: soundFigure({ caption: "Making sound" }),
          },
          {
            heading: "Loud and quiet",
            body: "Louder sounds have bigger vibrations. We can make sounds louder by: hitting harder, using bigger objects, or amplifying. Sound travels through air, water and solids.",
            figure: soundFigure({ caption: "Loud and quiet" }),
          },
        ],
        keyFormulas: [
          { name: "Vibrate", statement: "Move back and forth" },
          { name: "Loud/quiet", statement: "Size of vibration" },
          { name: "Travels through", statement: "Air, water, solids" },
        ],
        workedExample: {
          problem: "Why does a drum make sound when hit?",
          solution: "Hitting makes the drum skin vibrate, creating sound.",
          figure: soundFigure({ caption: "Why does a drum make sound when hit?" }),
        },
      },
      questions: [
        {
          id: "edps1-u2-so-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What makes sound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Heat" },
              { id: "b", text: "Vibrations" },
              { id: "c", text: "Colour" },
              { id: "d", text: "Light" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sound",
                statement: "Made by vibrations.",
              },
            ],
            steps: [
              { reasoning: "Vibrations = sound.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** Vibrations",
            commonErrors: ["Wrong cause."],
          },
        },
        {
          id: "edps1-u2-so-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can you make a sound louder?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cover ears" },
              { id: "b", text: "Whisper" },
              { id: "c", text: "Move away" },
              { id: "d", text: "Hit harder or use bigger object" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Loudness",
                statement: "Bigger vibrations = louder.",
              },
            ],
            steps: [
              { reasoning: "Identify method.", marks: 1, markCode: "M" },
              { reasoning: "Answer: hit harder.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(d)** Hit harder or use bigger object",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "edps1-u2-so-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Name two materials sound can travel through.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound travel",
                statement: "Air, water, solids (wood, metal).",
              },
            ],
            steps: [
              { reasoning: "Material 1.", marks: 1, markCode: "A" },
              { reasoning: "Material 2.", marks: 1, markCode: "A" },
              { reasoning: "Both valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "e.g. 'Air; water'",
            commonErrors: ["Invalid or only one."],
          },
        },
        {
          id: "edps1-u2-so-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why you can hear someone talking underwater but see less clearly.",
          parts: [
            { label: "a", prompt: "Sound travels through water", marks: 1 },
            {
              label: "b",
              prompt: "Light doesn't travel well through water",
              marks: 1,
            },
            { label: "c", prompt: "Comparison made", marks: 1 },
            { label: "d", prompt: "Clear explanation", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound vs light",
                statement:
                  "Sound travels through water; light doesn't travel well.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sound travels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Light doesn't.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Comparison clear.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Explained well.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Sound travels through water so we can hear; light doesn't travel well through water so we can't see clearly",
            commonErrors: ["Incomplete comparison."],
          },
        },
        {
          id: "edps1-u2-so-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Light and Sound — trial measurements.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a line graph",
                statement: "A line graph shows how a measured quantity changes; describe the overall trend before interpreting what it means.",
              },
            ],
            steps: [
              { reasoning: "Reads the overall trend correctly — the values rise from about 2 to 9 across the five trials", marks: 1, markCode: "B" },
              { reasoning: "Describes the pattern as a steady/overall increase (allow 'goes up' with reference to the graph)", marks: 1, markCode: "B" },
              { reasoning: "Suggests a plausible explanation linked to the trend, e.g. the measured quantity increases over the trials", marks: 1, markCode: "R" },
            ],
            finalAnswer: "The readings rise steadily from about 2 to 9 across the five trials, so the measured quantity increases over the trials.",
            commonErrors: [
              "Listing each point instead of describing the overall trend.",
              "Suggesting an explanation that is not linked to the increasing pattern.",
            ],
            examinerNote: "B marks for reading the trend; R mark for a plausible linked explanation.",
          },
        },
      ],
    },
  ],
};
