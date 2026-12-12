import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  alveolusFigure,
  compareTables,
  diffusionFigure,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson71: Lesson = {
  id: "ebi11-u7-lesson-7-1",
  code: "7-1",
  title: "Diffusion",
  goal: "I CAN define diffusion, explain its direction and role in cells, and describe factors affecting its rate.",
  standards: ["4BI1 2.15", "4BI1 2.16"],

  vocabulary: [
    {
      term: "Diffusion",
      definition:
        "Net movement of particles from higher to lower concentration down a concentration gradient.",
    },
    {
      term: "Concentration gradient",
      definition:
        "Difference in concentration of a substance between two regions.",
    },
    {
      term: "Passive process",
      definition: "Movement that does not require energy from respiration.",
    },
    {
      term: "Surface area",
      definition:
        "Area through which substances can move; larger area increases rate.",
    },
    {
      term: "Kinetic energy",
      definition:
        "Energy of movement of particles; increases with temperature.",
    },
    {
      term: "Exchange surface",
      definition: "Thin, large surface across which diffusion occurs.",
    },
  ],
  concepts: [
    {
      id: "ebi11-u7-diffusion",
      title: "Diffusion and its direction",
      skill:
        "Define diffusion and explain why substances move down concentration gradients.",
      lesson: {
        sections: [
          {
            heading: "What diffusion is",
            body: "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient. It is a passive process and needs no energy from respiration. Particles move randomly; net movement is from high to low concentration until equilibrium is reached.",
            figure: diffusionFigure(
              "Diffusion: net movement of particles down a concentration gradient",
            ),
          },
          {
            heading: "Examples in organisms",
            body: "Oxygen diffuses into respiring cells and carbon dioxide diffuses out. Gases diffuse across alveoli and stomata. Dissolved substances diffuse across capillary walls into cells. Diffusion explains gas exchange in lungs, leaves and gills.",
            figure: acctTable(
              ["Substance", "Direction", "Where it happens"],
              [
                ["Oxygen", "Into respiring cells", "Capillaries / alveoli"],
                ["Carbon dioxide", "Out of cells", "Cells → blood → lungs"],
                ["Dissolved substances", "Down gradient", "Capillary walls"],
                ["Gases", "Across thin surfaces", "Alveoli and stomata"],
              ],
              { caption: "Diffusion in living organisms" },
            ),
          },
          {
            heading: "Equilibrium",
            body: "Diffusion continues until concentrations are equal on both sides. Even then particles keep moving randomly, but there is no net movement.",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 12],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [2, 8],
                    [4, 7],
                    [6, 6],
                    [8, 5.5],
                    [10, 5.5],
                  ],
                  color: "#be123c",
                  label: "region A",
                },
                {
                  kind: "points",
                  points: [
                    [0, 1],
                    [2, 3],
                    [4, 4],
                    [6, 5],
                    [8, 5.5],
                    [10, 5.5],
                  ],
                  color: "#0e7490",
                  label: "region B",
                },
              ],
              points: [
                {
                  at: [10, 5.5],
                  label: "equilibrium — equal concentrations",
                  labelOffset: [0, 0.8],
                },
              ],
              caption:
                "Concentration on each side of a membrane over time: the two regions equalise and net movement stops",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Diffusion",
            statement: "High concentration → low concentration; passive",
          },
          {
            name: "Equilibrium",
            statement: "Net movement stops when concentrations equal",
          },
        ],
        workedExample: {
          problem: "Why does oxygen enter respiring cells by diffusion?",
          figure: processFigure(
            [
              {
                title: "O₂ high outside cell",
                subtitle: "oxygen-rich blood / air",
                icon: "droplets",
              },
              {
                title: "Gradient maintained",
                subtitle: "respiration keeps O₂ low inside",
                icon: "zap",
              },
              {
                title: "O₂ diffuses in",
                subtitle: "down the concentration gradient",
                icon: "arrow-right",
              },
            ],
            { caption: "Oxygen diffuses into respiring cells" },
          ),
          solution:
            "Oxygen concentration is higher in blood/tissues outside the cell than inside the respiring cell, so oxygen diffuses down its concentration gradient into the cell.",
        },
      },
      questions: [
        {
          id: "ebi11-u7-diff-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What drives diffusion?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Concentration gradient",
              },
              {
                id: "b",
                text: "Energy from respiration",
              },
              {
                id: "c",
                text: "Cell wall",
              },
              {
                id: "d",
                text: "Osmosis only",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "Net movement down concentration gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Diffusion is driven by concentration gradient.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Concentration gradient",
          },
        },
        {
          id: "ebi11-u7-diff-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Define diffusion.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "Particles move high→low concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Net movement of particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "From higher to lower concentration.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Particles move high→low concentration",
          },
        },
        {
          id: "ebi11-u7-diff-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why diffusion is described as passive.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Passive process",
                statement: "No energy from respiration needed.",
              },
            ],
            steps: [
              {
                reasoning: "Particles move randomly down gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No energy from respiration required.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Movement continues until equilibrium.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Passive = no energy required",
          },
        },
        {
          id: "ebi11-u7-diff-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Give two examples of diffusion in living organisms.",
          figure: acctTable(
            ["Example", "Substance", "Direction"],
            [
              ["Respiring cells", "Oxygen in / CO₂ out", "Into / out of cells"],
              ["Alveoli", "O₂ and CO₂", "Across thin wall"],
              ["Stomata", "Gases", "In and out of leaf"],
              ["Capillaries", "Dissolved substances", "Into cells"],
            ],
            { caption: "Examples of diffusion in organisms" },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion examples",
                statement:
                  "Gases and dissolved substances move down gradients.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen into respiring cells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon dioxide out of cells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gases across alveoli/stomata.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Dissolved substances across capillaries.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Oxygen in; CO2 out; gases across exchange surfaces",
          },
        },
        {
          id: "ebi11-u7-diff-q5",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Explain what happens to diffusion when concentrations become equal on both sides of a membrane.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 12],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [2, 8],
                  [4, 7],
                  [6, 6],
                  [8, 5.5],
                  [10, 5.5],
                ],
                color: "#be123c",
                label: "side A",
              },
              {
                kind: "points",
                points: [
                  [0, 1],
                  [2, 3],
                  [4, 4],
                  [6, 5],
                  [8, 5.5],
                  [10, 5.5],
                ],
                color: "#0e7490",
                label: "side B",
              },
            ],
            caption:
              "Concentrations on each side equalise — net diffusion stops at equilibrium",
          }),
          parts: [
            {
              label: "a",
              prompt: "Explain net movement before equilibrium.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain state at equilibrium.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give example.",
              marks: 1,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion equilibrium",
                statement: "Net movement stops when concentrations equal.",
              },
            ],
            steps: [
              {
                reasoning: "Before equilibrium, net movement is down gradient.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning:
                  "At equilibrium, concentrations equal and net movement stops.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "Example: oxygen across alveolus until blood equilibrates.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
            ],
            finalAnswer: "Diffusion stops net movement at equilibrium",
          },
        },
        {
          id: "ebi11-u7-diff-q6",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Answer all parts. (a) Define diffusion. (b) Explain why it is passive. (c) State direction of net movement. (d) Give two examples. (e) Explain equilibrium. (f) Explain why oxygen enters respiring cells.",
          parts: [
            {
              label: "a",
              prompt: "Definition.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Passive.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Direction.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Examples.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Equilibrium.",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Oxygen entry.",
              marks: 3,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "Passive movement down concentration gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Particles move high→low concentration.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "No energy required.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Down concentration gradient.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning:
                  "Oxygen into cells; CO2 out; gases across alveoli/stomata.",
                marks: 2,
                markCode: "M",
                part: "d",
              },
              {
                reasoning: "Net movement stops when concentrations equal.",
                marks: 2,
                markCode: "M",
                part: "e",
              },
              {
                reasoning:
                  "Oxygen concentration higher outside cell; diffuses into respiring cell.",
                marks: 3,
                markCode: "M",
                part: "f",
              },
            ],
            finalAnswer:
              "Diffusion is passive movement down concentration gradients.",
          },
        },
      ],
    },
    {
      id: "ebi11-u7-diffusion-factors",
      title: "Factors affecting diffusion rate",
      skill:
        "Explain how surface area, distance, temperature and concentration gradient affect diffusion rate.",
      lesson: {
        sections: [
          {
            heading: "Factors",
            body: "Diffusion rate increases with: larger surface area (more membrane for exchange), shorter distance (particles travel less far), higher temperature (particles have more kinetic energy and move faster), and steeper concentration gradient (bigger difference drives faster net movement).",
            figure: acctTable(
              ["Factor", "Effect on rate", "Why"],
              [
                ["Larger surface area", "Increases", "More membrane for exchange"],
                ["Shorter distance", "Increases", "Particles travel less far"],
                ["Higher temperature", "Increases", "More kinetic energy, faster movement"],
                ["Steeper gradient", "Increases", "Bigger concentration difference"],
              ],
              { caption: "Factors affecting the rate of diffusion" },
            ),
          },
          {
            heading: "Surface area to volume ratio",
            body: "Small cells have a large surface-area-to-volume ratio, so substances diffuse quickly. As objects get bigger, volume grows faster than surface area, so the ratio falls. Large organisms need specialised transport systems because diffusion alone is too slow for distant cells.",
            figure: compareTables(
              {
                title: "Small cell",
                columns: ["Measure", "Value"],
                rows: [
                  ["Surface area", "Relatively large"],
                  ["Volume", "Small"],
                  ["SA : V ratio", "Large — fast diffusion"],
                ],
              },
              {
                title: "Large cell / organism",
                columns: ["Measure", "Value"],
                rows: [
                  ["Surface area", "Grows slower than volume"],
                  ["Volume", "Large"],
                  ["SA : V ratio", "Small — diffusion too slow"],
                ],
              },
              { caption: "Surface-area-to-volume ratio falls as size increases" },
            ),
          },
          {
            heading: "Exchange surfaces",
            body: "Efficient exchange surfaces are thin (short diffusion distance), large (large surface area) and well supplied with blood or air (maintains gradient). Alveoli, villi, gills and stomata are examples.",
            figure: alveolusFigure({
              caption: "The alveolus: thin wall, large surface area, rich blood supply",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Diffusion rate",
            statement:
              "Increases with surface area, temperature, gradient; decreases with distance",
          },
          {
            name: "SA:V",
            statement: "Smaller cells have larger surface-area-to-volume ratio",
          },
          {
            name: "Exchange surface",
            statement: "Thin + large + good supply = efficient diffusion",
          },
        ],
        workedExample: {
          problem:
            "Why do small cells exchange substances faster than large cells?",
          figure: compareTables(
            {
              title: "Small cell",
              columns: ["Feature", "Effect"],
              rows: [
                ["SA : V ratio", "Large"],
                ["Membrane per volume", "High"],
                ["Diffusion", "Fast — no transport system needed"],
              ],
            },
            {
              title: "Large cell",
              columns: ["Feature", "Effect"],
              rows: [
                ["SA : V ratio", "Small"],
                ["Membrane per volume", "Low"],
                ["Diffusion", "Too slow — needs transport system"],
              ],
            },
            { caption: "Why small cells exchange faster" },
          ),
          solution:
            "Small cells have a larger surface-area-to-volume ratio, so more membrane is available per unit volume for diffusion.",
        },
      },
      questions: [
        {
          id: "ebi11-u7-factor-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which factor increases diffusion rate?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Steeper concentration gradient",
              },
              {
                id: "b",
                text: "Greater distance",
              },
              {
                id: "c",
                text: "Lower temperature",
              },
              {
                id: "d",
                text: "Smaller surface area",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion factors",
                statement: "Steeper gradient increases rate.",
              },
            ],
            steps: [
              {
                reasoning: "Steeper gradient increases diffusion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Steeper concentration gradient",
          },
        },
        {
          id: "ebi11-u7-factor-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State two factors that affect diffusion rate.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion factors",
                statement: "Surface area, distance, temperature, gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Concentration gradient/surface area/distance.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "Temperature; concentration gradient/surface area/distance",
          },
        },
        {
          id: "ebi11-u7-factor-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why higher temperature increases diffusion rate.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature and diffusion",
                statement:
                  "Higher temperature increases particle kinetic energy.",
              },
            ],
            steps: [
              {
                reasoning: "Particles move faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More collisions with membrane occur.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net movement down gradient increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Higher temperature → faster particle movement → faster diffusion",
          },
        },
        {
          id: "ebi11-u7-factor-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why small cells have an advantage for diffusion.",
          figure: compareTables(
            {
              title: "Small cell",
              columns: ["Feature", "Value"],
              rows: [
                ["Surface area", "Relatively large"],
                ["Volume", "Small"],
                ["SA : V ratio", "Large — fast exchange"],
              ],
            },
            {
              title: "Large cell",
              columns: ["Feature", "Value"],
              rows: [
                ["Surface area", "Grows slowly"],
                ["Volume", "Large"],
                ["SA : V ratio", "Small — slow exchange"],
              ],
            },
            { caption: "Surface-area-to-volume ratio and diffusion" },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SA:V ratio",
                statement:
                  "Small cells have larger surface area relative to volume.",
              },
            ],
            steps: [
              {
                reasoning: "Small cells have larger SA:V ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More membrane per unit volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substances diffuse more quickly.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Large cells need transport systems.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Small cells exchange faster due to SA:V",
          },
        },
        {
          id: "ebi11-u7-factor-q5",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Explain why exchange surfaces such as alveoli are thin and large.",
          figure: alveolusFigure({
            caption: "The alveolus — thin wall, huge surface area, dense capillary network",
          }),
          parts: [
            {
              label: "a",
              prompt: "Explain thin barrier.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain large surface area.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain blood supply.",
              marks: 1,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exchange surface",
                statement:
                  "Thin, large and well-supplied surfaces favour diffusion.",
              },
            ],
            steps: [
              {
                reasoning: "Thin barrier shortens diffusion distance.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Large surface area increases exchange area.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Blood supply maintains concentration gradient.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "Thin + large + supplied = efficient exchange",
          },
        },
        {
          id: "ebi11-u7-factor-q6",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Answer all parts. (a) State four factors affecting diffusion rate. (b) Explain temperature effect. (c) Explain SA:V ratio. (d) Explain why large organisms need transport systems. (e) Describe features of efficient exchange surface. (f) Give one example.",
          parts: [
            {
              label: "a",
              prompt: "Factors.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Temperature.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "SA:V.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Large organisms.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Exchange surface.",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Example.",
              marks: 1,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion factors",
                statement:
                  "Rate depends on gradient, temperature, area and distance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Surface area, distance, temperature, concentration gradient.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning:
                  "Higher temperature increases kinetic energy and collisions.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Small cells have larger SA:V ratio.",
                marks: 2,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Diffusion too slow for distant cells.",
                marks: 1,
                markCode: "R",
                part: "d",
              },
              {
                reasoning: "Thin, large, moist, well-supplied.",
                marks: 2,
                markCode: "M",
                part: "e",
              },
              {
                reasoning: "Example: alveoli, villi, gills, stomata.",
                marks: 1,
                markCode: "B",
                part: "f",
              },
            ],
            finalAnswer:
              "Diffusion rate depends on gradient, temperature, surface area and distance.",
          },
        },
        {
          id: "ebi11-u7-factor-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "The graph shows how the rate of diffusion changes with the concentration gradient across a membrane. Answer all parts.",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 16],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 2],
                  [2, 4],
                  [4, 8],
                  [6, 12],
                  [8, 16],
                ],
                color: "#0e7490",
                label: "diffusion rate",
              },
            ],
            points: [
              {
                at: [8, 16],
                label: "steepest gradient → fastest rate",
                labelOffset: [0, 0.8],
              },
            ],
            caption:
              "Diffusion rate increases as the concentration gradient becomes steeper (x = gradient, y = rate)",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe the relationship shown by the graph.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Explain why a steeper gradient gives a faster rate.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State one other factor that would increase the rate.",
              marks: 1,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Concentration gradient",
                statement:
                  "The steeper the concentration gradient, the faster the net diffusion rate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rate increases in proportion to the gradient — a straight line through the origin.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "A bigger concentration difference means more particles move one way than the other, so net movement is faster.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher temperature / larger surface area / shorter distance.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) rate rises proportionally with gradient (b) bigger difference → more net particle movement (c) e.g. higher temperature",
          },
        },
      ],
    },
  ],
};
