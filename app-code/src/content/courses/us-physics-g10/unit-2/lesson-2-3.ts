import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson23: Lesson = {
  id: "phys10-u2-lesson-2-3",
  code: "2-3",
  title: "Energy in Earth's Systems",
  goal: "I CAN analyze energy flow through Earth's systems and human technology.",
  standards: ["HS-ESS2-4", "HS-ESS3-4", "HS-ETS1-3"],
  vocabulary: [
    {
      term: "Energy budget",
      definition: "Balance of incoming/outgoing energy.",
    },
    { term: "Greenhouse effect", definition: "Trapped heat warms planet." },
    { term: "Solar input", definition: "Sun's energy driving systems." },
    { term: "Efficiency", definition: "Useful output / input." },
    { term: "Renewable", definition: "Energy that replenishes." },
  ],
  concepts: [
    {
      id: "phys10-u2-energy-systems",
      title: "Energy in Earth's systems",
      skill: "Analyze energy flow and human energy systems.",
      lesson: {
        sections: [
          {
            heading: "Earth's energy budget",
            figure: processFigure(
              [
                {
                  title: "Solar energy in",
                  subtitle: "~340 W/m² absorbed",
                  icon: "zap",
                },
                {
                  title: "Surface warms",
                  subtitle: "Re-radiates infrared",
                  icon: "flask",
                },
                {
                  title: "Greenhouse gases",
                  subtitle: "Trap some outgoing heat",
                  icon: "repeat",
                },
                {
                  title: "Balance",
                  subtitle: "In = out → stable climate",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Earth's energy budget: solar input balanced by outgoing radiation, partly trapped by greenhouse gases.",
              },
            ),
            body: "Earth receives solar energy and radiates it back. Greenhouse gases trap some heat — the greenhouse effect keeps Earth warm enough for life. Imbalance (more in than out) causes warming.",
          },
          {
            heading: "Human energy systems",
            figure: compareTables(
              {
                title: "Fossil fuels",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Source", "Stored chemical energy (coal, oil, gas)"],
                  ["Replenishes?", "No — millions of years"],
                  ["Byproduct", "Adds CO₂ → enhanced greenhouse effect"],
                ],
              },
              {
                title: "Renewables",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Source", "Ongoing flows (sun, wind, water)"],
                  ["Replenishes?", "Yes — naturally"],
                  ["Byproduct", "Little or no CO₂"],
                ],
              },
              { caption: "Fossil fuels vs renewables." },
            ),
            body: "Fossil fuels release stored chemical energy but add CO2. Renewables (solar, wind, hydro) harness ongoing energy flows. Efficiency matters: LED bulbs convert more electricity to light than incandescent.",
          },
        ],
        keyFormulas: [
          { name: "Energy budget", statement: "In = out + stored." },
          { name: "Greenhouse", statement: "Traps outgoing heat." },
          { name: "Efficiency", statement: "Output/input." },
        ],
        workedExample: {
          problem:
            "Why does Earth's surface stay warm at night if the Sun isn't shining?",
          figure: processFigure(
            [
              {
                title: "Daytime",
                subtitle: "Sun heats surface + atmosphere",
                icon: "zap",
              },
              {
                title: "Night falls",
                subtitle: "Surface radiates heat away",
                icon: "arrow-right",
              },
              {
                title: "Heat retained",
                subtitle: "Atmosphere slows cooling",
                icon: "book-open",
              },
            ],
            {
              layout: "row",
              caption:
                "Stored thermal energy and the greenhouse effect keep nights mild.",
            },
          ),
          solution:
            "The atmosphere and surfaces retain thermal energy; greenhouse gases slow heat loss to space.",
        },
      },
      questions: [
        {
          id: "phys10-u2-energy-systems-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The greenhouse effect ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "cools Earth",
              },
              {
                id: "b",
                text: "traps heat warming the planet",
              },
              {
                id: "c",
                text: "blocks all sunlight",
              },
              {
                id: "d",
                text: "only happens in greenhouses",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Greenhouse effect",
                statement: "Gases trap outgoing heat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Greenhouse gases trap some outgoing heat, warming Earth's surface.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** traps heat warming the planet",
            commonErrors: ["Thinking it only happens in greenhouses."],
          },
        },
        {
          id: "phys10-u2-energy-systems-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a renewable energy source?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "coal",
              },
              {
                id: "b",
                text: "natural gas",
              },
              {
                id: "c",
                text: "solar",
              },
              {
                id: "d",
                text: "oil",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Renewable",
                statement: "Replenishes naturally.",
              },
            ],
            steps: [
              {
                reasoning: "Solar energy is renewable — the sun keeps shining.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** solar",
            commonErrors: ["Choosing a fossil fuel."],
          },
        },
        {
          id: "phys10-u2-energy-systems-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A device uses 100 J input and produces 25 J useful output. What is its efficiency? (%)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Efficiency",
                answer: 25,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "$25/100 \\times 100 = 25$%.",
              },
            ],
            steps: [
              {
                reasoning: "$25/100 = 0.25 = 25$%.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$25$%",
            commonErrors: ["Reporting 0.25 instead of 25%."],
          },
        },
        {
          id: "phys10-u2-energy-systems-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain the difference between Earth's energy budget being balanced vs imbalanced, and one consequence of imbalance.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy budget",
                statement: "In vs out.",
              },
              {
                kind: "skill",
                name: "Consequence",
                statement: "Imbalance → warming.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Balanced: incoming solar energy equals outgoing heat — stable temperature. Imbalanced: more energy stays than leaves (e.g., enhanced greenhouse effect) → global warming.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balance explained with consequence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Balanced = stable; imbalanced = warming.**",
            commonErrors: ["Not explaining the consequence."],
          },
        },
        {
          id: "phys10-u2-energy-systems-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The energy-flow diagram shows the fate of $100\\ \\text{J}$ of electricity supplied to two light bulbs. Calculate the efficiency of the LED bulb and state which bulb wastes less energy as heat.",
          figure: processFigure(
            [
              {
                title: "LED bulb",
                subtitle: "$20\\ \\text{J}$ light, $80\\ \\text{J}$ heat",
                icon: "zap",
              },
              {
                title: "Incandescent",
                subtitle: "$5\\ \\text{J}$ light, $95\\ \\text{J}$ heat",
                icon: "flask",
              },
            ],
            {
              layout: "row",
              caption:
                "Energy output of $100\\ \\text{J}$ input for two bulb types.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "LED efficiency (%)",
                answer: 20,
                unit: "%",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "$\\text{efficiency} = \\frac{\\text{useful output}}{\\text{input}} \\times 100\\%$",
              },
            ],
            steps: [
              {
                reasoning:
                  "LED useful output is $20\\ \\text{J}$ of light out of $100\\ \\text{J}$ input.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$20/100 \\times 100 = 20\\%$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The LED wastes less: $80\\ \\text{J}$ heat vs $95\\ \\text{J}$ for incandescent.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$20\\%$; the LED wastes less energy as heat.",
            commonErrors: [
              "Using $80\\ \\text{J}$ (heat) as the useful output.",
              "Reporting $0.20$ instead of $20\\%$.",
            ],
          },
        },
      ],
    },
  ],
};
