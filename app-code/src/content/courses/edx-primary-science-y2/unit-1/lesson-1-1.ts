import type { Lesson } from "../../../types.ts";
import { acctTable, cycleFigure, dataGraph, processFigure } from "../figures.ts";

export const lesson101: Lesson = {
  id: "edps2-u1-lesson-1-1",
  code: "1-1",
  title: "Classifying Living Things",
  goal: "I CAN classify animals and plants into groups by their features.",
  standards: ["Year 2 Science: Living things"],
  vocabulary: [
    {
      term: "Classify",
      definition: "To sort things into groups by shared features.",
    },
    {
      term: "Mammal",
      definition: "Animal that has fur/hair and feeds babies milk.",
    },
    {
      term: "Bird",
      definition: "Animal with feathers, wings and beak that lays eggs.",
    },
    {
      term: "Reptile",
      definition: "Cold-blooded animal with scales: snake, lizard, turtle.",
    },
  ],
  concepts: [
    {
      id: "edps2-u1-classify",
      title: "Grouping animals",
      skill: "Classify animals by features like covering, birth and habitat.",
      lesson: {
        sections: [
          {
            heading: "Animal groups",
            body: "**Mammals**: fur/hair, feed milk (dog, whale, bat). **Birds**: feathers, wings, beak, lay eggs (eagle, penguin). **Reptiles**: scales, cold-blooded (snake, turtle). **Amphibians**: moist skin, live in water then land (frog). **Fish**: scales, gills, live in water.",
            figure: processFigure([{"title":"Mammals: fur/hair, feed milk (dog…","icon":"arrow-right"},{"title":"Birds: feathers, wings, beak, lay e…","icon":"flask"},{"title":"Reptiles: scales, cold-blooded (sna…","icon":"check-circle"},{"title":"Amphibians: moist skin, live in wat…","icon":"book-open"},{"title":"Fish: scales, gills, live in water.","icon":"leaf"}], { caption: "Animal groups" }),
          },
          {
            heading: "Key features",
            body: "We classify by: body covering (fur, feathers, scales), how they are born (live birth vs eggs), where they live (land, water, air), and what they eat.",
            figure: acctTable(["Key point"], [["We classify by: body covering (fur, feathers, scales), how they are born (live…"]], { caption: "Key features" }),
          },
        ],
        keyFormulas: [
          { name: "Mammal", statement: "Fur + milk" },
          { name: "Bird", statement: "Feathers + beak + eggs" },
          { name: "Reptile/fish", statement: "Scales; cold-blooded / gills" },
        ],
        workedExample: {
          problem: "Is a penguin a bird or a mammal?",
          solution:
            "A bird — it has feathers, a beak and lays eggs, even though it can't fly.",
          figure: acctTable(["Key point"], [["A bird — it has feathers, a beak and lays eggs, even though it can't fly."]], { caption: "Is a penguin a bird or a mammal?" }),
        },
      },
      questions: [
        {
          id: "edps2-u1-cl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which animal is a mammal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Snake" },
              { id: "b", text: "Eagle" },
              { id: "c", text: "Frog" },
              { id: "d", text: "Dog" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Mammal", statement: "Fur + milk." },
            ],
            steps: [
              {
                reasoning: "Dog has fur and feeds milk.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Dog",
            commonErrors: ["Wrong group."],
          },
        },
        {
          id: "edps2-u1-cl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which feature tells you an animal is a bird?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It lives in water" },
              { id: "b", text: "It has scales" },
              { id: "c", text: "It has fur" },
              { id: "d", text: "It has feathers and a beak" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bird features",
                statement: "Feathers + beak.",
              },
            ],
            steps: [
              { reasoning: "Identify bird feature.", marks: 1, markCode: "M" },
              { reasoning: "Answer: feathers/beak.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(d)** It has feathers and a beak",
            commonErrors: ["Wrong feature."],
          },
        },
        {
          id: "edps2-u1-cl-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Classify these as mammal, bird or reptile: whale, sparrow, crocodile.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement: "whale=mammal; sparrow=bird; crocodile=reptile.",
              },
            ],
            steps: [
              { reasoning: "Whale = mammal.", marks: 1, markCode: "A" },
              { reasoning: "Sparrow = bird.", marks: 1, markCode: "A" },
              { reasoning: "Crocodile = reptile.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "whale=mammal, sparrow=bird, crocodile=reptile",
            commonErrors: ["Wrong groups."],
          },
        },
        {
          id: "edps2-u1-cl-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Sort these animals into two groups and justify: bat, eagle, dolphin, penguin.",
          parts: [
            { label: "a", prompt: "Group 1", marks: 1 },
            { label: "b", prompt: "Group 2", marks: 1 },
            { label: "c", prompt: "Criterion used", marks: 1 },
            { label: "d", prompt: "Justification", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement: "Mammals (bat, dolphin) vs birds (eagle, penguin).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mammals correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Birds correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Criterion identified.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Justified.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Mammals: bat, dolphin; birds: eagle, penguin — by body covering/birth",
            commonErrors: ["Wrong grouping or criterion."],
          },
        },
      ],
    },
    {
      id: "edps2-u1-cycle",
      title: "Life cycles",
      skill: "Describe life cycles of animals and plants.",
      lesson: {
        sections: [
          {
            heading: "Animal life cycles",
            body: "**Frog**: egg → tadpole → froglet → adult frog. **Butterfly**: egg → caterpillar → chrysalis → butterfly. **Bird**: egg → chick → adult.",
            figure: cycleFigure([{"title":"Egg"},{"title":"Larva"},{"title":"Pupa"},{"title":"Adult"}], { caption: "Animal life cycles" }),
          },
          {
            heading: "Plant life cycle",
            body: "**Seed** → germination → seedling → adult plant → flower → seeds → new plants. The cycle repeats.",
            figure: cycleFigure([{"title":"Seed"},{"title":"Seedling"},{"title":"Adult plant"},{"title":"Flower and seed"}], { caption: "Plant life cycle" }),
          },
        ],
        keyFormulas: [
          { name: "Frog", statement: "Egg → tadpole → frog" },
          {
            name: "Butterfly",
            statement: "Egg → caterpillar → chrysalis → butterfly",
          },
          { name: "Plant", statement: "Seed → seedling → flower → seeds" },
        ],
        workedExample: {
          problem: "Order the frog life cycle.",
          solution: "Egg → tadpole → froglet → adult frog.",
          figure: cycleFigure([{"title":"Egg"},{"title":"Tadpole"},{"title":"Froglet"},{"title":"Adult frog"}], { caption: "Order the frog life cycle." }),
        },
      },
      questions: [
        {
          id: "edps2-u1-lc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What comes first in a butterfly's life cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Butterfly" },
              { id: "b", text: "Egg" },
              { id: "c", text: "Chrysalis" },
              { id: "d", text: "Caterpillar" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Life cycle",
                statement: "Egg first.",
              },
            ],
            steps: [
              { reasoning: "Egg is first stage.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** Egg",
            commonErrors: ["Wrong stage."],
          },
        },
        {
          id: "edps2-u1-lc-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a tadpole turn into?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Snake" },
              { id: "b", text: "Turtle" },
              { id: "c", text: "Frog" },
              { id: "d", text: "Fish" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Frog cycle",
                statement: "Tadpole → frog.",
              },
            ],
            steps: [
              { reasoning: "Identify change.", marks: 1, markCode: "M" },
              { reasoning: "Answer: frog.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(c)** Frog",
            commonErrors: ["Wrong animal."],
          },
        },
        {
          id: "edps2-u1-lc-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Order the plant life cycle: flower, seed, seedling, adult plant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Plant cycle",
                statement: "seed → seedling → adult → flower.",
              },
            ],
            steps: [
              { reasoning: "Seed first.", marks: 1, markCode: "A" },
              { reasoning: "Seedling next.", marks: 1, markCode: "A" },
              { reasoning: "Adult then flower.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "seed → seedling → adult plant → flower",
            commonErrors: ["Wrong order."],
          },
        },
        {
          id: "edps2-u1-lc-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the frog and butterfly life cycles: what stage do they share?",
          parts: [
            { label: "a", prompt: "Frog stages", marks: 1 },
            { label: "b", prompt: "Butterfly stages", marks: 1 },
            { label: "c", prompt: "Shared stage", marks: 1 },
            { label: "d", prompt: "Difference noted", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Life cycles",
                statement: "Both start as eggs; different middle stages.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Frog stages.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Butterfly stages.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Egg shared.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "Difference noted.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Both start as eggs; frog has tadpole, butterfly has caterpillar/chrysalis",
            commonErrors: ["No comparison."],
          },
        },
      ],
    },
    {
      id: "edps2-u1-habitat",
      title: "Habitats and adaptation",
      skill: "Describe habitats and how animals are adapted to them.",
      lesson: {
        sections: [
          {
            heading: "Habitats",
            body: "**Forest**: trees, shade, many animals. **Desert**: hot, dry, few plants. **Ocean**: salty water, fish/corals. **Pond**: fresh water, frogs/insects. **Polar**: cold, ice, penguins/polar bears.",
            figure: acctTable(["Key point"], [["Forest: trees, shade, many animals."],["Desert: hot, dry, few plants."],["Ocean: salty water, fish/corals."],["Pond: fresh water, frogs/insects."]], { caption: "Habitats" }),
          },
          {
            heading: "Adaptations",
            body: "Animals are adapted to their habitat: camel has humps for fat storage in desert; penguin has feathers for warmth in cold; fish has gills for breathing underwater. Adaptations help survival.",
            figure: acctTable(["Key point"], [["Animals are adapted to their habitat: camel has humps for fat storage in desert…"],["Adaptations help survival."]], { caption: "Adaptations" }),
          },
        ],
        keyFormulas: [
          { name: "Habitat", statement: "Natural home" },
          { name: "Adaptation", statement: "Feature helping survival" },
          { name: "Camouflage", statement: "Blending with surroundings" },
        ],
        workedExample: {
          problem: "How is a camel adapted to the desert?",
          solution:
            "Humps store fat for energy; wide feet for walking on sand; can go long without water.",
          figure: acctTable(["Key point"], [["Humps store fat for energy; wide feet for walking on sand; can go long without…"]], { caption: "How is a camel adapted to the desert?" }),
        },
      },
      questions: [
        {
          id: "edps2-u1-ha-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a habitat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A cage" },
              { id: "b", text: "A food shop" },
              { id: "c", text: "A zoo" },
              { id: "d", text: "An animal's natural home" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat",
                statement: "Natural home.",
              },
            ],
            steps: [
              { reasoning: "Habitat = natural home.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** An animal's natural home",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edps2-u1-ha-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How is a penguin adapted to cold?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Thick feathers and blubber" },
              { id: "b", text: "It has humps" },
              { id: "c", text: "It has gills" },
              { id: "d", text: "It has scales" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Adaptation",
                statement: "Feathers + blubber = warmth.",
              },
            ],
            steps: [
              { reasoning: "Identify adaptation.", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: feathers/blubber.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Thick feathers and blubber",
            commonErrors: ["Wrong adaptation."],
          },
        },
        {
          id: "edps2-u1-ha-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Name one adaptation of a fish for living in water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Adaptation",
                statement: "Gills, fins, streamlined body.",
              },
            ],
            steps: [
              { reasoning: "Adaptation given.", marks: 1, markCode: "A" },
              { reasoning: "Correct for water.", marks: 1, markCode: "A" },
              { reasoning: "Clear.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "e.g. 'Gills for breathing underwater'",
            commonErrors: ["Wrong adaptation."],
          },
        },
        {
          id: "edps2-u1-ha-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how camouflage helps an animal survive, with an example.",
          parts: [
            { label: "a", prompt: "What camouflage is", marks: 1 },
            { label: "b", prompt: "How it helps", marks: 1 },
            { label: "c", prompt: "Example given", marks: 1 },
            { label: "d", prompt: "Full explanation", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Camouflage",
                statement:
                  "Blending with surroundings; hides from predators/prey.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Defined.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Benefit explained.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Example given.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Camouflage blends animal with surroundings, hiding it from predators; e.g. chameleon changes colour",
            commonErrors: ["Incomplete or no example."],
          },
        },
        {
          id: "edps2-u1-ha-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Classifying Living Things — trial measurements.",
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
              { reasoning: "Reads individual values from the graph correctly (e.g. about 2 at trial 1 and 9 at trial 5)", marks: 1, markCode: "B" },
              { reasoning: "Identifies the overall upward trend across the five trials", marks: 1, markCode: "B" },
              { reasoning: "Describes the pattern precisely as an increase/steady rise rather than listing every point", marks: 1, markCode: "B" },
              { reasoning: "Suggests a plausible explanation that links to the increasing pattern", marks: 1, markCode: "R" },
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
