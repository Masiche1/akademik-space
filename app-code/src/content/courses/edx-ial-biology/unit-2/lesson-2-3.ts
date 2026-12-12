import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  heartFigure,
  leafSectionFigure,
  processFigure,
  stomataFigure,
  transpirationFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "edialbio-u2-lesson-2-3",
  code: "2-3",
  title: "Transport in Plants and Animals",
  goal: "I CAN describe transport systems in plants and animals and compare their structures and functions.",
  standards: ["IB2 Transport", "Plant and animal transport"],
  vocabulary: [
    {
      term: "Xylem / phloem",
      definition:
        "Vascular tissue carrying water/minerals / organic nutrients.",
    },
    {
      term: "Transpiration",
      definition: "Evaporation of water from leaves pulling water up xylem.",
    },
    {
      term: "Cohesion-tension",
      definition:
        "Water molecules' cohesion + adhesion enabling capillary rise.",
    },
    {
      term: "Double circulation",
      definition: "Pulmonary and systemic circuits in mammals.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u2-plants",
      title: "Transport in plants",
      skill:
        "Explain transpiration pull, xylem and phloem structure, and translocation.",
      lesson: {
        sections: [
          {
            heading: "Xylem and water transport",
            figure: transpirationFigure(
              "Transpiration pull — water evaporates from leaves, cohesion-tension draws water up the xylem",
            ),
            body: "Xylem vessels are dead, lignin-reinforced tubes forming continuous columns. Water absorbed by root hairs travels up by transpiration pull: evaporation from stomata → tension → cohesion between water molecules (H-bonds) and adhesion to walls → capillary column rises. Factors increasing rate: light, wind, low humidity, high temperature.",
          },
          {
            heading: "Phloem and translocation",
            figure: processFigure(
              [
                { title: "Source (leaf)", subtitle: "sucrose loaded actively", icon: "leaf" },
                { title: "Osmotic water entry", subtitle: "pressure rises", icon: "droplets" },
                { title: "Sieve tube", subtitle: "mass flow of sap", icon: "arrow-right" },
                { title: "Sink (root/fruit)", subtitle: "sucrose unloaded", icon: "check-circle" },
              ],
              { layout: "row", caption: "Translocation — pressure-flow hypothesis" },
            ),
            body: "Phloem = sieve tube elements + companion cells. Translocation moves sucrose/amino acids from sources (leaves) to sinks (roots, fruits) by mass flow — pressure flow hypothesis: loading at source raises osmotic pressure → water enters → hydrostatic pressure pushes sap to sink.",
          },
          {
            heading: "Adaptations",
            figure: leafSectionFigure({
              caption: "Leaf adaptations — vein networks and stomata minimise transport distances",
            }),
            body: "Root hairs increase absorption SA; endodermis (Casparian strip) forces water through symplast/apoplast control; stomata regulate gas exchange and water loss; leaf vein networks minimise diffusion distance.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "Transpiration pull = cohesion + adhesion + evaporation",
          },
        ],
        workedExample: {
          problem: "Why does wilting occur on a hot windy day?",
          figure: stomataFigure(
            "Hot, windy conditions speed water loss through stomata — turgor falls",
          ),
          solution:
            "Transpiration rate exceeds water uptake; loss of turgor pressure causes cells to lose rigidity → plant wilts.",
        },
      },
      questions: [
        {
          id: "edialbio-plant-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which tissue transports water and mineral ions upward in plants?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phloem" },
              { id: "b", text: "Cortex" },
              { id: "c", text: "Xylem" },
              { id: "d", text: "Epidermis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Xylem",
                statement: "Transports water and minerals upward.",
              },
            ],
            steps: [
              {
                reasoning: "Xylem vessels form continuous dead tubes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Xylem",
          },
        },
        {
          id: "edialbio-plant-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Define transpiration and state one factor that increases its rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transpiration",
                statement: "Evaporation of water from aerial parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Transpiration: loss of water vapour mainly through stomata.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Creates tension pulling water up xylem.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Factors: high temperature, low humidity, wind, light (any one).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Water loss from leaves; rate ↑ by heat/wind/dry air",
            commonErrors: ["Confusing transpiration with translocation."],
          },
        },
        {
          id: "edialbio-plant-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the cohesion-tension theory of water transport in xylem.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cohesion-tension",
                statement: "Evaporation pulls continuous water column.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water evaporates from mesophyll cells into air spaces → leaves via stomata.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaporation creates tension (negative pressure) in xylem sap.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cohesion (H-bonds between water molecules) transmits pull; adhesion to xylem walls prevents break.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Continuous column of water rises from roots to leaves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Transpiration pull via cohesion + adhesion",
            commonErrors: ["Saying root pressure alone drives ascent."],
          },
        },
        {
          id: "edialbio-plant-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare the transport of water and organic nutrients in plants.",
          figure: compareTables(
            {
              title: "Water / mineral ions (xylem)",
              columns: ["Feature", "Xylem transport"],
              rows: [
                ["Direction", "Roots → leaves (unidirectional)"],
                ["Tissue", "Dead lignified vessels"],
                ["Mechanism", "Transpiration pull (cohesion-tension), passive"],
                ["Substances", "Water + dissolved minerals"],
              ],
            },
            {
              title: "Organic nutrients (phloem)",
              columns: ["Feature", "Phloem transport"],
              rows: [
                ["Direction", "Sources → sinks (e.g. leaves → roots)"],
                ["Tissue", "Living sieve tubes + companion cells"],
                ["Mechanism", "Pressure flow — active loading, requires ATP"],
                ["Substances", "Sucrose, amino acids"],
              ],
            },
            { caption: "Xylem vs phloem transport" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Identify tissue and direction of transport for each.",
              marks: 3,
            },
            { label: "b", prompt: "Explain the mechanism for each.", marks: 4 },
            {
              label: "c",
              prompt: "Compare the substances transported.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Xylem vs phloem",
                statement: "Unidirectional water vs bidirectional nutrients.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Water/minerals: xylem, roots → leaves.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Organic nutrients: phloem, sources (leaves) → sinks (roots/fruits).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Xylem dead vessels; phloem living sieve tubes + companion cells.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Xylem: transpiration pull (cohesion-tension), passive, driven by evaporation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Xylem also aided by root pressure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Phloem: pressure flow — active loading at source raises osmotic pressure → mass flow to sink.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Phloem transport requires energy (ATP).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Xylem: water + dissolved mineral ions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Phloem: sucrose, amino acids, other organic molecules.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conclude comparison.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Xylem: water up by transpiration pull; phloem: nutrients by pressure flow",
            commonErrors: ["Saying phloem transports water upward."],
          },
        },
      ],
    },
    {
      id: "edialbio-u2-animals",
      title: "Transport in animals",
      skill: "Describe the mammalian circulatory system and heart function.",
      lesson: {
        sections: [
          {
            heading: "Double circulation",
            figure: heartFigure({
              caption: "The four-chambered heart drives the pulmonary and systemic circuits",
            }),
            body: "Systemic circuit: heart → body → heart. Pulmonary circuit: heart → lungs → heart. Complete separation of oxygenated and deoxygenated blood enables high metabolic rates. Heart: 4 chambers — right atrium/ventricle, left atrium/ventricle; valves prevent backflow.",
          },
          {
            heading: "Cardiac cycle",
            figure: processFigure(
              [
                { title: "Atrial systole", subtitle: "atria contract → ventricles fill", icon: "arrow-right" },
                { title: "Ventricular systole", subtitle: "ventricles contract → blood ejected", icon: "zap" },
                { title: "Diastole", subtitle: "all relax → ventricles refill", icon: "clock" },
              ],
              { layout: "row", loop: true, caption: "The cardiac cycle" },
            ),
            body: "Atrial systole (atria contract, fill ventricles) → ventricular systole (ventricles contract, blood ejected through semilunar valves) → diastole (all relax, ventricles refill). AV valves close during ventricular systole (lub); semilunar close during diastole (dub).",
          },
          {
            heading: "Vessels",
            figure: acctTable(
              ["Vessel", "Wall", "Pressure", "Special feature"],
              [
                ["Artery", "Thick muscular/elastic", "High", "Carries blood away from heart"],
                ["Capillary", "One cell thick", "Low", "Site of exchange"],
                ["Vein", "Thin wall", "Low", "Valves prevent backflow"],
              ],
              { title: "Blood vessels compared", caption: "Structure matches function" },
            ),
            body: "Arteries: thick muscular walls, carry blood away under high pressure. Capillaries: one-cell walls for exchange. Veins: thin walls, valves prevent backflow, blood under low pressure. Blood: RBCs (O₂), WBCs (immunity), platelets (clotting), plasma (transport).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why do arteries have thicker walls than veins?",
          figure: compareTables(
            {
              title: "Artery",
              columns: ["Feature", "Artery"],
              rows: [
                ["Blood pressure", "High (direct from heart)"],
                ["Wall", "Thick, muscular + elastic"],
                ["Function of wall", "Withstand pressure, regulate flow"],
              ],
            },
            {
              title: "Vein",
              columns: ["Feature", "Vein"],
              rows: [
                ["Blood pressure", "Low (after capillaries)"],
                ["Wall", "Thin"],
                ["Special feature", "Valves prevent backflow"],
              ],
            },
            { caption: "Artery vs vein wall structure" },
          ),
          solution:
            "Arteries carry blood at high pressure directly from the heart; thick muscular/elastic walls withstand and regulate pressure. Veins carry blood at low pressure after capillaries.",
        },
      },
      questions: [
        {
          id: "edialbio-circ-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which chamber pumps blood to the lungs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Left atrium" },
              { id: "b", text: "Left ventricle" },
              { id: "c", text: "Right ventricle" },
              { id: "d", text: "Right atrium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heart",
                statement: "RV → pulmonary artery → lungs.",
              },
            ],
            steps: [
              {
                reasoning: "Pulmonary circuit starts at right ventricle.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Right ventricle",
          },
        },
        {
          id: "edialbio-circ-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the function of the atrioventricular (AV) valves.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Valves",
                statement: "Prevent backflow of blood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "AV valves (tricuspid, bicuspid) sit between atria and ventricles.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Open during ventricular filling; close when ventricles contract.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Prevent blood flowing back into atria → maintain forward flow.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Prevent backflow into atria during ventricular systole",
            commonErrors: ["Saying valves pump blood."],
          },
        },
        {
          id: "edialbio-circ-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the left ventricle wall is thicker than the right.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cardiac muscle",
                statement: "Wall thickness ∝ pressure required.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Left ventricle pumps blood to whole body — must generate higher pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Right ventricle only pumps to lungs (low-pressure circuit).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More cardiac muscle → stronger contraction → higher blood pressure.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "LV pumps to whole body → needs thicker wall",
            commonErrors: ["Saying LV has more blood."],
          },
        },
        {
          id: "edialbio-circ-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the cardiac cycle.",
          figure: processFigure(
            [
              { title: "Atrial systole", subtitle: "atria contract, fill ventricles", icon: "arrow-right" },
              { title: "Ventricular systole", subtitle: "AV valves shut ('lub'); blood ejected", icon: "zap" },
              { title: "Diastole", subtitle: "semilunar valves shut ('dub'); refill", icon: "clock" },
            ],
            { layout: "row", loop: true, caption: "Cardiac cycle sequence" },
          ),
          parts: [
            { label: "a", prompt: "Atrial systole.", marks: 3 },
            { label: "b", prompt: "Ventricular systole.", marks: 4 },
            { label: "c", prompt: "Diastole and valve action.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cardiac cycle",
                statement: "Systole/diastole sequence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Atria contract (atrial systole) pushing blood through open AV valves into ventricles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ventricles fill; AV valves open, semilunar closed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete filling.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "AV valves close (first heart sound 'lub').",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Ventricles contract (ventricular systole) → pressure rises.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Semilunar valves open → blood ejected into arteries.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Blood flows to lungs (RV) and body (LV).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Ventricles relax (diastole); semilunar valves close ('dub').",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ventricles refill as atria fill.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Cycle repeats.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Atrial systole → ventricular systole → diastole",
            commonErrors: ["Valves opening direction wrong."],
          },
        },
        {
          id: "edialbio-circ-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows mean blood pressure measured in four parts of the circulatory system. (a) State the pressure gradient from the aorta to the vena cava and explain how this gradient drives blood flow. (b) Explain why the pressure in the pulmonary artery is lower than in the aorta even though both carry blood away from the heart.",
          figure: acctTable(
            ["Vessel / structure", "Mean pressure (mmHg)"],
            [
              ["Aorta (left ventricle output)", "120 / 80"],
              ["Small artery", "70"],
              ["Capillary", "30"],
              ["Venule", "15"],
              ["Vena cava → right atrium", "5"],
            ],
            { title: "Blood pressure along the systemic circuit", caption: "Pressure falls as blood moves away from the heart" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Blood pressure",
                statement: "Pressure is generated by ventricular contraction and dissipated by friction in vessels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure falls from ~120 mmHg in the aorta to ~5 mmHg in the vena cava — a continuous gradient that drives blood through arteries → capillaries → veins.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The gradient exists because energy is lost overcoming friction/resistance in vessels; the heart must re-pressurise blood each cycle.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The pulmonary artery carries blood only to the lungs — a short, low-resistance circuit — so the right ventricle generates less pressure than the left ventricle pumping to the whole body.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude: pressure reflects the work each ventricle must do — systemic circuit needs high pressure, pulmonary circuit needs much less.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Pressure falls 120 → 5 mmHg along the circuit; pulmonary pressure is lower because the lung circuit is short and low-resistance",
            commonErrors: ["Saying the pulmonary artery pressure equals the aorta's."],
          },
        },
      ],
    },
  ],
};
