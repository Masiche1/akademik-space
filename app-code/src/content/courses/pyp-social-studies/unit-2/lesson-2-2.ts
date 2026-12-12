import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson22: Lesson = {
  id: "pypss-u2-lesson-2-2",
  code: "2-2",
  title: "Natural and Built Environments",
  goal: "I CAN describe natural environments, compare them with built environments, and explain how people depend on and affect nature.",
  standards: [
    "PYP Social Studies: People and places",
    "PYP transdisciplinary theme: How the World Works",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Natural environment",
      definition:
        "Land, water, air, plants and animals that exist without being made by people.",
    },
    {
      term: "Built environment",
      definition:
        "Places and structures made by people, such as houses, roads and schools.",
    },
    {
      term: "Landform",
      definition:
        "A natural feature of the land, such as a mountain, valley, island or plain.",
    },
    {
      term: "Weather",
      definition:
        "The condition of the air at a place and time, such as sunny, rainy or windy.",
    },
    {
      term: "Climate",
      definition: "The usual weather pattern of a place over a long time.",
    },
    {
      term: "Interdependence",
      definition:
        "The way living things and environments depend on each other.",
    },
  ],
  concepts: [
    {
      id: "pypss-u2-natural-environments",
      title: "Natural environments",
      skill:
        "Describe landforms, water, weather and living things and explain how they shape places and life.",
      lesson: {
        sections: [
          {
            heading: "Nature shapes places",
            body: "Mountains, rivers, deserts, forests and islands create different environments. People build houses, farms and roads differently depending on landforms, water and climate. A river may provide water and transport, while a desert needs careful planning.",
          },
          {
            heading: "Weather and climate",
            body: "**Weather** is what the air is doing today; **climate** is the usual pattern over many years. Weather affects what we wear and do each day, while climate affects what can grow, where people settle and how houses are built.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l22-c1-q1",
          "foundation",
          "Which is a natural environment feature?",
          [
            ["a", "Highway"],
            ["b", "River"],
            ["c", "Shopping centre"],
            ["d", "School building"],
          ],
          "b",
          [
            [
              "definition",
              "Natural environment",
              "Natural environments include land, water, air and living things not made by people.",
            ],
          ],
          [
            [
              "A river is natural; highways, shops and schools are built.",
              1,
              "B",
            ],
          ],
          "**(b)** River",
          ["Confusing built structures with natural features."],
        ),
        openQ(
          "pypss-u2-l22-c1-q2",
          "core",
          2,
          "Explain the difference between weather and climate.",
          [
            [
              "definition",
              "Weather and climate",
              "Weather is short-term; climate is the long-term pattern.",
            ],
          ],
          [
            ["Weather describes conditions now or today.", 1, "M"],
            ["Climate describes what is usual over many years.", 1, "A"],
          ],
          "Weather is today's condition; climate is the typical pattern over a long period.",
          {
            commonErrors: [
              "Using the terms interchangeably.",
              "Saying climate changes daily.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c1-q3",
          "challenge",
          3,
          "Explain how a landform can influence where people settle.",
          [
            [
              "principle",
              "Environment and settlement",
              "People choose places with resources, safety and suitable conditions.",
            ],
            [
              "context",
              "Examples",
              "Rivers give water and transport; mountains may protect; deserts require wells and planning.",
            ],
          ],
          [
            [
              "Landforms provide resources such as water, fertile soil or defence.",
              1,
              "M",
            ],
            [
              "They also create challenges such as flooding, drought or difficult travel.",
              1,
              "M",
            ],
            [
              "Conclude that settlement reflects a balance of benefits and challenges.",
              1,
              "A",
            ],
          ],
          "Landforms offer resources and challenges, so people settle where benefits outweigh difficulties.",
          {
            commonErrors: [
              "Ignoring challenges.",
              "Assuming all environments suit all people equally.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c1-q4",
          "challenge",
          6,
          "Compare a coastal village and a mountain village.",
          [
            [
              "context",
              "Place comparison",
              "Coasts and mountains offer different resources, risks and ways of life.",
            ],
            [
              "principle",
              "Interdependence",
              "People adapt to environments while environments shape choices.",
            ],
          ],
          [
            ["a", "Name one resource each place might offer.", 1, "M"],
            [
              "a",
              "Examples: coast has fish and trade routes; mountains have wood, minerals or cool climate.",
              1,
              "A",
            ],
            ["b", "Name one challenge each place might face.", 1, "M"],
            [
              "b",
              "Examples: coast may face storms; mountains may face landslides or isolation.",
              1,
              "R",
            ],
            [
              "c",
              "Explain how people in each place might adapt differently.",
              1,
              "M",
            ],
            [
              "c",
              "Coastal people may fish and build stilt houses; mountain people may farm terraces or build shelters for cold.",
              1,
              "A",
            ],
          ],
          "(a) Coast: fish/trade; mountains: wood/minerals. (b) Coast: storms; mountains: cold/landslides. (c) Adapt houses, jobs and transport to each environment.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name one resource for each place.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Name one challenge for each place.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Explain one adaptation for each place.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating environments as identical.",
              "Ignoring risks or adaptations.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l22-c1-q5",
          "foundation",
          "Which is a landform?",
          [
            ["a", "Bridge"],
            ["b", "Mountain"],
            ["c", "House"],
            ["d", "Road"],
          ],
          "b",
          [
            [
              "definition",
              "Landform",
              "A landform is a natural feature of the land, such as a mountain, valley or island.",
            ],
          ],
          [
            [
              "A mountain is natural; bridges, houses and roads are built.",
              1,
              "B",
            ],
          ],
          "**(b)** Mountain",
          ["Confusing built structures with natural features."],
        ),
        mcqQ(
          "pypss-u2-l22-c1-q6",
          "foundation",
          "Weather is:",
          [
            ["a", "The usual pattern over many years"],
            ["b", "The condition of the air at a place and time"],
            ["c", "A type of building"],
            ["d", "The soil type"],
          ],
          "b",
          [
            [
              "definition",
              "Weather",
              "Weather is the condition of the air at a place and time, such as sunny or rainy.",
            ],
          ],
          [["Weather describes what the air is doing now or today.", 1, "B"]],
          "**(b)** The condition of the air at a place and time",
          ["Confusing weather with climate."],
        ),
        mcqQ(
          "pypss-u2-l22-c1-q7",
          "core",
          "Why is climate important for where people settle?",
          [
            ["a", "It is not important"],
            ["b", "It affects what can grow and how houses are built"],
            ["c", "Only daily weather matters"],
            ["d", "Climate never matters"],
          ],
          "b",
          [
            [
              "principle",
              "Environment and settlement",
              "People choose places with resources and suitable conditions.",
            ],
          ],
          [
            [
              "Climate shapes farming, building styles and comfort of a place.",
              1,
              "B",
            ],
          ],
          "**(b)** It affects what can grow and how houses are built",
          ["Thinking climate does not affect daily life."],
        ),
        mcqQ(
          "pypss-u2-l22-c1-q8",
          "core",
          "A river provides communities with:",
          [
            ["a", "Only obstacles"],
            ["b", "Water, transport and often fertile soil"],
            ["c", "Nothing useful"],
            ["d", "Only fish to eat"],
          ],
          "b",
          [
            [
              "principle",
              "Environment and settlement",
              "Landforms provide resources such as water, fertile soil and transport routes.",
            ],
          ],
          [
            [
              "Rivers give water, fishing, farming soil and a way to move boats.",
              1,
              "B",
            ],
          ],
          "**(b)** Water, transport and often fertile soil",
          ["Seeing rivers only as problems, not resources."],
        ),
        openQ(
          "pypss-u2-l22-c1-q9",
          "foundation",
          2,
          "Name two natural features and one built feature.",
          [
            [
              "definition",
              "Natural and built environments",
              "Natural features are not made by people; built features are.",
            ],
          ],
          [
            [
              "Name two natural features, such as a river and a mountain.",
              1,
              "M",
            ],
            ["Name one built feature, such as a road or house.", 1, "A"],
          ],
          "Examples: river, mountain, forest (natural); road, house, school (built).",
          {
            commonErrors: [
              "Naming a built feature as natural.",
              "Giving only one of each type.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c1-q10",
          "core",
          3,
          "Explain how weather affects people's daily lives.",
          [
            [
              "context",
              "Weather",
              "Weather changes day to day and affects what people do.",
            ],
            [
              "principle",
              "Environment and life",
              "People adapt clothing, activities and plans to the weather.",
            ],
          ],
          [
            [
              "Weather affects what we wear, such as coats on cold days.",
              1,
              "M",
            ],
            [
              "It affects activities, such as cancelling games in rain.",
              1,
              "M",
            ],
            ["Conclude that weather shapes daily routines and plans.", 1, "A"],
          ],
          "Weather changes what we wear, where we go and what we can do each day.",
          {
            commonErrors: [
              "Confusing weather with climate.",
              "Ignoring daily effects like clothing or activities.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c1-q11",
          "core",
          3,
          "Explain how a desert environment might shape how people live there.",
          [
            [
              "context",
              "Desert environment",
              "Deserts have little rain, hot days and scarce water.",
            ],
            [
              "principle",
              "Environment and adaptation",
              "People adapt homes, food and travel to their environment.",
            ],
          ],
          [
            [
              "Deserts have little water, so people need wells or stored water.",
              1,
              "M",
            ],
            [
              "People may build shaded houses and travel at cooler times.",
              1,
              "M",
            ],
            [
              "Conclude that life in a desert requires careful planning.",
              1,
              "A",
            ],
          ],
          "Desert life needs water planning, shaded homes and adapted activities because water is scarce.",
          {
            commonErrors: [
              "Ignoring water scarcity.",
              "Assuming desert life is the same as elsewhere.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c1-q12",
          "challenge",
          4,
          "Compare an island and a plain. Answer the questions.",
          [
            [
              "context",
              "Place comparison",
              "Islands and plains offer different resources and challenges.",
            ],
            [
              "principle",
              "Interdependence",
              "People adapt to their environment while it shapes their choices.",
            ],
          ],
          [
            ["a", "Name one advantage of each place.", 1, "M"],
            [
              "a",
              "Islands may have fish and beaches; plains may have fertile farmland.",
              1,
              "A",
            ],
            ["b", "Name one challenge of each place.", 1, "M"],
            [
              "b",
              "Islands may be isolated; plains may flood or have few trees.",
              1,
              "R",
            ],
          ],
          "(a) Islands: fish/beaches; plains: farmland. (b) Islands: isolation; plains: flooding or few trees.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name one advantage of each place.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Name one challenge of each place.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating both places as identical.",
              "Ignoring challenges like isolation or flooding.",
            ],
          },
        ),
        {
          id: "pypss-u2-l22-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about natural environments.",
          parts: [
            {
              label: "a",
              prompt:
                "How many landforms are listed: mountain, river, forest, desert?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "It rained on Monday, Wednesday and Friday. On how many days did it rain?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Landform",
                statement:
                  "A landform is a natural feature of the land, such as a mountain, valley or island.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Count the features: mountain, river, forest, desert = 4.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Count the rainy days: Monday, Wednesday, Friday = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 3",
            commonErrors: [
              "Missing one landform when counting.",
              "Counting all weekdays instead of rainy ones.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l22-c1-q14",
          "challenge",
          "Why do many communities settle near rivers?",
          [
            ["a", "Rivers are only pretty"],
            ["b", "Water, transport and fertile land support daily life"],
            ["c", "There is no reason"],
            ["d", "To avoid the land entirely"],
          ],
          "b",
          [
            [
              "principle",
              "Environment and settlement",
              "Rivers provide water, food, transport and fertile soil.",
            ],
          ],
          [
            [
              "Rivers support farming, drinking water and moving boats and goods.",
              1,
              "B",
            ],
          ],
          "**(b)** Water, transport and fertile land support daily life",
          ["Ignoring the practical benefits rivers give."],
        ),
        openQ(
          "pypss-u2-l22-c1-q15",
          "challenge",
          4,
          "Your class is designing houses for a cold mountain region. Suggest two design features and explain why each suits the environment.",
          [
            [
              "context",
              "Building for climate",
              "Houses should suit the local weather and land.",
            ],
            [
              "principle",
              "Environment and adaptation",
              "People adapt buildings to keep warm, safe and comfortable.",
            ],
          ],
          [
            [
              "a",
              "Suggest two features, such as thick walls or sloped roofs.",
              1,
              "M",
            ],
            [
              "a",
              "Give examples like small windows for warmth or stilt houses for snow.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each feature suits a cold mountain climate.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that good design matches the environment's challenges.",
              1,
              "A",
            ],
          ],
          "(a) Thick walls or sloped roofs. (b) Thick walls keep heat; sloped roofs shed snow.",
          {
            parts: [
              { label: "a", prompt: "Suggest two design features.", marks: 2 },
              {
                label: "b",
                prompt: "Explain why each suits the climate.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Features that ignore cold or snow.",
              "Not linking features to the environment.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l22-c1-q16",
          "core",
          "Which statement about climate is true?",
          [
            ["a", "Climate changes every hour"],
            ["b", "Climate is the usual weather pattern over many years"],
            ["c", "Climate is just today's rain"],
            ["d", "Climate only matters to adults"],
          ],
          "b",
          [
            [
              "definition",
              "Climate",
              "Climate is the usual weather pattern of a place over a long time.",
            ],
          ],
          [
            [
              "Climate describes long-term patterns, not daily changes.",
              1,
              "B",
            ],
          ],
          "**(b)** Climate is the usual weather pattern over many years",
          ["Confusing climate with daily weather."],
        ),
      ],
    },
    {
      id: "pypss-u2-human-environment",
      title: "People shaping environments",
      skill:
        "Explain how people use natural resources, build environments and can protect or harm nature.",
      lesson: {
        sections: [
          {
            heading: "People depend on nature",
            body: "Humans need air, water, soil, plants and animals for food, shelter, medicine and energy. Every community uses resources, but resources are limited. Wise use means taking only what is needed and replacing what can be renewed.",
          },
          {
            heading: "People also change nature",
            body: "Farming, building, mining and waste can help people live better but may harm ecosystems. **Sustainable** choices protect nature for future people and animals, such as recycling, planting trees and using less water.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l22-c2-q1",
          "foundation",
          "Which is a natural resource people depend on?",
          [
            ["a", "Plastic bottle"],
            ["b", "Clean water"],
            ["c", "Concrete"],
            ["d", "Glass window"],
          ],
          "b",
          [
            [
              "definition",
              "Natural resource",
              "Natural resources come from nature, such as water, soil, forests and minerals.",
            ],
          ],
          [
            [
              "Water is natural; plastic, concrete and glass are manufactured or built.",
              1,
              "B",
            ],
          ],
          "**(b)** Clean water",
          ["Choosing manufactured products instead of natural resources."],
        ),
        openQ(
          "pypss-u2-l22-c2-q2",
          "core",
          2,
          "Give two examples of sustainable actions that protect the environment.",
          [
            [
              "principle",
              "Sustainability",
              "Sustainable actions meet today's needs without harming future needs.",
            ],
          ],
          [
            ["Name an action such as recycling or planting trees.", 1, "M"],
            [
              "Name a second action such as saving water or walking instead of driving.",
              1,
              "A",
            ],
          ],
          "Examples: recycle, plant trees, save water, use less plastic, walk or cycle.",
          {
            commonErrors: [
              "Naming actions that use more resources.",
              "Only giving one example when two are asked.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c2-q3",
          "challenge",
          3,
          "Explain why human activity can both help and harm the environment.",
          [
            [
              "principle",
              "Human impact",
              "Building and farming can support people, but careless use can damage ecosystems.",
            ],
            [
              "context",
              "Balance",
              "The same resource can be used wisely or wasted.",
            ],
          ],
          [
            ["Human activity provides food, shelter and jobs.", 1, "M"],
            [
              "It can also cause pollution, deforestation or resource loss.",
              1,
              "M",
            ],
            [
              "Conclude that choices determine whether impact is helpful or harmful.",
              1,
              "A",
            ],
          ],
          "Humans need nature for survival, but careless activity can damage it; sustainable choices reduce harm.",
          {
            commonErrors: [
              "Saying humans only harm nature.",
              "Ignoring benefits of human activity.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c2-q4",
          "challenge",
          6,
          "A community plans to cut down trees to build houses.",
          [
            [
              "context",
              "Development decision",
              "Tree removal affects shade, air, wildlife and future resources.",
            ],
            [
              "principle",
              "Sustainability",
              "Decisions should balance immediate needs with long-term environmental health.",
            ],
          ],
          [
            ["a", "Name two benefits of building houses.", 1, "M"],
            ["a", "Examples: more homes, jobs or community growth.", 1, "A"],
            ["b", "Name two harms of cutting the trees.", 1, "M"],
            [
              "b",
              "Examples: less shade, loss of habitat, more erosion or fewer resources.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one sustainable alternative and evaluate it.",
              1,
              "M",
            ],
            [
              "c",
              "Example: build on already cleared land, plant new trees or use fewer trees.",
              1,
              "A",
            ],
          ],
          "(a) More homes, jobs, growth. (b) Less shade, habitat loss, erosion. (c) Use cleared land or replant trees.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              { label: "b", prompt: "Name two harms.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest and evaluate one sustainable alternative.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring long-term effects.",
              "Suggesting no houses at all without balance.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l22-c2-q5",
          "foundation",
          "Which is a natural resource?",
          [
            ["a", "Plastic bottle"],
            ["b", "Soil"],
            ["c", "Glass window"],
            ["d", "Concrete"],
          ],
          "b",
          [
            [
              "definition",
              "Natural resource",
              "Natural resources come from nature, such as water, soil, forests and minerals.",
            ],
          ],
          [
            [
              "Soil is natural; plastic, glass and concrete are manufactured or built.",
              1,
              "B",
            ],
          ],
          "**(b)** Soil",
          ["Choosing manufactured products instead of natural resources."],
        ),
        mcqQ(
          "pypss-u2-l22-c2-q6",
          "foundation",
          "What does 'sustainable' mean?",
          [
            ["a", "Using everything as quickly as possible"],
            ["b", "Meeting today's needs without harming future needs"],
            ["c", "Wasting resources"],
            ["d", "Something only adults do"],
          ],
          "b",
          [
            [
              "definition",
              "Sustainability",
              "Sustainable choices protect nature for future people and animals.",
            ],
          ],
          [
            [
              "Sustainability means using resources wisely so they last.",
              1,
              "B",
            ],
          ],
          "**(b)** Meeting today's needs without harming future needs",
          ["Thinking sustainable means using more or faster."],
        ),
        mcqQ(
          "pypss-u2-l22-c2-q7",
          "core",
          "Why are natural resources limited?",
          [
            ["a", "They are unlimited"],
            ["b", "Nature cannot replace them all quickly"],
            ["c", "People never use them"],
            ["d", "Resources never run out"],
          ],
          "b",
          [
            [
              "principle",
              "Limited resources",
              "Resources are limited, so wise use means taking only what is needed.",
            ],
          ],
          [
            [
              "Some resources take long to renew, so wasting them harms the future.",
              1,
              "B",
            ],
          ],
          "**(b)** Nature cannot replace them all quickly",
          ["Assuming resources are unlimited."],
        ),
        mcqQ(
          "pypss-u2-l22-c2-q8",
          "core",
          "Which action protects the environment?",
          [
            ["a", "Leaving taps running"],
            ["b", "Recycling and saving water"],
            ["c", "Throwing litter on the ground"],
            ["d", "Wasting paper"],
          ],
          "b",
          [
            [
              "principle",
              "Sustainability",
              "Sustainable actions like recycling and saving water protect nature.",
            ],
          ],
          [
            [
              "Recycling and saving water reduce waste and protect resources.",
              1,
              "B",
            ],
          ],
          "**(b)** Recycling and saving water",
          ["Choosing wasteful actions instead of protective ones."],
        ),
        openQ(
          "pypss-u2-l22-c2-q9",
          "foundation",
          2,
          "Name two natural resources that people need.",
          [
            [
              "definition",
              "Natural resource",
              "Natural resources come from nature, such as water, soil, forests and minerals.",
            ],
          ],
          [
            ["Name one resource, such as clean water or soil.", 1, "M"],
            [
              "Name a second resource, such as forests, air or minerals.",
              1,
              "A",
            ],
          ],
          "Examples: water, soil, forests, air, minerals, sunlight.",
          {
            commonErrors: [
              "Naming manufactured products.",
              "Giving only one resource.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c2-q10",
          "core",
          3,
          "Explain how farming can both help and harm the environment.",
          [
            [
              "principle",
              "Human impact",
              "Farming feeds people but can also damage soil, water and habitats.",
            ],
            [
              "context",
              "Balance",
              "Careful farming protects land; careless farming harms it.",
            ],
          ],
          [
            ["Farming provides food and jobs for communities.", 1, "M"],
            [
              "It can harm the environment through soil loss, water use or clearing land.",
              1,
              "M",
            ],
            [
              "Conclude that careful farming reduces harm while feeding people.",
              1,
              "A",
            ],
          ],
          "Farming feeds people but can damage soil and habitats if done carelessly.",
          {
            commonErrors: [
              "Saying farming only harms nature.",
              "Ignoring the food and jobs it provides.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c2-q11",
          "core",
          3,
          "Describe two ways people can protect nature.",
          [
            [
              "principle",
              "Sustainability",
              "Protecting nature means using resources wisely and reducing harm.",
            ],
          ],
          [
            [
              "Name one protective action, such as recycling or planting trees.",
              1,
              "M",
            ],
            [
              "Name a second action, such as saving water or reducing waste.",
              1,
              "M",
            ],
            [
              "Explain how these actions help nature and future people.",
              1,
              "A",
            ],
          ],
          "Examples: recycle, plant trees, save water, use less plastic, walk instead of driving.",
          {
            commonErrors: [
              "Naming only one action.",
              "Choosing actions that waste resources.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l22-c2-q12",
          "challenge",
          4,
          "A town wants to build a factory near a river. Answer the questions.",
          [
            [
              "context",
              "Development decision",
              "Building near water affects jobs, pollution and the environment.",
            ],
            [
              "principle",
              "Sustainability",
              "Decisions should balance benefits with long-term environmental health.",
            ],
          ],
          [
            ["a", "Name two benefits of building the factory.", 1, "M"],
            [
              "a",
              "Examples: jobs, goods for people or economic growth.",
              1,
              "A",
            ],
            [
              "b",
              "Name two possible harms and one way to reduce them.",
              1,
              "M",
            ],
            [
              "b",
              "Example: pollution or waste can be reduced by cleaning water or using filters.",
              1,
              "R",
            ],
          ],
          "(a) Jobs and goods. (b) Pollution or waste can be reduced with filters and clean disposal.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              {
                label: "b",
                prompt: "Name two harms and one solution.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring pollution risks near water.",
              "Listing harms without solutions.",
            ],
          },
        ),
        {
          id: "pypss-u2-l22-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about protecting the environment.",
          parts: [
            {
              label: "a",
              prompt:
                "A class recycles 4 bins of paper and 3 bins of plastic. How many bins in total?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "One running tap wastes 10 litres. Two running taps waste how many litres?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 7 },
              { label: "b", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sustainability",
                statement:
                  "Sustainable actions meet today's needs without harming future needs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the bins: 4 plus 3 equals 7.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Multiply: 10 litres times 2 equals 20 litres.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 7 (b) 20",
            commonErrors: [
              "Forgetting to add both bin types.",
              "Adding 10 and 2 instead of multiplying.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l22-c2-q14",
          "challenge",
          "Why does 'take only what is needed' matter?",
          [
            ["a", "Resources are unlimited"],
            ["b", "Resources are limited, so wasting harms future people"],
            ["c", "It does not matter"],
            ["d", "Only money matters"],
          ],
          "b",
          [
            [
              "principle",
              "Limited resources",
              "Resources are limited, so wise use protects them for the future.",
            ],
          ],
          [
            [
              "Wasting limited resources means less for future generations.",
              1,
              "B",
            ],
          ],
          "**(b)** Resources are limited, so wasting harms future people",
          ["Thinking resources never run out."],
        ),
        openQ(
          "pypss-u2-l22-c2-q15",
          "challenge",
          4,
          "Your school wants to be more sustainable. Suggest two actions and explain how each protects the environment.",
          [
            [
              "context",
              "School sustainability",
              "Schools can model sustainable choices for students.",
            ],
            [
              "principle",
              "Sustainability",
              "Sustainable actions protect resources for future generations.",
            ],
          ],
          [
            [
              "a",
              "Suggest two realistic actions, such as recycling bins or a school garden.",
              1,
              "M",
            ],
            [
              "a",
              "Give examples like saving water or reducing paper use.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each action protects nature for the future.",
              1,
              "M",
            ],
            [
              "b",
              "Evaluate whether the actions are realistic for the school.",
              1,
              "A",
            ],
          ],
          "(a) Recycling bins or a garden. (b) These reduce waste and teach students to protect resources.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two sustainable actions.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain how each protects the environment.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Actions that are unrealistic for a school.",
              "Not linking actions to environmental protection.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l22-c2-q16",
          "core",
          "Which best describes interdependence?",
          [
            ["a", "People and nature depend on each other"],
            ["b", "Nature depends only on people"],
            ["c", "People need nothing from nature"],
            ["d", "Nothing depends on anything else"],
          ],
          "a",
          [
            [
              "definition",
              "Interdependence",
              "Interdependence is the way living things and environments depend on each other.",
            ],
          ],
          [
            [
              "People need nature for air, water and food; nature is affected by people too.",
              1,
              "B",
            ],
          ],
          "**(a)** People and nature depend on each other",
          ["Thinking people and nature are separate."],
        ),
      ],
    },
  ],
};
