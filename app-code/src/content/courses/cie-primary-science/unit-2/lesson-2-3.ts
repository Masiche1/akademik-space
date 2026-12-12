import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  dayNightFigure,
  processFigure,
  solarSystemFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "cips-u2-lesson-2-3",
  code: "2-3",
  title: "Stage 6 — Earth, Space and Environment",
  goal: "I CAN describe Earth, the solar system and the environment.",
  standards: [
    "Cambridge Primary Science 0097 Stage 6: Earth and space",
    "Cambridge Primary Science 0097 framework substrands: 6ESp, 6ESc, 6ESs, 6SIC",
  ],
  stage: 6,
  vocabulary: [
    {
      term: "Solar system",
      definition:
        "The Sun and all the planets, moons and other objects that orbit it.",
    },
    {
      term: "Orbit",
      definition: "The path an object follows around another object.",
    },
    {
      term: "Recycling",
      definition: "Turning waste materials into new products.",
    },
    {
      term: "Renewable",
      definition:
        "A resource that can be replaced naturally, like sunlight or wind.",
    },
    {
      term: "Non-renewable",
      definition: "A resource that cannot be replaced, like coal or oil.",
    },
  ],
  concepts: [
    {
      id: "cips-u2-s6-space",
      title: "Earth and the solar system",
      skill: "Describe the solar system at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "The solar system",
            body: "The Sun is at the centre. Eight planets orbit it: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Earth is the only planet known to have life.",
            figure: solarSystemFigure({
              caption: "The Sun is at the centre; eight planets orbit it.",
            }),
          },
          {
            heading: "Day and night",
            body: "Earth spins on its axis once every 24 hours, causing day and night. It orbits the Sun once every year, causing seasons.",
            figure: dayNightFigure({
              caption:
                "Earth spins on its axis — the sunlit side has day, the dark side has night.",
            }),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What causes day and night on Earth?",
          solution: "Earth rotating (spinning) on its axis.",
          figure: dayNightFigure({
            caption: "Earth's rotation on its axis causes day and night.",
          }),
        },
      },
      questions: [
        {
          id: "cips-u2-s6-sp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which planet do we live on?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mars" },
              { id: "b", text: "Venus" },
              { id: "c", text: "Earth" },
              { id: "d", text: "Jupiter" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earth",
                statement: "Our home planet.",
              },
            ],
            steps: [
              { reasoning: "We live on Earth.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Earth",
          },
        },
        {
          id: "cips-u2-s6-sp-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What causes day and night?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rotation",
                statement: "Earth spins on its axis.",
              },
            ],
            steps: [
              {
                reasoning: "Earth rotates (spins) on its axis.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "This makes different parts face the Sun at different times.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Earth rotates",
          },
        },
        {
          id: "cips-u2-s6-sp-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Name the planet closest to the Sun.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth" },
              { id: "b", text: "Mercury" },
              { id: "c", text: "Mars" },
              { id: "d", text: "Venus" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Planet order",
                statement: "Mercury is closest to the Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Mercury is the closest planet to the Sun.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Mercury",
          },
        },
        {
          id: "cips-u2-s6-sp-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why is Earth the only planet known to have life?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Habitability",
                statement: "Earth has the right conditions.",
              },
            ],
            steps: [
              { reasoning: "Earth has liquid water.", marks: 1, markCode: "B" },
              {
                reasoning: "It has an atmosphere with oxygen.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The temperature is suitable for life.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Right conditions for life",
          },
        },
        {
          id: "cips-u2-s6-sp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How long does Earth take to orbit the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One year" },
              { id: "b", text: "24 hours" },
              { id: "c", text: "One day" },
              { id: "d", text: "One month" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Orbit",
                statement: "Earth orbits the Sun once a year.",
              },
            ],
            steps: [
              {
                reasoning: "Earth orbits the Sun once every year.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "One year",
          },
        },
        {
          id: "cips-u2-s6-sp-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many planets orbit the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solar system",
                statement: "Eight planets orbit the Sun.",
              },
            ],
            steps: [
              { reasoning: "There are 8 planets.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "cips-u2-s6-sp-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many hours does it take Earth to spin once on its axis?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 24, unit: "hours" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rotation",
                statement: "Earth spins once every 24 hours.",
              },
            ],
            steps: [
              {
                reasoning: "Earth rotates once every 24 hours.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "24",
          },
        },
        {
          id: "cips-u2-s6-sp-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Earth orbits the Sun once every year. How many orbits does Earth complete in 3 years?",
          figure: acctTable(
            ["Time", "Earth's orbits"],
            [
              ["1 year", "1"],
              ["2 years", "2"],
              ["3 years", "3"],
            ],
            { caption: "Earth orbits the Sun once each year." },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "orbits" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Orbits",
                statement: "One orbit per year.",
              },
            ],
            steps: [
              { reasoning: "$1 \\times 3 = 3$.", marks: 1, markCode: "M" },
              {
                reasoning: "Earth completes 3 orbits in 3 years.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cips-u2-s6-sp-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is at the centre of the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mars" },
              { id: "b", text: "The Moon" },
              { id: "c", text: "The Sun" },
              { id: "d", text: "Earth" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solar system",
                statement: "Sun at the centre.",
              },
            ],
            steps: [
              {
                reasoning: "The Sun is at the centre.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The Sun",
          },
        },
        {
          id: "cips-u2-s6-sp-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two conditions on Earth that make life possible.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitability",
                statement: "Water, atmosphere, suitable temperature.",
              },
            ],
            steps: [
              {
                reasoning: "First condition (e.g. liquid water).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second condition (e.g. oxygen atmosphere or right temperature).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g. liquid water and oxygen atmosphere",
          },
        },
        {
          id: "cips-u2-s6-sp-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between Earth's rotation and its orbit, and what each causes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rotation and orbit",
                statement: "Spin → day/night; orbit → year/seasons.",
              },
            ],
            steps: [
              {
                reasoning: "Rotation = spinning on axis once every 24 hours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Orbit = going around the Sun once a year.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rotation causes day/night; orbit causes seasons/year.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rotation→day/night; orbit→year/seasons",
          },
        },
        {
          id: "cips-u2-s6-sp-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which planet is the largest in the solar system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Jupiter" },
              { id: "b", text: "Earth" },
              { id: "c", text: "Mars" },
              { id: "d", text: "Saturn" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Planets",
                statement: "Jupiter is the largest planet.",
              },
            ],
            steps: [
              {
                reasoning: "Jupiter is the largest planet.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Jupiter",
          },
        },
        {
          id: "cips-u2-s6-sp-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A planet takes 365 days to orbit the Sun. How many days does it take to orbit twice?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 730, unit: "days" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Orbits",
                statement: "Multiply orbit time by number of orbits.",
              },
            ],
            steps: [
              { reasoning: "$365 \\times 2 = 730$.", marks: 1, markCode: "M" },
              {
                reasoning: "Two orbits take 730 days.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "730",
          },
        },
        {
          id: "cips-u2-s6-sp-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why we have day and night even though the Sun does not move (from our view it seems to).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rotation",
                statement: "Earth spins on its axis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Earth rotates/spins on its axis once every 24 hours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The side facing the Sun has day; the side away has night.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "As Earth spins, different parts face the Sun — making day and night.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Earth's rotation causes day and night",
          },
        },
        {
          id: "cips-u2-s6-sp-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which planet is third from the Sun?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mercury" },
              { id: "b", text: "Earth" },
              { id: "c", text: "Venus" },
              { id: "d", text: "Mars" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Planet order",
                statement: "Earth is third from the Sun.",
              },
            ],
            steps: [
              {
                reasoning: "Earth is the third planet.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Earth",
          },
        },
        {
          id: "cips-u2-s6-sp-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Name the eight planets in order from the Sun. (b) What is at the centre of the solar system? (c) What causes day and night? (d) What causes a year and the seasons? (e) Why is Earth the only known planet with life? (f) How long does Earth take to spin once? (g) How long does Earth take to orbit the Sun? (h) Compare Mercury and Jupiter — which is closest to the Sun and which is largest?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solar system",
                statement: "Integrated Stage 6 space answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(b) The Sun.", marks: 1, markCode: "M" },
              {
                reasoning: "(c) Earth rotating on its axis.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(d) Earth orbiting the Sun.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(e) Liquid water, oxygen atmosphere, suitable temperature.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(f) 24 hours.", marks: 1, markCode: "M" },
              {
                reasoning: "(g) One year (365 days).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(h) Mercury closest; Jupiter largest.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Planets, Sun centre, rotation, orbit, life conditions, spin time, orbit time, Mercury vs Jupiter.",
          },
        },
      ],
    },
    {
      id: "cips-u2-s6-environment",
      title: "Environment and sustainability",
      skill: "Understand recycling and renewable resources at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "Recycling",
            body: "Recycling turns waste into new products, saving resources and reducing pollution. Paper, plastic, glass and metal can all be recycled.",
            figure: processFigure(
              [
                {
                  title: "Collect waste",
                  subtitle: "paper, plastic, glass, metal",
                },
                { title: "Sort materials", subtitle: "separate by type" },
                {
                  title: "Process",
                  subtitle: "melt or pulp into new material",
                },
                { title: "Make new products", subtitle: "the cycle repeats" },
              ],
              {
                layout: "cycle",
                loop: true,
                caption: "Recycling turns waste back into useful materials.",
              },
            ),
          },
          {
            heading: "Renewable vs non-renewable",
            body: "Renewable resources (sunlight, wind, water) never run out. Non-renewable resources (coal, oil, gas) will run out and cause pollution.",
            figure: compareTables(
              {
                title: "Renewable",
                columns: ["Resource", "Why it renews"],
                rows: [
                  ["Sunlight", "Always shining"],
                  ["Wind", "Always blowing"],
                  ["Water (rivers)", "Water cycle replaces it"],
                  ["Wood", "Trees can be replanted"],
                ],
              },
              {
                title: "Non-renewable",
                columns: ["Resource", "Problem"],
                rows: [
                  ["Coal", "Runs out; pollutes when burned"],
                  ["Oil", "Runs out; pollutes when burned"],
                  ["Natural gas", "Runs out; pollutes when burned"],
                ],
              },
              {
                caption:
                  "Renewable resources replace themselves; non-renewables will run out.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Is sunlight renewable or non-renewable?",
          solution: "Renewable — sunlight will always be available.",
          figure: acctTable(
            ["Resource", "Renewable or non-renewable?", "Why"],
            [
              ["Sunlight", "Renewable", "Always available"],
              ["Coal", "Non-renewable", "Takes millions of years; pollutes"],
            ],
            { caption: "Sunlight will always be available — it is renewable." },
          ),
        },
      },
      questions: [
        {
          id: "cips-u2-s6-en-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does recycling mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Buying new things" },
              { id: "b", text: "Throwing things away" },
              { id: "c", text: "Burning rubbish" },
              { id: "d", text: "Turning waste into new products" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Recycling",
                statement: "Waste → new products.",
              },
            ],
            steps: [
              {
                reasoning: "Recycling turns waste into new products.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Waste to new products",
          },
        },
        {
          id: "cips-u2-s6-en-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a renewable resource?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oil" },
              { id: "b", text: "Coal" },
              { id: "c", text: "Wind" },
              { id: "d", text: "Gas" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable",
                statement: "Never runs out.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wind is renewable; coal, oil and gas are non-renewable.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Wind",
          },
        },
        {
          id: "cips-u2-s6-en-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is recycling important?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Recycling",
                statement: "Saves resources, reduces pollution.",
              },
            ],
            steps: [
              {
                reasoning: "It saves natural resources.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It reduces pollution and landfill waste.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Saves resources, reduces pollution",
          },
        },
        {
          id: "cips-u2-s6-en-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Name one renewable and one non-renewable energy source and explain the difference.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Energy sources",
                statement: "Renewable never runs out.",
              },
            ],
            steps: [
              {
                reasoning: "Renewable example: solar, wind, hydro.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Non-renewable example: coal, oil, gas.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Renewable sources will not run out; non-renewable will.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. solar (renewable), coal (non-renewable)",
          },
        },
        {
          id: "cips-u2-s6-en-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is NON-RENEWABLE?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sunlight" },
              { id: "b", text: "Water power" },
              { id: "c", text: "Wind" },
              { id: "d", text: "Coal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Non-renewable",
                statement: "Cannot be replaced — coal, oil, gas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Coal is non-renewable; sunlight, wind, water are renewable.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Coal",
          },
        },
        {
          id: "cips-u2-s6-en-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which materials can be recycled?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Paper, plastic, glass and metal" },
              { id: "b", text: "Only paper" },
              { id: "c", text: "Only glass" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Recycling",
                statement: "Paper, plastic, glass, metal recyclable.",
              },
            ],
            steps: [
              {
                reasoning: "All four common materials can be recycled.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Paper, plastic, glass and metal",
          },
        },
        {
          id: "cips-u2-s6-en-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many common materials can be recycled: paper, plastic, glass, metal?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "materials" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Recycling",
                statement: "Four main recyclable materials.",
              },
            ],
            steps: [
              {
                reasoning: "There are 4 recyclable materials.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u2-s6-en-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a recycling drive, 20 bottles are collected on Monday and 15 on Tuesday. How many bottles were collected in total?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 35, unit: "bottles" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Recycling",
                statement: "Add collected items.",
              },
            ],
            steps: [
              { reasoning: "$20 + 15 = 35$.", marks: 1, markCode: "M" },
              { reasoning: "Total = 35 bottles.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "35",
          },
        },
        {
          id: "cips-u2-s6-en-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a renewable energy source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Natural gas" },
              { id: "b", text: "Coal" },
              { id: "c", text: "Petrol" },
              { id: "d", text: "Solar power" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable",
                statement: "Sunlight will always be available.",
              },
            ],
            steps: [
              {
                reasoning: "Solar power is renewable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Solar power",
          },
        },
        {
          id: "cips-u2-s6-en-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Give two reasons why recycling is better than throwing everything in landfill.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Recycling",
                statement: "Saves resources, reduces pollution.",
              },
            ],
            steps: [
              {
                reasoning: "It saves natural resources.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It reduces pollution and landfill waste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Saves resources; reduces pollution",
          },
        },
        {
          id: "cips-u2-s6-en-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what would happen if we kept using coal and oil until they ran out, and suggest an alternative.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Non-renewable",
                statement: "Will run out and pollute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Coal and oil are non-renewable — they will run out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Burning them causes pollution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Alternative: use renewable sources like solar or wind.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Run out + pollution; switch to renewables",
          },
        },
        {
          id: "cips-u2-s6-en-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which resource will NEVER run out?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oil" },
              { id: "b", text: "Coal" },
              { id: "c", text: "Wind" },
              { id: "d", text: "Natural gas" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable",
                statement: "Wind is always available.",
              },
            ],
            steps: [
              {
                reasoning: "Wind is renewable and will not run out.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Wind",
          },
        },
        {
          id: "cips-u2-s6-en-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A class sorts 10 items for recycling: 4 are paper, 3 are plastic and 3 are glass. What is the total number of recyclable items?",
          figure: acctTable(
            ["Material", "Items collected"],
            [
              ["Paper", "4"],
              ["Plastic", "3"],
              ["Glass", "3"],
              ["Total", "10"],
            ],
            { caption: "A class recycling sort." },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "items" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Recycling",
                statement: "Add all recyclable items.",
              },
            ],
            steps: [
              { reasoning: "$4 + 3 + 3 = 10$.", marks: 1, markCode: "M" },
              { reasoning: "Total recyclable = 10.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "cips-u2-s6-en-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain the difference between renewable and non-renewable resources with one example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable vs non-renewable",
                statement: "Replaced naturally vs finite.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Renewable: replaced naturally, e.g. sunlight or wind.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Non-renewable: cannot be replaced, e.g. coal or oil.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Renewables will not run out; non-renewables will.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Renewable=natural replacement; non-renewable=finite",
          },
        },
        {
          id: "cips-u2-s6-en-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does recycling turn waste into?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Landfill" },
              { id: "b", text: "Nothing" },
              { id: "c", text: "New products" },
              { id: "d", text: "Pollution" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Recycling",
                statement: "Waste → new products.",
              },
            ],
            steps: [
              {
                reasoning: "Recycling turns waste into new products.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "New products",
          },
        },
        {
          id: "cips-u2-s6-en-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define recycling. (b) Which four materials can be recycled? (c) Why is recycling important? (d) Define renewable and non-renewable resources. (e) Give two examples of each. (f) Why will non-renewable resources run out? (g) Suggest two renewable alternatives to coal for energy. (h) Describe one way your school could reduce waste.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Environment",
                statement: "Integrated Stage 6 environment answer.",
              },
            ],
            steps: [
              {
                reasoning: "(a) Turning waste into new products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) Paper, plastic, glass, metal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Saves resources and reduces pollution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) Renewable=natural replacement; non-renewable=finite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(e) e.g. solar/wind renewable; coal/oil non-renewable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(f) They form over millions of years — used faster than replaced.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) e.g. solar power and wind turbines.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) e.g. recycling bins, reusing paper, composting food waste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Recycling def, materials, importance, renewable/non-renewable, examples, running out, alternatives, school waste.",
          },
        },
        {
          id: "cips-u2-s6-en-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists energy sources. (a) Name two renewable sources. (b) Name two non-renewable sources. (c) Explain one reason why burning coal causes pollution.",
          figure: acctTable(
            ["Energy source", "Type", "Burning it pollutes?"],
            [
              ["Solar", "Renewable", "No"],
              ["Wind", "Renewable", "No"],
              ["Coal", "Non-renewable", "Yes — smoke and gases"],
              ["Oil", "Non-renewable", "Yes — smoke and gases"],
              ["Natural gas", "Non-renewable", "Yes — smoke and gases"],
            ],
            { caption: "Energy sources classified by type." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable energy",
                statement: "Replaces itself naturally and will not run out.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solar and wind are renewable — they replace themselves naturally.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Coal, oil and natural gas are non-renewable — they will run out.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Burning coal releases smoke and harmful gases into the air.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Renewable: solar, wind; non-renewable: coal, oil, gas; burning coal releases smoke and polluting gases",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u2-s6-earth-notes",
      title: "Stage 6 Earth and environment — revision notes",
      summary: "Solar system, day and night, recycling, renewable resources.",
      sections: [
        {
          heading: "Space",
          body: "Sun at centre; 8 planets orbit. Earth spins → day/night; orbits Sun → year/seasons.",
        },
        {
          heading: "Environment",
          body: "Recycle waste; use renewable resources (sun, wind) to reduce pollution.",
        },
      ],
    },
  ],
};
