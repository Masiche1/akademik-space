import type { Lesson } from "../../../types.ts";
import { acctTable, dataGraph, forcesFigure } from "../figures.ts";

export const lesson21: Lesson = {
  id: "cips-u2-lesson-2-1",
  code: "2-1",
  title: "Stage 4 — Forces and Motion",
  goal: "I CAN describe pushes, pulls and simple forces.",
  standards: [
    "Cambridge Primary Science 0097 Stage 4: forces",
    "Cambridge Primary Science 0097 framework substrands: 4Pf",
  ],
  stage: 4,
  vocabulary: [
    {
      term: "Force",
      definition: "A push or pull that can change an object's motion.",
    },
    {
      term: "Gravity",
      definition: "The force that pulls objects towards the Earth.",
    },
    {
      term: "Friction",
      definition: "A force that slows things down when surfaces rub together.",
    },
    { term: "Push", definition: "A force that moves something away from you." },
    { term: "Pull", definition: "A force that moves something towards you." },
  ],
  concepts: [
    {
      id: "cips-u2-s4-forces",
      title: "Pushes and pulls",
      skill: "Identify forces and their effects at Stage 4 level.",
      lesson: {
        sections: [
          {
            heading: "What is a force?",
            body: "A force is a push or pull. Forces can make things move, stop, speed up, slow down, or change direction.",
            figure: forcesFigure({
              forces: [
                { name: "push", direction: "right" },
                { name: "pull", direction: "left" },
              ],
              objectLabel: "box",
              caption:
                "Pushes and pulls are forces that can start, stop or change motion.",
            }),
          },
          {
            heading: "Gravity and friction",
            body: "Gravity pulls everything towards the Earth. Friction acts when two surfaces rub together and slows movement.",
            figure: acctTable(
              ["Force", "What it does", "Example"],
              [
                [
                  "Gravity",
                  "Pulls objects towards the Earth",
                  "A dropped ball",
                ],
                ["Friction", "Slows rubbing surfaces", "Brakes on a bike"],
                ["Push", "Moves something away", "Kicking a ball"],
                ["Pull", "Moves something closer", "Opening a drawer"],
              ],
              { caption: "Common forces and what they do." },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What force makes a ball fall when you drop it?",
          solution: "Gravity pulls the ball towards the Earth.",
          figure: forcesFigure({
            forces: [{ name: "gravity", direction: "down" }],
            objectLabel: "ball",
            caption: "Gravity pulls the dropped ball towards the Earth.",
          }),
        },
      },
      questions: [
        {
          id: "cips-u2-s4-fo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A material" },
              { id: "b", text: "A push or pull" },
              { id: "c", text: "A kind of energy" },
              { id: "d", text: "A measurement" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Force",
                statement: "A push or pull.",
              },
            ],
            steps: [
              {
                reasoning: "A force is a push or pull.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A push or pull",
          },
        },
        {
          id: "cips-u2-s4-fo-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Name the force that pulls objects towards the Earth.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity" },
              { id: "b", text: "Friction" },
              { id: "c", text: "Air resistance" },
              { id: "d", text: "Magnetism" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gravity",
                statement: "Pulls objects towards Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity pulls objects towards the Earth.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Gravity",
          },
        },
        {
          id: "cips-u2-s4-fo-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does friction do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Slows movement between surfaces.",
              },
            ],
            steps: [
              {
                reasoning: "Friction acts when surfaces rub together.",
                marks: 1,
                markCode: "B",
              },
              { reasoning: "It slows things down.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Slows movement",
          },
        },
        {
          id: "cips-u2-s4-fo-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give an example of a push and an example of a pull.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Push and pull",
                statement: "Correct examples.",
              },
            ],
            steps: [
              {
                reasoning: "Push example: kicking a ball, pushing a door.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Pull example: opening a drawer, pulling a rope.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Both examples are correct.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. push a door, pull a drawer",
          },
        },
        {
          id: "cips-u2-s4-fo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a PUSH?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Opening a drawer" },
              { id: "b", text: "Closing a door" },
              { id: "c", text: "Towing a car" },
              { id: "d", text: "Picking up a bag" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Push",
                statement: "Force moving something away.",
              },
            ],
            steps: [
              {
                reasoning: "Closing a door pushes it away.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Closing a door",
          },
        },
        {
          id: "cips-u2-s4-fo-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What can a force NOT do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change the colour of an object" },
              { id: "b", text: "Make things move" },
              { id: "c", text: "Stop things moving" },
              { id: "d", text: "Change direction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Force",
                statement: "Changes movement or shape.",
              },
            ],
            steps: [
              {
                reasoning: "Forces change motion/shape, not colour.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Change colour",
          },
        },
        {
          id: "cips-u2-s4-fo-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many forces act on a dropped book: gravity pulls down — how many forces is that?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "force" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gravity",
                statement: "Pulls objects towards Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity is 1 force acting on the book.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "cips-u2-s4-fo-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A sled is pushed with a force of 50 N on snow and 50 N on ice. On which surface will friction be greater? Explain briefly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Greater on rougher surfaces.",
              },
            ],
            steps: [
              {
                reasoning: "Snow is rougher than ice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More friction on snow slows the sled more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Snow — rougher surface gives more friction",
          },
        },
        {
          id: "cips-u2-s4-fo-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which force acts between two surfaces rubbing together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Friction" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Magnetism" },
              { id: "d", text: "Buoyancy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Acts when surfaces rub.",
              },
            ],
            steps: [
              {
                reasoning: "Friction acts between rubbing surfaces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Friction",
          },
        },
        {
          id: "cips-u2-s4-fo-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two situations where friction is useful.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Friction uses",
                statement: "Helps us walk, drive, write.",
              },
            ],
            steps: [
              {
                reasoning: "First use (e.g. walking without slipping).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second use (e.g. brakes stopping a bike, pen writing).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g. walking and brakes",
          },
        },
        {
          id: "cips-u2-s4-fo-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "A book slides across a table and stops. Explain the forces involved from the moment it is pushed to when it stops.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Forces on motion",
                statement: "Push starts; friction stops.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The push applies a force that starts the book moving.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "While sliding, friction acts against the motion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity pulls down but does not stop it; friction does.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Push starts motion; friction slows and stops it",
          },
        },
        {
          id: "cips-u2-s4-fo-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which object experiences the greatest gravity pull: a feather or a brick?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither" },
              { id: "b", text: "They are equal" },
              { id: "c", text: "The brick" },
              { id: "d", text: "The feather" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gravity",
                statement: "Pulls towards Earth; stronger on heavier objects.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The brick is heavier so gravity pulls it more strongly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The brick",
          },
        },
        {
          id: "cips-u2-s4-fo-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three objects need forces of 10 N, 20 N and 30 N to move them. What is the total force needed to move all three?",
          figure: acctTable(
            ["Object", "Force needed to move it"],
            [
              ["Object 1", "10 N"],
              ["Object 2", "20 N"],
              ["Object 3", "30 N"],
              ["All three together", "? N"],
            ],
            {
              caption:
                "Each object needs its own push — the total is found by adding.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 60, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Forces",
                statement: "Add forces for total.",
              },
            ],
            steps: [
              { reasoning: "$10 + 20 + 30 = 60$.", marks: 1, markCode: "M" },
              { reasoning: "Total force = 60 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60",
          },
        },
        {
          id: "cips-u2-s4-fo-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why it is hard to push a heavy box on carpet but easier on a smooth floor.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Rougher surfaces have more friction.",
              },
            ],
            steps: [
              {
                reasoning: "Carpet is a rough surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rough surfaces create more friction against the box.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Smooth floor has less friction so the box slides easier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Carpet gives more friction than smooth floor",
          },
        },
        {
          id: "cips-u2-s4-fo-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which force keeps us on the ground instead of floating away?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Friction" },
              { id: "b", text: "Magnetism" },
              { id: "c", text: "Buoyancy" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gravity",
                statement: "Pulls objects towards Earth.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity pulls us towards the ground.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gravity",
          },
        },
        {
          id: "cips-u2-s4-fo-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define a force and give two examples of pushes and two of pulls. (b) What is gravity and what does it do? (c) What is friction and when does it act? (d) Name two useful effects of friction. (e) A ball is thrown — what forces act on it? (f) Why does a book stop sliding on a table? (g) Is it easier to slide a box on ice or carpet? Explain. (h) Describe how a force can change an object's shape.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Forces",
                statement: "Integrated Stage 4 forces answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Push or pull; e.g. push door, kick ball; pull drawer, tow rope.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) Force pulling objects towards Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) Force slowing rubbing surfaces; acts when surfaces rub.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) e.g. walking without slipping, brakes, writing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(e) Gravity pulls down; air resistance slows; friction with ground.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(f) Friction acts against motion until the book stops.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) Ice — smoother surface, less friction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) e.g. squashing a ball or bending a ruler — force changes shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Force def, pushes/pulls, gravity, friction, uses, forces on ball, stopping, ice vs carpet, shape change.",
          },
        },
      ],
    },
    {
      id: "cips-u2-s4-motion",
      title: "Speed and movement",
      skill: "Describe speed, distance and simple motion at Stage 4 level.",
      lesson: {
        sections: [
          {
            heading: "Speed",
            body: "Speed is how fast something moves. A car going 60 km/h is faster than a bicycle going 15 km/h.",
            figure: acctTable(
              ["Vehicle", "Speed"],
              [
                ["Car", "60 km/h"],
                ["Bicycle", "15 km/h"],
                ["Runner", "5 m/s"],
              ],
              { caption: "Speed tells us how fast something moves." },
            ),
          },
          {
            heading: "Distance and time",
            body: "Distance is how far something travels. Time is how long it takes. Speed = distance ÷ time.",
            figure: dataGraph(
              [
                [0, 0],
                [1, 60],
                [2, 120],
              ],
              {
                x: [0, 2.5],
                y: [0, 150],
                label: "car: distance vs time",
                caption:
                  "A car covering 120 km in 2 hours — distance grows steadily with time.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Speed", statement: "$speed = distance \\div time$" },
        ],
        workedExample: {
          problem: "A car travels 120 km in 2 hours. What is its speed?",
          solution: "$120 \\div 2 = 60$ km/h.",
          figure: dataGraph(
            [
              [0, 0],
              [2, 120],
            ],
            {
              x: [0, 3],
              y: [0, 150],
              label: "120 km in 2 h",
              caption: "Speed = distance ÷ time = 120 ÷ 2 = 60 km/h.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u2-s4-mo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "How fast something moves" },
              { id: "b", text: "How far something goes" },
              { id: "c", text: "How heavy something is" },
              { id: "d", text: "How long something takes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Speed",
                statement: "How fast something moves.",
              },
            ],
            steps: [
              {
                reasoning: "Speed is how fast something moves.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "How fast",
          },
        },
        {
          id: "cips-u2-s4-mo-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A runner covers 100 m in 20 seconds. What is their speed?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "speed = distance ÷ time.",
              },
            ],
            steps: [
              { reasoning: "$100 \\div 20 = 5$.", marks: 1, markCode: "M" },
              { reasoning: "Speed is 5 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5 m/s",
          },
        },
        {
          id: "cips-u2-s4-mo-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Which is faster: a car travelling 60 km in 1 hour, or a train travelling 180 km in 3 hours?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed comparison",
                statement: "Calculate each speed.",
              },
            ],
            steps: [
              {
                reasoning: "Car: $60 \\div 1 = 60$ km/h.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Train: $180 \\div 3 = 60$ km/h.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "They are equally fast.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Both 60 km/h",
          },
        },
        {
          id: "cips-u2-s4-mo-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "A cyclist rides 15 km in 1 hour. How far would they go in 3 hours at the same speed?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 45, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "distance = speed × time.",
              },
            ],
            steps: [
              {
                reasoning: "Speed $= 15 \\div 1 = 15$ km/h.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$15 \\times 3 = 45$ km.", marks: 1, markCode: "M" },
              {
                reasoning: "They would travel 45 km.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "45 km",
          },
        },
        {
          id: "cips-u2-s4-mo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is distance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "How far something travels" },
              { id: "b", text: "How heavy something is" },
              { id: "c", text: "How fast something moves" },
              { id: "d", text: "How long something takes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Distance",
                statement: "How far something travels.",
              },
            ],
            steps: [
              {
                reasoning: "Distance is how far something goes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "How far something travels",
          },
        },
        {
          id: "cips-u2-s4-mo-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A car travels further in the same time as a bicycle. Which has the greater speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The car" },
              { id: "b", text: "Cannot tell" },
              { id: "c", text: "They are equal" },
              { id: "d", text: "The bicycle" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Speed",
                statement: "Further in same time = faster.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The car covers more distance in the same time → faster.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The car",
          },
        },
        {
          id: "cips-u2-s4-mo-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A walker covers 300 m in 60 seconds. What is their speed in m/s?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "speed = distance ÷ time.",
              },
            ],
            steps: [
              { reasoning: "$300 \\div 60 = 5$.", marks: 1, markCode: "M" },
              { reasoning: "Speed = 5 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cips-u2-s4-mo-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A bus travels at 40 km/h for 2 hours. How far does it travel?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "distance = speed × time.",
              },
            ],
            steps: [
              { reasoning: "$40 \\times 2 = 80$.", marks: 1, markCode: "M" },
              { reasoning: "Distance = 80 km.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "80",
          },
        },
        {
          id: "cips-u2-s4-mo-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the fastest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 m in 20 s" },
              { id: "b", text: "10 m in 5 s" },
              { id: "c", text: "10 m in 10 s" },
              { id: "d", text: "10 m in 1 s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "Same distance, less time = faster.",
              },
            ],
            steps: [
              { reasoning: "10 m in 1 s is fastest.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10 m in 1 s",
          },
        },
        {
          id: "cips-u2-s4-mo-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name the two things you need to calculate speed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "speed = distance ÷ time.",
              },
            ],
            steps: [
              { reasoning: "Distance.", marks: 1, markCode: "M" },
              { reasoning: "Time.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Distance and time",
          },
        },
        {
          id: "cips-u2-s4-mo-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "A car travels 150 km in 3 hours. Calculate its speed and show your working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "speed = distance ÷ time.",
              },
            ],
            steps: [
              {
                reasoning: "Write the formula: speed = distance ÷ time.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$150 \\div 3 = 50$.", marks: 1, markCode: "M" },
              { reasoning: "Speed = 50 km/h.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50 km/h",
          },
        },
        {
          id: "cips-u2-s4-mo-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A train travels 240 km in 4 hours. What is its speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "80 km/h" },
              { id: "b", text: "60 km/h" },
              { id: "c", text: "120 km/h" },
              { id: "d", text: "40 km/h" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "$240 \\div 4 = 60$ km/h.",
              },
            ],
            steps: [
              {
                reasoning: "$240 \\div 4 = 60$ km/h.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 km/h",
          },
        },
        {
          id: "cips-u2-s4-mo-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cyclist travels at 12 km/h for 5 hours. How far does she travel?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 60, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "distance = speed × time.",
              },
            ],
            steps: [
              { reasoning: "$12 \\times 5 = 60$.", marks: 1, markCode: "M" },
              { reasoning: "Distance = 60 km.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60",
          },
        },
        {
          id: "cips-u2-s4-mo-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two runners: Runner A runs 200 m in 40 s, Runner B runs 180 m in 30 s. Who is faster? Show your working.",
          figure: acctTable(
            ["Runner", "Distance", "Time", "Speed"],
            [
              ["Runner A", "200 m", "40 s", "5 m/s"],
              ["Runner B", "180 m", "30 s", "6 m/s"],
            ],
            { caption: "Work out each speed, then compare." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed comparison",
                statement: "Calculate each speed.",
              },
            ],
            steps: [
              {
                reasoning: "A: $200 \\div 40 = 5$ m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "B: $180 \\div 30 = 6$ m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Runner B is faster (6 > 5 m/s).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Runner B — 6 m/s vs 5 m/s",
          },
        },
        {
          id: "cips-u2-s4-mo-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "If speed = distance ÷ time, then distance = ?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "time ÷ speed" },
              { id: "b", text: "speed + time" },
              { id: "c", text: "speed ÷ time" },
              { id: "d", text: "speed × time" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "distance = speed × time.",
              },
            ],
            steps: [
              {
                reasoning: "Rearranging gives distance = speed × time.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "speed × time",
          },
        },
        {
          id: "cips-u2-s4-mo-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define speed, distance and time. (b) Write the formula for speed. (c) A car travels 120 km in 2 hours — calculate speed. (d) A runner covers 100 m in 20 s — calculate speed. (e) Which is faster: 60 km/h or 15 m/s? Explain how you would compare them fairly. (f) A cyclist rides 15 km in 1 hour — how far in 3 hours? (g) If a train travels at 80 km/h for 4 hours, what distance does it cover? (h) Why must you use the same units when comparing speeds?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speed and motion",
                statement: "Integrated Stage 4 motion answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Speed=how fast; distance=how far; time=how long.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) speed = distance ÷ time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) $120 \\div 2 = 60$ km/h.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(d) $100 \\div 20 = 5$ m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(e) Convert to same units first (e.g. km/h), then compare.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(f) $15 \\times 3 = 45$ km.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) $80 \\times 4 = 320$ km.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Different units can't be compared fairly — must convert.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Definitions, formula, speed calcs, unit comparison, distance calcs, same units.",
          },
        },
        {
          id: "cips-u2-s4-mo-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The graph shows the distance a cyclist travels from home over 4 hours. Between hour 1 (40 km) and hour 3 (100 km) the cyclist rides at a steady speed, then stops. Calculate the cyclist's speed between hours 1 and 3.",
          figure: dataGraph(
            [
              [0, 0],
              [1, 40],
              [2, 70],
              [3, 100],
              [4, 100],
            ],
            {
              x: [0, 4],
              y: [0, 120],
              label: "distance from home (km)",
              caption: "The cyclist stops after hour 3 — the line goes flat.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speed",
                statement: "speed = distance ÷ time",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the distances: 40 km at hour 1 and 100 km at hour 3.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Distance covered = $100 - 40 = 60$ km; time = $3 - 1 = 2$ h.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed = $60 \div 2 = 30$ km/h.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 km/h",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u2-s4-forces-notes",
      title: "Stage 4 forces and motion — revision notes",
      summary: "Pushes and pulls, gravity, friction, speed calculation.",
      sections: [
        {
          heading: "Forces",
          body: "Force = push or pull. Gravity pulls down; friction slows surfaces rubbing. Forces change motion.",
        },
        {
          heading: "Speed",
          body: "speed = distance ÷ time. Compare speeds by calculating each one.",
        },
      ],
    },
  ],
};
