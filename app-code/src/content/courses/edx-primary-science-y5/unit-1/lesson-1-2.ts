import type { Lesson } from "../../../types.ts";
import { acctTable, cycleFigure, dataGraph } from "../figures.ts";

export const lesson152: Lesson = {
  id: "edps5-u1-lesson-1-2",
  code: "1-2",
  title: "Life Cycles: Animals, Plants and Fungi",
  goal: "I CAN describe life cycles including fungi and flowering plants.",
  standards: ["Year 5 Science: Life cycles"],
  vocabulary: [
    { term: "Spore", definition: "Tiny cell that can grow into new organism." },
    { term: "Hypha", definition: "Thread-like structure of fungi." },
    { term: "Pollination", definition: "Pollen transfer for fertilisation." },
    { term: "Dispersal", definition: "Seed spreading method." },
  ],
  concepts: [
    {
      id: "edps5-u1-fungi",
      title: "Fungi life cycles",
      skill: "Describe how fungi reproduce via spores.",
      lesson: {
        sections: [
          {
            heading: "Fungi reproduction",
            body: "Fungi (mushrooms, mould, yeast) reproduce via **spores** — tiny cells that germinate into new fungi. **Mushroom**: spore → mycelium (network of hyphae) → fruiting body (mushroom) → releases spores. **Yeast**: budding reproduction.",
            figure: cycleFigure(
              [
                { title: "Spore", detail: "tiny reproductive cell" },
                { title: "Germination", detail: "spore starts to grow" },
                { title: "Mycelium", detail: "network of hyphae" },
                { title: "Fruiting body", detail: "mushroom releases spores" },
              ],
              {
                caption:
                  "The fungal life cycle is a loop — each mushroom releases spores that start the cycle again.",
              },
            ),
          },
          {
            heading: "Fungi roles",
            body: "**Decomposers**: break down dead matter. **Symbiotic**: mycorrhizal fungi help plants absorb water/nutrients; lichens (fungi+algae) survive harsh environments.",
            figure: acctTable(
              ["Fungal role", "How it works", "Example"],
              [
                ["Decomposer", "Breaks down dead matter, returns nutrients to soil", "Mushrooms on a log"],
                ["Symbiotic (mycorrhiza)", "Fungus trades soil nutrients for plant sugars", "Fungus on plant roots"],
                ["Symbiotic (lichen)", "Fungus + alga share food and shelter", "Crusty growth on rocks"],
              ],
              {
                title: "Roles of fungi",
                caption: "Fungi are not just decomposers — many live in partnership.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Spore", statement: "Fungal reproductive cell" },
          { name: "Mycelium", statement: "Network of hyphae" },
          { name: "Decomposer", statement: "Breaks down dead matter" },
        ],
        workedExample: {
          problem: "How does a mushroom reproduce?",
          solution:
            "Releases spores from its gills that grow into new mycelium.",
          figure: acctTable(
            ["Stage", "What happens"],
            [
              ["Spore released", "Tiny cell lands on suitable material"],
              ["Germination", "Spore grows a thread (hypha)"],
              ["Mycelium forms", "Hyphae spread through the food source"],
              ["Fruiting body", "Mushroom grows and releases new spores"],
            ],
            {
              title: "Mushroom reproduction",
              caption:
                "The visible mushroom is only the fruiting body — most of the fungus is the hidden mycelium.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edps5-u1-fu-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How do fungi reproduce?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Spores" },
              { id: "b", text: "Eggs" },
              { id: "c", text: "Seeds" },
              { id: "d", text: "Budding only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fungi",
                statement: "Reproduce via spores.",
              },
            ],
            steps: [{ reasoning: "Fungi = spores.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Spores",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "edps5-u1-fu-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is mycelium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A spore" },
              { id: "b", text: "Network of hyphae underground" },
              { id: "c", text: "A fruiting body" },
              { id: "d", text: "A mushroom's cap" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mycelium",
                statement: "Network of hyphae.",
              },
            ],
            steps: [
              { reasoning: "Recall definition.", marks: 1, markCode: "M" },
              { reasoning: "Answer: hyphae network.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(b)** Network of hyphae underground",
            commonErrors: ["Confused with mushroom."],
          },
        },
        {
          id: "edps5-u1-fu-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the role of fungi as decomposers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Decomposers",
                statement: "Break down dead matter, recycle nutrients.",
              },
            ],
            steps: [
              { reasoning: "Role identified.", marks: 1, markCode: "M" },
              { reasoning: "Explained.", marks: 1, markCode: "A" },
              { reasoning: "Clear.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Fungi break down dead plants/animals, releasing nutrients back into soil for new growth",
            commonErrors: ["Vague role."],
          },
        },
        {
          id: "edps5-u1-fu-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare fungal and plant reproduction.",
          parts: [
            { label: "a", prompt: "Plant method", marks: 1 },
            { label: "b", prompt: "Fungal method", marks: 1 },
            { label: "c", prompt: "Similarity", marks: 1 },
            { label: "d", prompt: "Difference", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reproduction",
                statement: "Plants=seeds; fungi=spores.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Plant method.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fungal method.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Similarity noted.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Difference noted.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Both reproduce to spread; plants use seeds from flowers, fungi use spores — no flowers or seeds needed",
            commonErrors: ["No comparison."],
          },
        },
      ],
    },
    {
      id: "edps5-u1-plantlife",
      title: "Plant life cycles and growth",
      skill: "Describe complete plant life cycle and growth requirements.",
      lesson: {
        sections: [
          {
            heading: "Complete cycle",
            body: "**Seed → germination → seedling → mature plant → flower → pollination → fertilisation → fruit/seed → dispersal → new plant**. Some plants reproduce asexually (runners, tubers, bulbs) without seeds.",
            figure: cycleFigure(
              [
                { title: "Seed", detail: "dry and dormant" },
                { title: "Germination", detail: "water + warmth + oxygen" },
                { title: "Seedling", detail: "first leaves grow" },
                { title: "Mature plant", detail: "flowers and fruit form" },
                { title: "Dispersal", detail: "seeds spread to new places" },
              ],
              {
                caption:
                  "A complete plant life cycle loops from seed back to seed.",
              },
            ),
          },
          {
            heading: "Growth requirements",
            body: "Plants need **light** (photosynthesis), **water** (transport + photosynthesis), **carbon dioxide**, **minerals** (nitrates for protein, phosphates for roots, potassium for flowers), **warmth**. Lack of any limits growth.",
            figure: acctTable(
              ["Requirement", "What it is used for"],
              [
                ["Light", "Photosynthesis — making food"],
                ["Water", "Photosynthesis and transporting minerals"],
                ["Carbon dioxide", "Raw material for photosynthesis"],
                ["Nitrates", "Making protein for growth"],
                ["Phosphates", "Healthy roots and flowers"],
                ["Potassium", "Strong stems and disease resistance"],
                ["Warmth", "Speed of growth and germination"],
              ],
              {
                title: "What plants need to grow",
                caption: "Missing any one requirement limits how well a plant grows.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Germination", statement: "Water+warmth+oxygen" },
          { name: "Photosynthesis", statement: "Light+water+CO₂" },
          { name: "Minerals", statement: "Nitrates, phosphates, potassium" },
        ],
        workedExample: {
          problem: "Why do plants need nitrates?",
          solution:
            "For protein production — needed for growth and leaf development.",
          figure: acctTable(
            ["Mineral", "Job in the plant"],
            [
              ["Nitrates", "Make protein — needed for growth and new leaves"],
              ["Phosphates", "Support root growth and flowers"],
              ["Potassium", "Help the plant resist disease"],
            ],
            {
              title: "Plant minerals",
              caption:
                "Each mineral has a different job — a shortage shows as a specific problem.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edps5-u1-pl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do plants need for photosynthesis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Light, water and carbon dioxide" },
              { id: "b", text: "Only soil" },
              { id: "c", text: "Oxygen" },
              { id: "d", text: "Only water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Photosynthesis",
                statement: "Needs light+water+CO₂.",
              },
            ],
            steps: [
              { reasoning: "Ingredients identified.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Light, water and carbon dioxide",
            commonErrors: ["Missing ingredient."],
          },
        },
        {
          id: "edps5-u1-pl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What are nitrates needed for in plants?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Flower colour" },
              { id: "b", text: "Protein production and growth" },
              { id: "c", text: "Water transport" },
              { id: "d", text: "Making leaves green" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nitrates",
                statement: "For protein/growth.",
              },
            ],
            steps: [
              { reasoning: "Recall role.", marks: 1, markCode: "M" },
              { reasoning: "Answer: protein/growth.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(b)** Protein production and growth",
            commonErrors: ["Wrong role."],
          },
        },
        {
          id: "edps5-u1-pl-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Put in order: flower, seed, seedling, mature plant, fruit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Plant cycle",
                statement: "Seed→seedling→mature→flower→fruit/seed.",
              },
            ],
            steps: [
              { reasoning: "Start correct.", marks: 1, markCode: "A" },
              { reasoning: "Middle correct.", marks: 1, markCode: "A" },
              { reasoning: "End correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Seed → seedling → mature plant → flower → fruit → seed",
            commonErrors: ["Wrong order."],
          },
        },
        {
          id: "edps5-u1-pl-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A plant is grown in complete darkness. Predict and explain what happens.",
          parts: [
            { label: "a", prompt: "Immediate effect", marks: 1 },
            { label: "b", prompt: "Longer-term effect", marks: 1 },
            { label: "c", prompt: "Why", marks: 1 },
            { label: "d", prompt: "Full prediction", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Light requirement",
                statement: "No light → no photosynthesis → no food.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Immediate effect.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Long-term effect.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Reason explained.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Coherent.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Plant becomes pale (etiolated) then dies — no light means no photosynthesis to make food",
            commonErrors: ["No photosynthesis link."],
          },
        },
        {
          id: "edps5-u1-pl-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two identical bean seedlings were grown for four weeks: one in normal light and one kept in a dark cupboard. The graph shows their heights each week. Use the graph to answer the questions.",
          figure: dataGraph(
            [
              [0, 2],
              [1, 3],
              [2, 3],
              [3, 2],
              [4, 1],
            ],
            {
              x: [0, 5],
              y: [0, 10],
              label: "dark cupboard height (cm)",
              caption:
                "Height of the seedling in the dark cupboard over four weeks; the lit seedling reached 12 cm.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe what happened to the dark seedling's height", marks: 1 },
            { label: "b", prompt: "Compare it with the lit seedling", marks: 1 },
            { label: "c", prompt: "Explain the difference using photosynthesis", marks: 1 },
            { label: "d", prompt: "Predict the dark seedling's height in week 5", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Light and growth",
                statement: "No light → no photosynthesis → little or no growth.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Height stayed around 2–3 cm then fell to 1 cm.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lit seedling grew to 12 cm; dark one stayed small.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "No light means no photosynthesis, so no food to grow.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "e.g. below 1 cm or zero — it cannot keep growing without light.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The dark seedling barely grew then shrank, while the lit one reached 12 cm — no light means no photosynthesis to make food",
            commonErrors: ["No photosynthesis link.", "Trend misread."],
          },
        },
      ],
    },
  ],
};
