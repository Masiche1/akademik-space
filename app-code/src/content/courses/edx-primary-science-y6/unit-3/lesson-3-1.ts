import type { Lesson } from "../../../types.ts";
import { dataGraph, dissolvingFigure } from "../figures.ts";

export const lesson311: Lesson = {
  id: "edps6-u3-lesson-3-1",
  code: "3-1",
  title: "Separating Mixtures and Solutions",
  goal: "I CAN separate complex mixtures and explain solutions.",
  standards: ["Year 6 Science: Separating mixtures"],
  vocabulary: [
    { term: "Mixture", definition: "Substances not chemically combined." },
    { term: "Solution", definition: "Homogeneous mixture of solute+solvent." },
    { term: "Saturated", definition: "Solution can't dissolve more solute." },
    { term: "Distillation", definition: "Evaporate then condense to purify." },
  ],
  concepts: [
    {
      id: "edps6-u3-separate",
      title: "Separation techniques",
      skill: "Choose and describe separation methods.",
      lesson: {
        sections: [
          {
            heading: "Separation methods",
            body: "**Filtration** (insoluble solid+liquid), **evaporation/crystallisation** (dissolved solid), **distillation** (purify liquid — evaporate+condense), **magnetism** (magnetic+non-magnetic), **sieving** (particle size), **decanting** (pour liquid off), **chromatography** (coloured dyes).",
            figure: dissolvingFigure({ caption: "Separation methods" }),
          },
          {
            heading: "Choosing methods",
            body: "**Insoluble** → filter; **dissolved** → evaporate; **liquid+liquid** → separating funnel (density); **magnetic** → magnet; **dissolved liquid** → distillation.",
            figure: dissolvingFigure({ caption: "Choosing methods" }),
          },
        ],
        keyFormulas: [
          { name: "Filtration", statement: "Insoluble solid" },
          { name: "Distillation", statement: "Purify liquid" },
          { name: "Chromatography", statement: "Separate dyes" },
        ],
        workedExample: {
          problem: "How to purify salt water?",
          solution:
            "Distillation — evaporate water, condense pure water, leaving salt.",
          figure: dissolvingFigure({ caption: "How to purify salt water?" }),
        },
      },
      questions: [
        {
          id: "edps6-u3-sep-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method purifies a liquid by evaporating and condensing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sieving" },
              { id: "b", text: "Filtration" },
              { id: "c", text: "Magnetism" },
              { id: "d", text: "Distillation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Distillation",
                statement: "Evaporate+condense.",
              },
            ],
            steps: [{ reasoning: "Recall method.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Distillation",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "edps6-u3-sep-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a saturated solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Can't dissolve more solute" },
              { id: "b", text: "Pure liquid" },
              { id: "c", text: "No solute" },
              { id: "d", text: "Only water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Saturated",
                statement: "Max solute.",
              },
            ],
            steps: [
              { reasoning: "Recall definition.", marks: 1, markCode: "M" },
              { reasoning: "Answer: max solute.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(a)** Can't dissolve more solute",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edps6-u3-sep-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "How would you separate ink into its different colours?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromatography",
                statement: "Separates dyes by solubility.",
              },
            ],
            steps: [
              { reasoning: "Method identified.", marks: 1, markCode: "M" },
              { reasoning: "Explained.", marks: 1, markCode: "A" },
              { reasoning: "Clear.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Chromatography — different dyes travel different distances on paper",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "edps6-u3-sep-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Design a method to separate a mixture of salt, sand and oil from water.",
          parts: [
            { label: "a", prompt: "First separation", marks: 1 },
            { label: "b", prompt: "Second separation", marks: 1 },
            { label: "c", prompt: "Final recovery", marks: 1 },
            { label: "d", prompt: "All correct", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Separation",
                statement: "Decant oil→filter sand→evaporate salt.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Oil separated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sand filtered.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Salt recovered.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Coherent.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "1. Separate oil with separating funnel. 2. Filter sand. 3. Evaporate water to recover salt",
            commonErrors: ["Incomplete method."],
          },
        },
      ],
    },
    {
      id: "edps6-u3-dissolve",
      title: "Dissolving and Solutions",
      skill: "Explain dissolving and factors affecting it.",
      lesson: {
        sections: [
          {
            heading: "Dissolving",
            body: "**Solute** dissolves in **solvent** → **solution**. **Soluble** substances dissolve; **insoluble** don't. Dissolving speed affected by: **temperature** (hot = faster), **stirring**, **particle size** (smaller = faster), **surface area**.",
            figure: dissolvingFigure({ caption: "Dissolving" }),
          },
          {
            heading: "Solutions",
            body: "Homogeneous (uniform throughout). **Saturated** = can't dissolve more; **concentrated** = lots of solute; **dilute** = little solute. Crystallisation = evaporating to get solid back.",
            figure: dissolvingFigure({ caption: "Solutions" }),
          },
        ],
        keyFormulas: [
          { name: "Solute+solvent", statement: "→ solution" },
          { name: "Saturated", statement: "Max dissolved" },
          { name: "Concentrated/dilute", statement: "Lots/little solute" },
        ],
        workedExample: {
          problem: "Why does salt dissolve faster in hot water?",
          solution: "Heating increases particle energy and movement.",
          figure: dissolvingFigure({ caption: "Why does salt dissolve faster in hot water?" }),
        },
      },
      questions: [
        {
          id: "edps6-u3-di-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solute dissolved in solvent" },
              { id: "b", text: "A gas" },
              { id: "c", text: "An insoluble mixture" },
              { id: "d", text: "A solid mixture" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solution",
                statement: "Solute+solvent.",
              },
            ],
            steps: [
              { reasoning: "Solution defined.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Solute dissolved in solvent",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edps6-u3-di-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which dissolves faster: cold or hot water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both same" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Cold" },
              { id: "d", text: "Hot" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissolving",
                statement: "Hot = faster.",
              },
            ],
            steps: [
              { reasoning: "Recall factor.", marks: 1, markCode: "M" },
              { reasoning: "Answer: hot.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(d)** Hot",
            commonErrors: ["Wrong answer."],
          },
        },
        {
          id: "edps6-u3-di-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Name three factors affecting dissolving rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissolving factors",
                statement: "Temperature, stirring, particle size.",
              },
            ],
            steps: [
              { reasoning: "Factor 1.", marks: 1, markCode: "A" },
              { reasoning: "Factor 2.", marks: 1, markCode: "A" },
              { reasoning: "Factor 3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Temperature, stirring, particle size",
            commonErrors: ["Missing factor."],
          },
        },
        {
          id: "edps6-u3-di-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Design a fair test to investigate how stirring affects dissolving.",
          parts: [
            { label: "a", prompt: "Controls", marks: 1 },
            { label: "b", prompt: "Variable changed", marks: 1 },
            { label: "c", prompt: "What you measure", marks: 1 },
            { label: "d", prompt: "Prediction", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fair test",
                statement: "Same solute/water; vary stirring; time dissolving.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Controls listed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Stirring varied.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Time measured.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Prediction made.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Keep same sugar/water; test stirred vs unstirred; time dissolving; predict stirred = faster",
            commonErrors: ["Unfair test."],
          },
        },
        {
          id: "edps6-u3-di-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Separating Mixtures and Solutions — trial measurements.",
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
