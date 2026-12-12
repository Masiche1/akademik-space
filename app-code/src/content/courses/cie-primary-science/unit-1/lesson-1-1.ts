import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, plantFigure } from "../figures.ts";

export const lesson11: Lesson = {
  id: "cips-u1-lesson-1-1",
  code: "1-1",
  title: "Stage 1 — Plants and Animals",
  goal: "I CAN identify living things and what plants and animals need.",
  standards: [
    "Cambridge Primary Science 0097 Stage 1: living things",
    "Cambridge Primary Science 0097 framework substrands: 1Bs, 1Bp",
  ],
  stage: 1,
  vocabulary: [
    {
      term: "Living thing",
      definition:
        "Something that grows, needs food and water, and can reproduce.",
    },
    {
      term: "Plant",
      definition: "A living thing that makes its own food from sunlight.",
    },
    {
      term: "Animal",
      definition: "A living thing that eats plants or other animals.",
    },
    {
      term: "Non-living",
      definition: "Something that does not grow, need food or reproduce.",
    },
    {
      term: "Seed",
      definition: "The part of a plant that can grow into a new plant.",
    },
  ],
  concepts: [
    {
      id: "cips-u1-s1-living",
      title: "Living and non-living things",
      skill: "Identify living things at Stage 1 level.",
      lesson: {
        sections: [
          {
            heading: "What makes something living?",
            body: "Living things grow, need food and water, move or respond, and can have babies or seeds. A rock does not do these things, so it is non-living.",
            figure: acctTable(
              ["What living things do", "Example"],
              [
                ["Grow", "A puppy becomes a dog"],
                ["Need food and water", "A bird eats seeds and drinks"],
                ["Move or respond", "A snail pulls into its shell"],
                ["Make more living things", "A plant grows seeds"],
              ],
              {
                caption: "If something does these things, it is living.",
              },
            ),
          },
          {
            heading: "Plants and animals",
            body: "Plants make their own food using sunlight. Animals must eat plants or other animals to get food.",
            figure: compareTables(
              {
                title: "Plants",
                columns: ["What they do", "Examples"],
                rows: [
                  ["Make their own food", "using sunlight"],
                  [
                    "Do not move from place to place",
                    "but can grow and make seeds",
                  ],
                ],
              },
              {
                title: "Animals",
                columns: ["What they do", "Examples"],
                rows: [
                  ["Must eat plants or animals", "to get food"],
                  ["Can move around", "to find food and shelter"],
                ],
              },
              {
                caption:
                  "Both are living things, but they get food in different ways.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Is a car alive? Why or why not?",
          solution: "No — a car does not grow, need food, or reproduce.",
          figure: acctTable(
            ["Question", "Car", "Dog (living)"],
            [
              ["Does it grow?", "No", "Yes"],
              ["Does it need food and water?", "No", "Yes"],
              ["Can it have babies?", "No", "Yes — puppies"],
            ],
            {
              caption: "A car fails every test of a living thing.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u1-s1-lv-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a living thing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A toy car" },
              { id: "b", text: "A stone" },
              { id: "c", text: "A tree" },
              { id: "d", text: "A pencil" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Grows, needs food and water, can reproduce.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A tree grows, needs water and sunlight, and produces seeds.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A tree",
          },
        },
        {
          id: "cips-u1-s1-lv-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two things all living things need.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Needs of living things",
                statement: "Food, water, air, shelter.",
              },
            ],
            steps: [
              {
                reasoning: "All living things need food and water.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They also need air and shelter.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Food and water",
          },
        },
        {
          id: "cips-u1-s1-lv-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Is a bicycle a living thing? Explain your answer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Must grow, need food, reproduce.",
              },
            ],
            steps: [
              {
                reasoning: "A bicycle does not grow or need food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It cannot reproduce, so it is non-living.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "No, it is non-living",
          },
        },
        {
          id: "cips-u1-s1-lv-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give one example of a living thing and one example of a non-living thing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living/non-living",
                statement: "Correct classification.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Living example: any plant or animal (e.g. dog, flower).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Non-living example: any object (e.g. chair, book).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Both examples are correct classifications.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. dog (living), chair (non-living)",
          },
        },
        {
          id: "cips-u1-s1-lv-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a non-living thing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A car" },
              { id: "b", text: "A flower" },
              { id: "c", text: "A bird" },
              { id: "d", text: "A dog" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Grows, needs food and water, can reproduce.",
              },
            ],
            steps: [
              {
                reasoning: "A car does not grow, need food or reproduce.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A car",
          },
        },
        {
          id: "cips-u1-s1-lv-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two things that all living things need to survive.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Needs of living things",
                statement: "Food, water, air, shelter.",
              },
            ],
            steps: [
              {
                reasoning: "All living things need food and water.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They also need air and shelter.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. food and water",
          },
        },
        {
          id: "cips-u1-s1-lv-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a seed?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A part of a plant that can grow into a new plant",
              },
              { id: "b", text: "A rock" },
              { id: "c", text: "A toy" },
              { id: "d", text: "A type of animal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Seed",
                statement:
                  "The part of a plant that can grow into a new plant.",
              },
            ],
            steps: [
              {
                reasoning: "A seed can grow into a new plant.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A part of a plant that can grow into a new plant",
          },
        },
        {
          id: "cips-u1-s1-lv-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is a pet dog a living thing? Give two reasons.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Grows, needs food and water, can reproduce.",
              },
            ],
            steps: [
              {
                reasoning: "A dog grows and needs food and water.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It can have puppies (reproduce).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "It grows, needs food and can have puppies",
          },
        },
        {
          id: "cips-u1-s1-lv-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which living things must eat food to get their energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both plants and animals" },
              { id: "b", text: "Plants" },
              { id: "c", text: "Animals" },
              { id: "d", text: "Neither plants nor animals" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plants and animals",
                statement: "Plants make their own food; animals must eat.",
              },
            ],
            steps: [
              {
                reasoning: "Animals must eat plants or other animals for food.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Animals",
          },
        },
        {
          id: "cips-u1-s1-lv-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Your friend says a toy robot is alive because it moves. Is she right? Explain your answer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Must grow, need food, reproduce.",
              },
            ],
            steps: [
              { reasoning: "A robot does not grow.", marks: 1, markCode: "B" },
              {
                reasoning:
                  "It does not need food or water and cannot reproduce.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "So it is non-living even though it can move.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "No — it does not grow, need food or reproduce",
          },
        },
        {
          id: "cips-u1-s1-lv-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give two examples of non-living things and say why they are non-living.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Non-living",
                statement: "Does not grow, need food or reproduce.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two correct non-living examples (e.g. chair, book, toy).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Reason: they do not grow, need food or reproduce.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. chair and book — they do not grow or need food",
          },
        },
        {
          id: "cips-u1-s1-lv-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a plant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A rose bush" },
              { id: "b", text: "A cat" },
              { id: "c", text: "A cup" },
              { id: "d", text: "A ball" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant",
                statement:
                  "A living thing that makes its own food from sunlight.",
              },
            ],
            steps: [
              { reasoning: "A rose bush is a plant.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "A rose bush",
          },
        },
        {
          id: "cips-u1-s1-lv-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Sort these into living and non-living: snail, stone, sunflower, bicycle, fish, pencil. Explain how you sorted them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sorting living things",
                statement: "Use the features of living things.",
              },
            ],
            steps: [
              {
                reasoning: "Living: snail, sunflower, fish.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Non-living: stone, bicycle, pencil.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Explanation uses grow/food/reproduce features.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Living: snail, sunflower, fish; non-living: stone, bicycle, pencil",
          },
        },
        {
          id: "cips-u1-s1-lv-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a plant is a living thing even though it cannot move from place to place.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Grows, needs food and water, can reproduce.",
              },
            ],
            steps: [
              {
                reasoning: "A plant grows from a seed into an adult.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It needs water, air and sunlight to make food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It makes seeds so it can reproduce.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Moving is not needed to be living — plants respond to light instead.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "It grows, needs water/sunlight and makes seeds",
          },
        },
        {
          id: "cips-u1-s1-lv-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What do ALL living things do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Grow and can reproduce" },
              { id: "b", text: "Live in water" },
              { id: "c", text: "Fly" },
              { id: "d", text: "Have fur" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living thing",
                statement: "Grows, needs food and water, can reproduce.",
              },
            ],
            steps: [
              {
                reasoning: "All living things grow and can reproduce.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Grow and can reproduce",
          },
        },
        {
          id: "cips-u1-s1-lv-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A baby plant grows from a seed. Describe what it needs at each stage of its life to stay alive.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Water, sunlight, air, nutrients.",
              },
            ],
            steps: [
              {
                reasoning: "The seed needs water and warmth to germinate.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The seedling needs sunlight, water and nutrients from soil.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The adult plant keeps needing these to grow and make seeds.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Water, sunlight and nutrients at every stage",
          },
        },
      ],
    },
    {
      id: "cips-u1-s1-plants",
      title: "What plants need",
      skill: "Understand what plants need to grow at Stage 1 level.",
      lesson: {
        sections: [
          {
            heading: "Plant needs",
            body: "Plants need sunlight, water, air and nutrients from soil to grow. Without these, plants cannot survive.",
            figure: acctTable(
              ["What the plant needs", "Where it comes from", "What it is for"],
              [
                ["Sunlight", "The sun", "Leaves make food"],
                ["Water", "Soil and rain", "Carried up the stem"],
                ["Air", "The air around us", "Used to make food"],
                ["Nutrients", "Soil", "Help the plant grow"],
              ],
              {
                caption: "A plant needs all four things to stay healthy.",
              },
            ),
          },
          {
            heading: "Plant parts",
            body: "Roots take in water from soil. The stem carries water to leaves. Leaves use sunlight to make food. Flowers make seeds.",
            figure: plantFigure(),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What would happen to a plant if it got no water?",
          solution:
            "The plant would wilt and eventually die because roots cannot take in water.",
          figure: acctTable(
            ["What the plant gets", "Healthy plant", "Plant with no water"],
            [
              ["Water", "Roots take it in", "Roots get none"],
              ["Leaves", "Stay firm and green", "Wilt and droop"],
              ["Growth", "Keeps growing", "Stops, then the plant dies"],
            ],
            {
              caption:
                "Water is needed at every stage — no water, no healthy plant.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u1-s1-pl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do plants need to grow?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only soil" },
              { id: "b", text: "Only air" },
              { id: "c", text: "Water and sunlight" },
              { id: "d", text: "Only sunlight" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Water, sunlight, air, nutrients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plants need water and sunlight (plus air and nutrients).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Water and sunlight",
          },
        },
        {
          id: "cips-u1-s1-pl-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What part of a plant takes in water from the soil?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stem" },
              { id: "b", text: "Leaves" },
              { id: "c", text: "Roots" },
              { id: "d", text: "Flowers" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Roots",
                statement: "Roots absorb water and nutrients.",
              },
            ],
            steps: [
              {
                reasoning: "Roots take in water from the soil.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Roots",
          },
        },
        {
          id: "cips-u1-s1-pl-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why do plants need sunlight?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Photosynthesis",
                statement: "Plants use sunlight to make food.",
              },
            ],
            steps: [
              {
                reasoning: "Plants use sunlight to make their own food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Without sunlight they cannot grow properly.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "To make food",
          },
        },
        {
          id: "cips-u1-s1-pl-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "A plant is not growing well. Give two possible reasons why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Plant health",
                statement: "Check water, sunlight, nutrients.",
              },
            ],
            steps: [
              {
                reasoning: "It may not be getting enough water.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It may not be getting enough sunlight.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The soil may lack nutrients.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. not enough water or sunlight",
          },
        },
        {
          id: "cips-u1-s1-pl-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which part of a plant makes food using sunlight?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stem" },
              { id: "b", text: "Flowers" },
              { id: "c", text: "Roots" },
              { id: "d", text: "Leaves" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Leaves",
                statement: "Leaves use sunlight to make food.",
              },
            ],
            steps: [
              {
                reasoning: "Leaves make food using sunlight.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Leaves",
          },
        },
        {
          id: "cips-u1-s1-pl-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which part of a plant makes seeds?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Roots" },
              { id: "b", text: "Leaves" },
              { id: "c", text: "Flowers" },
              { id: "d", text: "Stem" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Flowers",
                statement: "Flowers make seeds.",
              },
            ],
            steps: [
              { reasoning: "Flowers make seeds.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Flowers",
          },
        },
        {
          id: "cips-u1-s1-pl-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two things a plant needs to stay healthy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Water, sunlight, air, nutrients.",
              },
            ],
            steps: [
              {
                reasoning: "Any two of water, sunlight, air or nutrients.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Second correct need named.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. water and sunlight",
          },
        },
        {
          id: "cips-u1-s1-pl-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does the stem of a plant do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carries water to the leaves" },
              { id: "b", text: "Takes in water from soil" },
              { id: "c", text: "Makes seeds" },
              { id: "d", text: "Absorbs sunlight" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stem",
                statement: "The stem carries water to the leaves.",
              },
            ],
            steps: [
              {
                reasoning: "The stem carries water from roots to leaves.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Carries water to the leaves",
          },
        },
        {
          id: "cips-u1-s1-pl-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why do the roots of a plant need to be in soil?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Roots",
                statement: "Roots absorb water and nutrients from soil.",
              },
            ],
            steps: [
              {
                reasoning: "Roots take in water from the soil.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They also absorb nutrients from the soil.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "To take in water and nutrients",
          },
        },
        {
          id: "cips-u1-s1-pl-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A plant needs sunlight, water, air and nutrients. How many needs is that in total?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "needs" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Sunlight, water, air, nutrients.",
              },
            ],
            steps: [
              {
                reasoning: "Count: sunlight, water, air, nutrients = 4.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u1-s1-pl-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What happens to a plant that gets no water for a long time?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It makes more seeds" },
              { id: "b", text: "It wilts and may die" },
              { id: "c", text: "It grows faster" },
              { id: "d", text: "Nothing changes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Without water a plant wilts and can die.",
              },
            ],
            steps: [
              {
                reasoning: "Without water the plant wilts and eventually dies.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "It wilts and may die",
          },
        },
        {
          id: "cips-u1-s1-pl-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Name the four main parts of a plant and state what each one does.",
          figure: plantFigure({
            caption: "Use the diagram to help you name each part and its job.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant parts",
                statement:
                  "Roots absorb water; stem carries it; leaves make food; flowers make seeds.",
              },
            ],
            steps: [
              {
                reasoning: "Roots take in water and nutrients.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Stem carries water to the leaves.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Leaves make food using sunlight.",
                marks: 1,
                markCode: "B",
              },
              { reasoning: "Flowers make seeds.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Roots, stem, leaves, flowers — each with its job",
          },
        },
        {
          id: "cips-u1-s1-pl-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a plant cannot survive if it is kept in a dark cupboard.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sunlight",
                statement: "Plants need sunlight to make food.",
              },
            ],
            steps: [
              {
                reasoning: "Plants need sunlight to make their own food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "A dark cupboard gives no sunlight.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "So the plant cannot make food and will not grow or will die.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "No sunlight means no food, so the plant cannot survive",
          },
        },
        {
          id: "cips-u1-s1-pl-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where do plants get the nutrients they need?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "place" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nutrients",
                statement: "Nutrients come from soil.",
              },
            ],
            steps: [
              {
                reasoning: "Plants get nutrients from the soil — one place.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "From the soil",
          },
        },
        {
          id: "cips-u1-s1-pl-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of these is NOT something a plant needs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Meat" },
              { id: "b", text: "Sunlight" },
              { id: "c", text: "Air" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement: "Water, sunlight, air, nutrients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plants make their own food — they do not need meat.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Meat",
          },
        },
        {
          id: "cips-u1-s1-pl-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "You want to find out if a plant needs sunlight. Describe how you could test this fairly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fair test",
                statement:
                  "Change one thing at a time; keep everything else the same.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use two identical plants and give both the same water and soil.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Put one plant in sunlight and the other in a dark place.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Compare them after some days — the one without sunlight should grow less well.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Grow two identical plants; give one sunlight, one darkness; compare",
          },
        },
        {
          id: "cips-u1-s1-pl-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows the height of two bean plants after 2 weeks. Plant A was kept on a sunny windowsill and watered every day. Plant B was kept in a dark cupboard with no water. Which plant grew taller, and why?",
          figure: acctTable(
            ["Plant", "Where it was kept", "Height after 2 weeks"],
            [
              ["A", "Sunny windowsill, watered daily", "18 cm"],
              ["B", "Dark cupboard, no water", "4 cm"],
            ],
            {
              caption: "Two bean plants looked the same when they started.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant needs",
                statement:
                  "Plants need sunlight, water, air and nutrients to grow.",
              },
            ],
            steps: [
              {
                reasoning: "Plant A grew taller (18 cm).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Plant A had sunlight and water, so it could make food and grow.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Plant B had no sunlight or water, so it could hardly grow.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Plant A — it had sunlight and water, which plants need to grow",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u1-s1-plants-notes",
      title: "Stage 1 plants and animals — revision notes",
      summary: "Living things, plant needs, plant parts.",
      sections: [
        {
          heading: "Living things",
          body: "Grow, need food/water/air, can reproduce. Plants make food from sunlight; animals must eat.",
        },
        {
          heading: "Plant parts",
          body: "Roots absorb water; stem carries it; leaves make food; flowers make seeds.",
        },
      ],
    },
  ],
};
