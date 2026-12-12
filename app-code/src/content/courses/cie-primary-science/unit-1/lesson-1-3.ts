import type { Lesson } from "../../../types.ts";
import { acctTable, cycleFigure, processFigure } from "../figures.ts";

export const lesson13: Lesson = {
  id: "cips-u1-lesson-1-3",
  code: "1-3",
  title: "Stage 3 — Life Cycles and Habitats",
  goal: "I CAN describe life cycles and identify habitats.",
  standards: [
    "Cambridge Primary Science 0097 Stage 3: living things",
    "Cambridge Primary Science 0097 framework substrands: 3Bp, 3Be",
  ],
  stage: 3,
  vocabulary: [
    {
      term: "Life cycle",
      definition:
        "The stages a living thing goes through from birth to reproduction.",
    },
    { term: "Habitat", definition: "The natural home of a plant or animal." },
    {
      term: "Metamorphosis",
      definition:
        "A change in body form during a life cycle, like caterpillar to butterfly.",
    },
    {
      term: "Predator",
      definition: "An animal that hunts other animals for food.",
    },
    { term: "Prey", definition: "An animal that is hunted by predators." },
  ],
  concepts: [
    {
      id: "cips-u1-s3-lifecycle",
      title: "Life cycles",
      skill: "Describe life cycles of plants and animals at Stage 3 level.",
      lesson: {
        sections: [
          {
            heading: "Animal life cycles",
            body: "Most animals are born, grow, reproduce and die. Some change form: a butterfly goes egg → caterpillar → chrysalis → adult butterfly.",
            figure: cycleFigure(
              [
                { title: "Egg", detail: "laid on a leaf" },
                { title: "Caterpillar", detail: "hatches and eats leaves" },
                { title: "Chrysalis", detail: "changes inside" },
                { title: "Adult butterfly", detail: "flies and lays eggs" },
              ],
              {
                caption:
                  "The butterfly life cycle — the cycle starts again with eggs.",
              },
            ),
          },
          {
            heading: "Plant life cycles",
            body: "Plants grow from seeds, flower, make seeds and die (annuals) or live for years (perennials).",
            figure: cycleFigure(
              [
                { title: "Seed", detail: "waiting in the soil" },
                { title: "Seedling", detail: "small plant with roots" },
                { title: "Adult plant", detail: "grows tall and strong" },
                { title: "Flower", detail: "makes new seeds" },
              ],
              {
                caption: "A plant's life cycle goes from seed back to seed.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Order the butterfly life cycle: adult, egg, chrysalis, caterpillar.",
          solution: "Egg → caterpillar → chrysalis → adult butterfly.",
          figure: acctTable(
            ["Stage", "What happens"],
            [
              ["1. Egg", "Laid on a leaf"],
              ["2. Caterpillar", "Hatches and eats"],
              ["3. Chrysalis", "Changes inside"],
              ["4. Adult butterfly", "Flies and lays eggs"],
            ],
            {
              caption: "The stages in the correct order.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u1-s3-lc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a life cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The stages from birth to reproduction" },
              { id: "b", text: "What an animal eats" },
              { id: "c", text: "How long an animal lives" },
              { id: "d", text: "Where an animal lives" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Life cycle",
                statement: "Stages from birth to reproduction.",
              },
            ],
            steps: [
              {
                reasoning: "A life cycle describes the stages of development.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Stages of development",
          },
        },
        {
          id: "cips-u1-s3-lc-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What comes first in a plant's life cycle: seed, flower, or seedling?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Seed" },
              { id: "b", text: "Fruit" },
              { id: "c", text: "Seedling" },
              { id: "d", text: "Flower" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant life cycle",
                statement: "Seed → seedling → adult → flower → seed.",
              },
            ],
            steps: [
              { reasoning: "Plants start as seeds.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Seed",
          },
        },
        {
          id: "cips-u1-s3-lc-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Put these in order: chrysalis, egg, adult butterfly, caterpillar.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Butterfly life cycle",
                statement: "Egg → caterpillar → chrysalis → adult.",
              },
            ],
            steps: [
              { reasoning: "Egg comes first.", marks: 1, markCode: "B" },
              {
                reasoning: "Then caterpillar, chrysalis, adult.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Egg, caterpillar, chrysalis, adult",
          },
        },
        {
          id: "cips-u1-s3-lc-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "How is a plant's life cycle different from a butterfly's?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparing life cycles",
                statement: "Identify differences.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plants grow from seeds and do not change body form.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Butterflies undergo metamorphosis (change form).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Both reproduce to continue the cycle.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Plants don't change form; butterflies do",
          },
        },
        {
          id: "cips-u1-s3-lc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is metamorphosis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Where an animal lives" },
              { id: "b", text: "An animal eating its food" },
              { id: "c", text: "An animal sleeping" },
              { id: "d", text: "A change in body form during a life cycle" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metamorphosis",
                statement: "Body form change, e.g. caterpillar to butterfly.",
              },
            ],
            steps: [
              {
                reasoning: "Metamorphosis is a change in body form.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A change in body form",
          },
        },
        {
          id: "cips-u1-s3-lc-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a plant's life cycle, what does the flower produce?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Seeds" },
              { id: "b", text: "Roots" },
              { id: "c", text: "Leaves" },
              { id: "d", text: "Soil" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant life cycle",
                statement: "Flowers make seeds.",
              },
            ],
            steps: [
              { reasoning: "Flowers make seeds.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Seeds",
          },
        },
        {
          id: "cips-u1-s3-lc-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many main stages are in a butterfly's life cycle?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "stages" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Butterfly life cycle",
                statement: "Egg, caterpillar, chrysalis, adult.",
              },
            ],
            steps: [
              { reasoning: "There are 4 stages.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u1-s3-lc-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A frog's life cycle has 3 main stages shown in a model: egg, tadpole, adult frog. If a second model adds a 'tadpole with legs' stage, how many stages are there now?",
          figure: acctTable(
            ["Stage", "What the frog looks like"],
            [
              ["Egg", "Tiny black eggs in water"],
              ["Tadpole", "Swims and has a tail"],
              ["Tadpole with legs", "Growing legs"],
              ["Adult frog", "Hops on land and in water"],
            ],
            {
              caption: "The frog life cycle — count the stages shown.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "stages" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Life cycles",
                statement: "Adding a stage increases the count.",
              },
            ],
            steps: [
              { reasoning: "$3 + 1 = 4$.", marks: 1, markCode: "M" },
              { reasoning: "There are now 4 stages.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u1-s3-lc-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which stage of a butterfly's life cycle comes after the egg?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Caterpillar" },
              { id: "b", text: "Chrysalis" },
              { id: "c", text: "Seed" },
              { id: "d", text: "Adult butterfly" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Butterfly life cycle",
                statement: "Egg → caterpillar → chrysalis → adult.",
              },
            ],
            steps: [
              {
                reasoning: "The caterpillar hatches from the egg.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Caterpillar",
          },
        },
        {
          id: "cips-u1-s3-lc-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name the four stages of a plant's life cycle in order.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant life cycle",
                statement: "Seed → seedling → adult plant → flower → seed.",
              },
            ],
            steps: [
              {
                reasoning: "Seed germinates into a seedling.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Seedling grows into adult plant that flowers and makes seeds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Seed → seedling → adult plant → flower → seed",
          },
        },
        {
          id: "cips-u1-s3-lc-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what happens during the chrysalis stage of a butterfly's life cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chrysalis",
                statement:
                  "Resting stage where caterpillar changes into butterfly.",
              },
            ],
            steps: [
              {
                reasoning: "The caterpillar forms a chrysalis (pupa).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inside, the body changes completely — metamorphosis.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Finally an adult butterfly emerges.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Caterpillar → chrysalis → changes inside → adult butterfly",
          },
        },
        {
          id: "cips-u1-s3-lc-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which living thing does NOT change its body form during its life cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Butterfly" },
              { id: "b", text: "Beetle" },
              { id: "c", text: "Frog" },
              { id: "d", text: "Oak tree" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metamorphosis",
                statement: "Some animals change form; plants don't.",
              },
            ],
            steps: [
              {
                reasoning: "The oak tree grows but does not change body form.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Oak tree",
          },
        },
        {
          id: "cips-u1-s3-lc-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A survey tracks 5 plant life cycles. 3 plants flowered and made seeds, and 2 died before flowering. What is the total number of plants tracked?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "plants" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Life cycles",
                statement: "Total = flowered + died.",
              },
            ],
            steps: [
              { reasoning: "$3 + 2 = 5$.", marks: 1, markCode: "M" },
              {
                reasoning: "Total tracked = 5 plants.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cips-u1-s3-lc-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A student says 'a caterpillar and a butterfly are different animals'. Explain why this is wrong using the idea of a life cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Life cycle",
                statement: "Different stages of the same life cycle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A caterpillar is a stage in the butterfly's life cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It changes into a chrysalis then an adult butterfly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They are the same animal at different life stages.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Same animal — caterpillar is an earlier life stage",
          },
        },
        {
          id: "cips-u1-s3-lc-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What do annual plants do at the end of their life?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Die after making seeds" },
              { id: "b", text: "Turn into animals" },
              { id: "c", text: "Stop growing forever" },
              { id: "d", text: "Live for many years" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Annuals",
                statement:
                  "Plants that live one year, flower, make seeds, die.",
              },
            ],
            steps: [
              {
                reasoning: "Annuals flower, make seeds and die within a year.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Die after making seeds",
          },
        },
        {
          id: "cips-u1-s3-lc-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define 'life cycle'. (b) Order the butterfly life cycle. (c) What is metamorphosis and give an example. (d) Name the stages of a plant's life cycle. (e) What does a flower produce? (f) How does a plant's life cycle differ from a butterfly's? (g) What is the difference between an annual and a perennial plant? (h) Explain why reproduction is important in a life cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Life cycles",
                statement: "Integrated Stage 3 life cycle answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Stages a living thing goes through from birth to reproduction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) Egg → caterpillar → chrysalis → adult butterfly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) Body form change; e.g. caterpillar to butterfly or tadpole to frog.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(d) Seed → seedling → adult plant → flower → seed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(e) Seeds.", marks: 1, markCode: "M" },
              {
                reasoning: "(f) Plants don't change body form; butterflies do.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(g) Annuals live one year; perennials live for years.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Reproduction makes new individuals so the species continues.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Definition, butterfly order, metamorphosis, plant stages, flower→seeds, plant vs butterfly, annual/perennial, reproduction's role.",
          },
        },
      ],
    },
    {
      id: "cips-u1-s3-habitat",
      title: "Habitats and food chains",
      skill: "Identify habitats and describe food chains at Stage 3 level.",
      lesson: {
        sections: [
          {
            heading: "Habitats",
            body: "A habitat is where a plant or animal lives. Different habitats support different life: a pond has fish and frogs; a desert has cacti and camels.",
            figure: acctTable(
              ["Habitat", "Example plants/animals"],
              [
                ["Pond", "Fish, frogs, water plants"],
                ["Desert", "Cacti, camels, snakes"],
                ["Arctic", "Polar bears, seals"],
                ["Rainforest", "Monkeys, parrots, many plants"],
              ],
              {
                caption:
                  "Each habitat suits the living things that live there.",
              },
            ),
          },
          {
            heading: "Food chains",
            body: "A food chain shows who eats whom. Grass → rabbit → fox. Arrows point from food to eater.",
            figure: processFigure(
              [
                { title: "Grass", detail: "makes its own food" },
                { title: "Rabbit", detail: "eats the grass" },
                { title: "Fox", detail: "eats the rabbit" },
              ],
              {
                layout: "row",
                caption:
                  "Arrows point from the food to the animal that eats it.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What is the habitat of a frog?",
          solution: "A pond or wetland — frogs need water to live and breed.",
          figure: acctTable(
            ["Animal", "Habitat", "Why it suits it"],
            [
              ["Frog", "Pond or wetland", "Needs water to live and breed"],
              ["Fish", "Pond or sea", "Needs water to breathe"],
              ["Polar bear", "Arctic", "Thick fur keeps it warm"],
              ["Camel", "Desert", "Can go a long time without water"],
            ],
            {
              caption: "A habitat provides what the animal needs.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u1-s3-ha-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a habitat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Where a plant or animal lives" },
              { id: "b", text: "What an animal eats" },
              { id: "c", text: "When an animal sleeps" },
              { id: "d", text: "How an animal moves" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat",
                statement: "Natural home of a living thing.",
              },
            ],
            steps: [
              {
                reasoning: "A habitat is the natural home.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Natural home",
          },
        },
        {
          id: "cips-u1-s3-ha-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Name a habitat where you might find a polar bear.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Arctic" },
              { id: "b", text: "Pond" },
              { id: "c", text: "Rainforest" },
              { id: "d", text: "Desert" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat",
                statement: "Polar bears live in cold Arctic regions.",
              },
            ],
            steps: [
              {
                reasoning: "Polar bears live in the Arctic.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Arctic",
          },
        },
        {
          id: "cips-u1-s3-ha-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the food chain grass → rabbit → fox, what does the fox eat?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chain",
                statement: "Arrows point from food to eater.",
              },
            ],
            steps: [
              {
                reasoning: "The arrow points from rabbit to fox.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The fox eats the rabbit.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "The rabbit",
          },
        },
        {
          id: "cips-u1-s3-ha-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "What might happen to a habitat if all the plants died?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chains",
                statement: "Plants support the whole chain.",
              },
            ],
            steps: [
              {
                reasoning: "Animals that eat plants would lose food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Predators would also lose food.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The whole habitat would be affected.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Animals would lose food and struggle",
          },
        },
        {
          id: "cips-u1-s3-ha-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which habitat would you expect to find a camel?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rainforest" },
              { id: "b", text: "Arctic" },
              { id: "c", text: "Pond" },
              { id: "d", text: "Desert" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat",
                statement: "Deserts support camels and cacti.",
              },
            ],
            steps: [
              { reasoning: "Camels live in deserts.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "Desert",
          },
        },
        {
          id: "cips-u1-s3-ha-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a food chain, what do the arrows show?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Who eats whom — from food to eater" },
              { id: "b", text: "Where animals sleep" },
              { id: "c", text: "The size of animals" },
              { id: "d", text: "How fast animals run" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chain",
                statement: "Arrows point from food to eater.",
              },
            ],
            steps: [
              {
                reasoning: "Arrows show the flow of food energy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Food to eater",
          },
        },
        {
          id: "cips-u1-s3-ha-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many links are in the food chain: grass → rabbit → fox?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "links" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chain",
                statement: "Count the organisms in the chain.",
              },
            ],
            steps: [
              {
                reasoning: "Grass, rabbit, fox = 3 links.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cips-u1-s3-ha-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A pond food chain has 4 links: algae → water flea → fish → heron. If the fish die out, how many links remain in the chain?",
          figure: processFigure(
            [
              { title: "Algae", detail: "makes its own food" },
              { title: "Water flea", detail: "eats the algae" },
              { title: "Fish", detail: "eats the water flea" },
              { title: "Heron", detail: "eats the fish" },
            ],
            {
              layout: "row",
              caption: "A pond food chain — arrows point from food to eater.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "links" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chains",
                statement: "Removing a link shortens the chain.",
              },
            ],
            steps: [
              { reasoning: "$4 - 1 = 3$.", marks: 1, markCode: "M" },
              { reasoning: "3 links remain.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cips-u1-s3-ha-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the food chain algae → fish, what does the fish eat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nothing" },
              { id: "b", text: "The algae" },
              { id: "c", text: "The water flea only" },
              { id: "d", text: "The heron" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chain",
                statement: "Arrows point from food to eater.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The arrow points from algae to fish, so fish eats algae.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The algae",
          },
        },
        {
          id: "cips-u1-s3-ha-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two animals that might live in a forest habitat.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Habitat",
                statement: "Forest supports trees, birds, mammals.",
              },
            ],
            steps: [
              {
                reasoning: "First forest animal (e.g. squirrel, owl).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second forest animal (e.g. deer, fox).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g. squirrel and owl",
          },
        },
        {
          id: "cips-u1-s3-ha-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what a predator and its prey are, using the fox and rabbit in the food chain grass → rabbit → fox.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Predator and prey",
                statement: "Predator hunts; prey is hunted.",
              },
            ],
            steps: [
              {
                reasoning: "A predator hunts other animals for food.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Prey is the animal that is hunted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The fox is the predator; the rabbit is the prey.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fox = predator, rabbit = prey",
          },
        },
        {
          id: "cips-u1-s3-ha-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which animal is the PREY in the food chain grass → rabbit → fox?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The grass" },
              { id: "b", text: "The rabbit" },
              { id: "c", text: "The fox" },
              { id: "d", text: "None" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Prey",
                statement: "Animal hunted by predators.",
              },
            ],
            steps: [
              {
                reasoning: "The rabbit is hunted by the fox — it is the prey.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The rabbit",
          },
        },
        {
          id: "cips-u1-s3-ha-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a food web survey, 6 animals eat plants and 3 animals eat other animals. What is the total number of animals in the survey?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 9, unit: "animals" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chains",
                statement: "Add the groups for the total.",
              },
            ],
            steps: [
              { reasoning: "$6 + 3 = 9$.", marks: 1, markCode: "M" },
              { reasoning: "Total animals = 9.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "9",
          },
        },
        {
          id: "cips-u1-s3-ha-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A farmer says 'if all the foxes are removed, the rabbits will increase forever'. Explain what would actually happen using the food chain idea.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chains",
                statement: "Removing a predator affects the chain.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without foxes, fewer rabbits are eaten so rabbit numbers may rise at first.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But more rabbits eat more grass, so grass may run out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Then rabbits would starve — numbers cannot rise forever.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rabbits rise then fall as grass runs out",
          },
        },
        {
          id: "cips-u1-s3-ha-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is always at the START of a food chain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A plant" },
              { id: "b", text: "A scavenger" },
              { id: "c", text: "A predator" },
              { id: "d", text: "A carnivore" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food chain",
                statement: "Plants start every food chain.",
              },
            ],
            steps: [
              {
                reasoning: "Plants (producers) start food chains.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "A plant",
          },
        },
        {
          id: "cips-u1-s3-ha-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define habitat. (b) Name two desert and two pond animals. (c) Draw/describe the food chain grass → rabbit → fox and say what each arrow means. (d) Define predator and prey. (e) In grass → rabbit → fox, which is the predator? (f) What happens to the chain if all plants die? (g) What might happen if all foxes are removed? (h) Why do food chains usually start with plants?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Habitats and food chains",
                statement: "Integrated Stage 3 ecology answer.",
              },
            ],
            steps: [
              {
                reasoning: "(a) The natural home of a plant or animal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) e.g. camel, cactus-eater; frog, fish.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Arrows point from food to eater (energy flow).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(d) Predator hunts; prey is hunted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(e) The fox is the predator.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(f) Herbivores lose food; whole chain affected.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) Rabbits may rise then fall as grass runs out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Plants make their own food and provide energy for the whole chain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Habitat def, desert/pond animals, chain arrows, predator/prey, fox=predator, plant loss, fox removal, plants first.",
          },
        },
        {
          id: "cips-u1-s3-ha-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "Look at the food chain in the figure. (a) Which animal eats the caterpillar? (b) What does the arrow between grass and caterpillar show? (c) What might happen to the birds if all the grass died?",
          figure: processFigure(
            [
              { title: "Sun", detail: "gives energy" },
              { title: "Grass", detail: "makes food" },
              { title: "Caterpillar", detail: "eats the grass" },
              { title: "Bird", detail: "eats the caterpillar" },
            ],
            {
              layout: "row",
              caption: "A food chain — read it from left to right.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Food chain",
                statement:
                  "Arrows point from the food to the animal that eats it.",
              },
            ],
            steps: [
              {
                reasoning: "(a) The bird eats the caterpillar.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "(b) The arrow shows the caterpillar eats the grass (energy flows from food to eater).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "(c) Without grass, caterpillars have no food, so birds would have less food and numbers could fall.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) Bird (b) Caterpillar eats grass (c) Birds may lose food and decline",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u1-s3-life-notes",
      title: "Stage 3 life cycles and habitats — revision notes",
      summary: "Life cycles, habitats, food chains, predator and prey.",
      sections: [
        {
          heading: "Life cycles",
          body: "Plants: seed → seedling → adult → flower → seed. Butterflies: egg → caterpillar → chrysalis → adult.",
        },
        {
          heading: "Food chains",
          body: "Arrows point from food to eater. Plants are always at the start of a food chain.",
        },
      ],
    },
  ],
};
