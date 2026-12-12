import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  alveolusFigure,
  compareTables,
  nephronFigure,
  processFigure,
  stomataFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "mypb5-u2-lesson-2-2",
  code: "2-2",
  title: "Kidneys, Gas Exchange and Osmoregulation",
  goal: "I CAN explain kidney function and osmoregulation, and describe gas exchange surfaces in humans and plants.",
  standards: [
    "Key concept: Systems",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Osmoregulation",
      definition:
        "Control of water and solute balance in body fluids to maintain homeostasis.",
    },
    {
      term: "Nephron",
      definition:
        "Functional unit of the kidney where filtration, reabsorption and urine formation occur.",
    },
    {
      term: "Ultrafiltration",
      definition:
        "High-pressure filtration of blood plasma into the Bowman's capsule, driven by the glomerulus.",
    },
    {
      term: "ADH",
      definition:
        "Antidiuretic hormone from the pituitary that increases water reabsorption in collecting ducts when body water is low.",
    },
    {
      term: "Alveolus",
      definition:
        "Tiny air sac in the lung where gas exchange occurs across a thin, moist, capillary-walled surface.",
    },
    {
      term: "Stomata",
      definition:
        "Pores in leaf epidermis that open to allow gas exchange for photosynthesis and respiration.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u2-kidneys",
      title: "Kidney function and osmoregulation",
      skill:
        "Describe ultrafiltration, selective reabsorption and urine formation, and explain ADH control of water balance.",
      lesson: {
        sections: [
          {
            heading: "The nephron",
            figure: nephronFigure({
              caption: "Structure of a nephron and urine formation",
            }),
            body: "Each **nephron** filters blood in the **glomerulus**: high pressure forces water, glucose, salts and urea (but not blood cells or large proteins) into the **Bowman's capsule** — **ultrafiltration**. In the **proximal convoluted tubule**, useful substances (all glucose, most water and salts) are **reabsorbed** back into blood. The **loop of Henle** concentrates urine; the **collecting duct** adjusts water reabsorption under ADH control.",
          },
          {
            heading: "ADH and osmoregulation",
            figure: processFigure(
              [
                { title: "Dehydration", subtitle: "Body water falls; blood osmolarity rises", icon: "droplets" },
                { title: "ADH released", subtitle: "Hypothalamus signals the pituitary", icon: "arrow-right" },
                { title: "Water reabsorbed", subtitle: "Collecting ducts become permeable to water", icon: "check-circle" },
                { title: "Concentrated urine", subtitle: "Small volume of concentrated urine produced", icon: "repeat" },
              ],
              { layout: "cycle", loop: true, caption: "ADH control of water balance" },
            ),
            body: "When the body is dehydrated, blood osmotic pressure rises; the hypothalamus signals the **pituitary** to release more **ADH**. ADH makes collecting duct walls more permeable to water, so more water is reabsorbed and concentrated urine is produced. Conversely, low ADH produces dilute urine. **Diuretics** like caffeine/alcohol inhibit ADH, increasing urine output.",
          },
          {
            heading: "Kidney failure and dialysis",
            figure: compareTables(
              {
                title: "Dialysis",
                columns: ["How it works", "Frequency", "Limits"],
                rows: [
                  ["Diffusion across semipermeable membrane", "Sessions several times a week", "Time-consuming; imperfect filtration"],
                ],
              },
              {
                title: "Kidney transplant",
                columns: ["How it works", "Frequency", "Limits"],
                rows: [
                  ["Healthy kidney replaces failed organs", "One operation", "Organ shortage; immunosuppression needed"],
                ],
              },
              { caption: "Two treatments for kidney failure" },
            ),
            body: "Failure to filter wastes (urea) causes uraemia. **Dialysis** passes blood through a semipermeable membrane against clean dialysate so wastes diffuse out by concentration gradient; **kidney transplant** is a longer-term option. Dialysis patients must restrict potassium, phosphate and fluid intake to match reduced excretion.",
          },
        ],
        keyFormulas: [
          {
            name: "Ultrafiltration",
            statement:
              "Glomerular pressure pushes small molecules from blood into capsule",
          },
          {
            name: "ADH action",
            statement:
              "Low water → ADH ↑ → water reabsorption ↑ → concentrated urine",
          },
          {
            name: "Dialysis",
            statement:
              "Diffusion of wastes across semipermeable membrane into dialysate",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Sweating", subtitle: "Exercise on a hot day loses body water", icon: "droplets" },
              { title: "Osmolarity rises", subtitle: "Blood becomes more concentrated", icon: "arrow-right" },
              { title: "ADH increases", subtitle: "Pituitary releases more ADH", icon: "repeat" },
              { title: "Concentrated urine", subtitle: "Collecting ducts reabsorb more water", icon: "check-circle" },
            ],
            { layout: "cycle", loop: true, caption: "Why urine concentrates after exercise" },
          ),
          problem:
            "Explain why urine is more concentrated after exercise on a hot day.",
          solution:
            "Sweating lowers body water; blood osmolarity rises; ADH secretion increases; collecting ducts reabsorb more water; less water reaches urine, so urine volume falls and concentration rises.",
        },
      },
      questions: [
        {
          id: "mypb5-u2-kidney-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which hormone increases water reabsorption in the kidney collecting ducts?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "ADH" },
              { id: "b", text: "Adrenaline" },
              { id: "c", text: "Glucagon" },
              { id: "d", text: "Insulin" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ADH",
                statement:
                  "Antidiuretic hormone increases water permeability of collecting ducts.",
              },
            ],
            steps: [
              {
                reasoning: "ADH = antidiuretic hormone; it conserves water.",
                working: "\\text{ADH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** ADH",
            commonErrors: [
              "Choosing insulin — that regulates glucose, not water.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u2-kidney-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What drives ultrafiltration in the glomerulus?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The action of ADH" },
              { id: "b", text: "Osmosis across the glomerular membrane" },
              {
                id: "c",
                text: "High hydrostatic pressure in the glomerular capillaries",
              },
              { id: "d", text: "Active transport by podocytes" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ultrafiltration",
                statement:
                  "Blood pressure in glomerular capillaries forces plasma through the filter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Glomerular capillaries maintain high blood pressure.",
                working: "\\text{high pressure}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This pressure drives fluid and small solutes into Bowman's capsule.",
                working: "\\text{filtration}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "High hydrostatic pressure in the glomerular capillaries",
            commonErrors: [
              "Choosing osmosis — ultrafiltration is pressure-driven filtration, not osmosis.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-kidney-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A person drinks 2 litres of water quickly. Predict the effect on urine production and explain the hormonal control.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Urine output decreases; ADH increases" },
              { id: "b", text: "Urine output unchanged; insulin controls it" },
              {
                id: "c",
                text: "Urine output increases; ADH decreases so less water is reabsorbed",
              },
              { id: "d", text: "Urine output increases; ADH increases" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmoregulation",
                statement:
                  "Excess water lowers blood osmolarity, reducing ADH and increasing dilute urine output.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Extra water dilutes blood, lowering osmotic pressure.",
                working: "\\text{low osmolarity}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Less ADH is released; collecting ducts reabsorb less water.",
                working: "\\text{ADH falls}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More water passes to urine — large volume of dilute urine.",
                working: "\\text{dilute urine}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Urine output increases; ADH decreases so less water is reabsorbed",
            commonErrors: [
              "Predicting concentrated urine — that occurs when dehydrated, not over-hydrated.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-kidney-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A patient with kidney failure attends dialysis three times a week.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how dialysis removes waste products from the blood.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why dialysis patients must restrict potassium and phosphate intake.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Design an investigation to test whether a dialysis membrane retains albumin (a large protein) while allowing urea to pass.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate dialysis versus kidney transplantation as long-term treatments.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Renal replacement",
                statement:
                  "Dialysis mimics filtration by diffusion across a semipermeable membrane; transplant restores natural function.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Blood flows on one side of a semipermeable membrane; dialysate on the other.",
                working: "\\text{membrane + dialysate}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Wastes such as urea diffuse down their concentration gradient into the dialysate and are removed.",
                working: "\\text{diffusion}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Failed kidneys cannot excrete potassium/phosphate; buildup causes heart rhythm problems and bone disease.",
                working: "\\text{toxic buildup}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Restriction compensates for lost excretion.",
                working: "\\text{dietary control}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Place albumin and urea solutions on one side of the membrane with water/dialysate on the other.",
                working: "\\text{test setup}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Measure concentrations on both sides over time; urea should equilibrate, albumin should not cross.",
                working: "\\text{measure diffusion}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Dialysis: ongoing, limited donor need, but time-consuming and imperfect; transplant: better quality of life but requires matching, immunosuppression and organ availability.",
                working: "\\text{comparison}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Balanced judgement with at least two valid points each.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) diffusion across semipermeable membrane into dialysate; (b) failed kidneys cannot excrete them, causing toxicity; (c) membrane diffusion test measuring urea vs albumin passage; (d) dialysis = continuous but burdensome, transplant = better life but scarce organs and immunosuppression",
            commonErrors: [
              "In (c), forgetting to include a control or measure concentrations quantitatively.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-kidney-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many main nephron regions are described in urine formation?",
          response: {
            type: "numeric",
            parts: [{ label: "Nephron regions", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nephron regions",
                statement:
                  "The nephron includes the glomerulus/Bowman's capsule, proximal convoluted tubule, loop of Henle and collecting duct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Filtration, proximal tubule, loop and collecting duct give four main regions.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4 nephron regions",
          },
        },
        {
          id: "mypb5-u2-kidney-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The kidneys filter 120 units of fluid and 90 units are reabsorbed. Calculate the volume forming urine and the percentage reabsorbed.",
          figure: acctTable(
            ["Stage", "Fluid (units)"],
            [
              ["Filtered", "120"],
              ["Reabsorbed", "90"],
              ["Urine formed", "?"],
            ],
            { caption: "Fluid balance in the kidney" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Urine formed", answer: 30 },
              { label: "Percentage reabsorbed", answer: 75 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Urine formation",
                statement:
                  "Urine = filtrate - reabsorbed fluid; percentage reabsorbed = reabsorbed / filtrate × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Urine = $120-90=30$ units.",
                working: "120-90=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reabsorbed percentage = $90/120\\times100=75\\%$.",
                working: "90/120=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 units urine; 75% reabsorbed",
          },
        },
        {
          id: "mypb5-u2-kidney-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A person exercises on a hot day and loses water through sweat.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how the kidney responds to restore water balance.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why urine becomes more concentrated.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmoregulation",
                statement:
                  "ADH increases water reabsorption when body water is low.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Blood osmotic pressure rises, signalling the hypothalamus and pituitary.",
                working: "osmolarity\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "More ADH is released, making collecting ducts more permeable to water.",
                working: "ADH\\uparrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "More water is reabsorbed back into the blood.",
                working: "water\\ \\text{reabsorption}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Less water reaches urine, so urine volume falls and solute concentration rises.",
                working: "concentrated\\text{ urine}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Rising osmolarity increases ADH; collecting ducts reabsorb more water, producing concentrated urine.",
          },
        },
        {
          id: "mypb5-u2-kidney-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "During ultrafiltration, water, glucose, salts and urea enter the Bowman's capsule. Calculate how many named filtered substances are listed and how many major components are normally retained in blood.",
          response: {
            type: "numeric",
            parts: [
              { label: "Filtered substances", answer: 4 },
              { label: "Retained components", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ultrafiltration",
                statement:
                  "Small molecules are filtered; blood cells and large proteins remain in blood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water, glucose, salts and urea are four filtered substances.",
                working: "4\\text{ substances}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Blood cells and large proteins are the two retained components.",
                working: "cells+proteins",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 filtered substances; 2 retained components",
          },
        },
        {
          id: "mypb5-u2-kidney-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What drives ultrafiltration in the glomerulus?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Osmosis only" },
              { id: "b", text: "Diffusion of proteins" },
              { id: "c", text: "Active transport of red blood cells" },
              {
                id: "d",
                text: "High blood pressure forcing plasma into the capsule",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ultrafiltration",
                statement:
                  "High glomerular pressure pushes small molecules from blood into Bowman's capsule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure, not osmosis alone, drives the filtration.",
                working: "pressure",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** High blood pressure forcing plasma into the capsule",
          },
        },
        {
          id: "mypb5-u2-kidney-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A nephron filters 1000 mL of fluid and 950 mL is reabsorbed. Calculate the urine volume and the percentage of filtered water reabsorbed.",
          figure: acctTable(
            ["Stage", "Volume (mL)"],
            [
              ["Filtrate", "1000"],
              ["Reabsorbed", "950"],
              ["Urine", "?"],
            ],
            { caption: "Water reabsorption in one nephron" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Urine volume (mL)", answer: 50 },
              { label: "Water reabsorbed (%)", answer: 95 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Filtration balance",
                statement: "Urine volume = filtrate - reabsorbed water.",
              },
            ],
            steps: [
              {
                reasoning: "Urine = $1000-950=50$ mL.",
                working: "1000-950=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reabsorbed percentage = $950/1000\\times100=95\\%$.",
                working: "950/1000=0.95",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 mL urine; 95% water reabsorbed",
          },
        },
        {
          id: "mypb5-u2-kidney-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student describes urine formation in the nephron.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe ultrafiltration in the glomerulus and Bowman's capsule.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State where useful substances are reabsorbed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nephron function",
                statement:
                  "The nephron filters blood, reabsorbs useful substances and forms urine.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "High pressure in the glomerulus forces plasma into Bowman's capsule.",
                working: "glomerular\\text{ pressure}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Small molecules such as water, glucose, salts and urea pass through; cells and large proteins do not.",
                working: "small\\text{ molecules}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The proximal convoluted tubule reabsorbs most useful substances.",
                working: "PCT\\text{ reabsorption}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "All glucose and most water and salts are returned to the blood.",
                working: "glucose\\text{ fully reabsorbed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pressure-driven ultrafiltration forms filtrate; the tubules reabsorb useful substances before urine leaves.",
          },
        },
        {
          id: "mypb5-u2-kidney-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How does dialysis treat kidney failure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It replaces the entire nephron" },
              {
                id: "b",
                text: "It removes wastes by diffusion across a semipermeable membrane",
              },
              { id: "c", text: "It destroys red blood cells" },
              { id: "d", text: "It produces more ADH" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dialysis",
                statement:
                  "Blood is passed beside clean dialysate so wastes diffuse out down concentration gradients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The semipermeable membrane allows urea and excess solutes to leave blood.",
                working: "diffusion",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** It removes wastes by diffusion across a semipermeable membrane",
          },
        },
        {
          id: "mypb5-u2-kidney-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Of 100 units of urea filtered, 60 units are excreted. Of 100 units of glucose filtered, all are reabsorbed. Calculate urea excreted and glucose excreted.",
          figure: acctTable(
            ["Substance", "Filtered (units)", "Reabsorbed (units)", "Excreted (units)"],
            [
              ["Urea", "100", "40", "60"],
              ["Glucose", "100", "100", "0"],
            ],
            { caption: "Selective reabsorption of filtered substances" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Urea excreted", answer: 60 },
              { label: "Glucose excreted", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selective reabsorption",
                statement:
                  "Urea is partly excreted while glucose is normally fully reabsorbed.",
              },
            ],
            steps: [
              {
                reasoning: "The stated urea excretion is 60 units.",
                working: "60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All glucose is reabsorbed, so excreted glucose = 0.",
                working: "100-100=0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Urea excreted = 60; glucose excreted = 0",
          },
        },
        {
          id: "mypb5-u2-kidney-q14",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A dialysis patient's blood contains 200 mg of urea before treatment. Dialysis removes 80%. Calculate the urea removed and the urea remaining.",
          figure: acctTable(
            ["Stage", "Urea (mg)"],
            [
              ["Before dialysis", "200"],
              ["Removed (80%)", "−160"],
              ["After dialysis", "40"],
            ],
            { caption: "Urea removal during one dialysis session" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Urea removed (mg)", answer: 160 },
              { label: "Urea remaining (mg)", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage removal",
                statement: "Removed amount = initial × percentage / 100.",
              },
            ],
            steps: [
              {
                reasoning: "Removed = $200\\times0.80=160$ mg.",
                working: "200\\times0.8=160",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remaining = $200-160=40$ mg.",
                working: "200-160=40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "160 mg removed; 40 mg remaining",
          },
        },
        {
          id: "mypb5-u2-kidney-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does ADH have on the collecting duct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It makes the duct more permeable to water, increasing reabsorption",
              },
              { id: "b", text: "It stops all filtration" },
              { id: "c", text: "It makes the duct less permeable to water" },
              { id: "d", text: "It converts urea into glucose" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ADH action",
                statement:
                  "ADH increases collecting-duct water permeability when the body needs to conserve water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Greater permeability allows more water to return to blood.",
                working: "permeability\\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It makes the duct more permeable to water, increasing reabsorption",
          },
        },
        {
          id: "mypb5-u2-kidney-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why do diuretics such as caffeine and alcohol increase urine output?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They increase ADH release" },
              { id: "b", text: "They destroy nephrons" },
              { id: "c", text: "They increase blood cell production" },
              {
                id: "d",
                text: "They inhibit ADH, reducing water reabsorption",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diuretics",
                statement:
                  "Diuretics reduce ADH action, so less water is reabsorbed and urine volume rises.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lower effective ADH means more water stays in the tubule and becomes urine.",
                working: "ADH\\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** They inhibit ADH, reducing water reabsorption",
          },
        },
      ],
    },
    {
      id: "mypb5-u2-gas-exchange",
      title: "Gas exchange in humans and plants",
      skill:
        "Explain the adaptations of gas exchange surfaces and describe ventilation in lungs and leaves.",
      lesson: {
        sections: [
          {
            heading: "Human gas exchange",
            figure: alveolusFigure({
              caption: "Alveolus surrounded by capillaries for gas exchange",
            }),
            body: "The **alveoli** provide a huge surface area with walls one cell thick, kept moist and surrounded by dense capillaries — oxygen diffuses into blood and carbon dioxide diffuses out down concentration gradients. **Ventilation**: the diaphragm contracts and flattens while external intercostal muscles lift the ribs (inspiration); relaxation reverses this (expiration).",
          },
          {
            heading: "Plant gas exchange",
            figure: stomataFigure({
              caption: "Stomata and guard cells in a leaf epidermis",
            }),
            body: "Leaves exchange gases through **stomata** — pores flanked by **guard cells** that open when the plant needs CO$_2$ for photosynthesis and close to conserve water. Air spaces in the **spongy mesophyll** maximise diffusion area. Oxygen and carbon dioxide move by simple diffusion; water vapour leaves by **transpiration**.",
          },
          {
            heading: "Surface-area-to-volume",
            figure: compareTables(
              {
                title: "Human lungs",
                columns: ["Adaptation", "Feature"],
                rows: [
                  ["Surface area", "Millions of alveoli"],
                  ["Barrier", "One cell thick each side"],
                  ["Transport", "Dense capillary network"],
                ],
              },
              {
                title: "Plant leaves",
                columns: ["Adaptation", "Feature"],
                rows: [
                  ["Surface area", "Many stomata and air spaces"],
                  ["Barrier", "Thin leaf epidermis"],
                  ["Transport", "Spongy mesophyll diffusion"],
                ],
              },
              { caption: "Maximising gas exchange surface area" },
            ),
            body: "Both systems maximise the **surface-area-to-volume ratio**: millions of alveoli and a vast network of leaf air spaces. Thickness of exchange surfaces is minimised to one cell. Disorders such as **asthma** (airway constriction) and **emphysema** (damaged alveoli) reduce effective surface area and gas exchange efficiency.",
          },
        ],
        keyFormulas: [
          {
            name: "Gas exchange requirements",
            statement:
              "Large surface area, thin surface, moist, good blood supply",
          },
          {
            name: "Inspiration",
            statement: "Diaphragm contracts/flattens; ribs rise; air enters",
          },
          {
            name: "Stomata",
            statement:
              "Guard cells open pores for CO2 uptake; close to save water",
          },
        ],
        workedExample: {
          figure: alveolusFigure({
            caption: "Oxygen and carbon dioxide diffuse across a one-cell-thick barrier",
          }),
          problem: "Why do alveoli have such thin walls?",
          solution:
            "Thin walls (one cell thick) minimise diffusion distance for oxygen and carbon dioxide, allowing rapid gas exchange between air and blood.",
        },
      },
      questions: [
        {
          id: "mypb5-u2-gas-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which structure in a leaf controls the opening of stomata?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Palisade cells" },
              { id: "b", text: "Chloroplasts" },
              { id: "c", text: "Guard cells" },
              { id: "d", text: "Xylem vessels" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Guard cells",
                statement:
                  "Specialised cells that swell or shrink to open and close stomatal pores.",
              },
            ],
            steps: [
              {
                reasoning: "Guard cells change turgor to regulate the pore.",
                working: "\\text{guard cells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Guard cells",
            commonErrors: [
              "Choosing palisade cells — they photosynthesise but do not control pores.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypb5-u2-gas-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What happens to the diaphragm during inspiration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It relaxes and domes upward" },
              { id: "b", text: "It stays unchanged" },
              { id: "c", text: "It contracts and moves upward" },
              {
                id: "d",
                text: "It contracts and flattens, increasing thoracic volume",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inspiration",
                statement:
                  "Diaphragm contraction increases thoracic volume, lowering pressure so air enters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contraction flattens the diaphragm, expanding the chest cavity.",
                working: "\\text{diaphragm contracts}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increased volume lowers pressure, drawing air in.",
                working: "\\text{air enters}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It contracts and flattens, increasing thoracic volume",
            commonErrors: [
              "Describing expiration — the diaphragm relaxes and domes for breathing out.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-gas-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In a hot, dry environment, many plants close their stomata during the day. What is the consequence for photosynthesis?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Photosynthesis increases because less water is lost",
              },
              { id: "b", text: "Photosynthesis is unaffected" },
              { id: "c", text: "Respiration increases instead" },
              {
                id: "d",
                text: "Photosynthesis decreases because less CO2 can diffuse into the leaf",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stomatal trade-off",
                statement:
                  "Closing stomata conserves water but restricts CO2 uptake needed for photosynthesis.",
              },
            ],
            steps: [
              {
                reasoning: "Stomata closed = no CO2 entry pathway.",
                working: "\\text{no CO2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO2 is a raw material for photosynthesis.",
                working: "\\text{CO2 needed}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less CO2 means reduced photosynthetic rate.",
                working: "\\text{rate falls}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Photosynthesis decreases because less CO2 can diffuse into the leaf",
            commonErrors: [
              "Ignoring the CO2 limitation — water conservation has a photosynthetic cost.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-gas-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A class investigates how light intensity affects the rate of photosynthesis in pondweed by counting oxygen bubbles released per minute.",
          parts: [
            {
              label: "a",
              prompt: "State the hypothesis for this investigation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify the independent, dependent and two controlled variables.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how the bubble count relates to the rate of photosynthesis.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the method: suggest one improvement and one limitation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Photosynthesis investigation",
                statement:
                  "Oxygen evolution is a proxy for photosynthetic rate; valid tests need controlled variables and repeats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Prediction: as light intensity increases, the rate of photosynthesis (bubble production) will increase up to a plateau.",
                working: "\\text{rate increases}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Hypothesis states direction and is testable.",
                working: "\\text{testable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "IV = light intensity; DV = bubbles per minute (photosynthesis rate).",
                working: "\\text{IV light, DV bubbles}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Controls: temperature, CO2 availability (water source), pondweed species/size, distance calibration.",
                working: "\\text{temp, CO2, size}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Oxygen is a product of photosynthesis; more bubbles = faster photosynthesis.",
                working: "\\text{O2 product}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Link stated clearly.",
                working: "\\text{proxy measure}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Improvement: repeat trials and average, or use a gas syringe/light sensor for accuracy; limitation: bubbles are hard to count precisely and temperature may drift, affecting results.",
                working: "\\text{improve + limit}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "One valid improvement and one valid limitation.",
                working: "\\text{2 points}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) rate rises with light intensity to a plateau; (b) IV = light, DV = bubbles/min, controls = temperature/CO2/plant size; (c) O2 is a product so bubbles proxy rate; (d) improve = repeats/gas syringe, limit = counting error/temperature drift",
            commonErrors: [
              "In (b), naming 'amount of oxygen' as the dependent variable without tying it to rate over time.",
            ],
            examinerNote:
              "R1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-gas-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many cell layers thick are the walls of alveoli?",
          response: {
            type: "numeric",
            parts: [{ label: "Cell layers", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alveolar wall",
                statement:
                  "Alveolar walls are one cell thick to minimise diffusion distance.",
              },
            ],
            steps: [
              {
                reasoning: "Alveolar walls are described as one cell thick.",
                working: "1",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1 cell layer",
          },
        },
        {
          id: "mypb5-u2-gas-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A person breathes 14 times per minute with a tidal volume of 450 mL. Calculate the respiratory rate in breaths per minute and the minute ventilation.",
          figure: acctTable(
            ["Measurement", "Value"],
            [
              ["Breathing rate", "14 breaths/min"],
              ["Tidal volume", "450 mL"],
              ["Minute ventilation", "?"],
            ],
            { caption: "Breathing measurements" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Respiratory rate", answer: 14 },
              { label: "Minute ventilation (mL)", answer: 6300 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Minute ventilation",
                statement:
                  "Minute ventilation = tidal volume × respiratory rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The stated respiratory rate is 14 breaths per minute.",
                working: "14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Minute ventilation = $450\\times14=6300$ mL.",
                working: "450\\times14=6300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14 breaths/min; 6300 mL/min",
          },
        },
        {
          id: "mypb5-u2-gas-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare gas exchange in human alveoli and leaf stomata.",
          parts: [
            {
              label: "a",
              prompt:
                "State two structural adaptations that maximise exchange surface area in each system.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why thin exchange surfaces are important.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Gas exchange surfaces",
                statement:
                  "Effective surfaces are large, thin, moist and close to transport systems.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Humans have millions of alveoli; leaves have many stomata and air spaces in spongy mesophyll.",
                working: "large\\text{ surface}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both systems minimise diffusion distance and keep surfaces moist.",
                working: "thin\\text{ moist}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Gases move by diffusion down concentration gradients.",
                working: "diffusion",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Thin walls reduce the distance gases must travel, increasing exchange rate.",
                working: "short\\text{ distance}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both systems maximise surface area and thinness; short diffusion distances increase gas exchange.",
          },
        },
        {
          id: "mypb5-u2-gas-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An alveolus wall and capillary wall are each one cell thick. If one cell is 0.01 mm thick, calculate the total barrier thickness and the number of cell layers between air and blood.",
          figure: acctTable(
            ["Layer", "Thickness (mm)", "Cell layers"],
            [
              ["Alveolar wall", "0.01", "1"],
              ["Capillary wall", "0.01", "1"],
              ["Total barrier", "?", "?"],
            ],
            { caption: "Diffusion barrier between air and blood" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Barrier thickness (mm)", answer: 0.02 },
              { label: "Cell layers", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exchange barrier",
                statement:
                  "Alveolar and capillary walls are each one cell thick to minimise diffusion distance.",
              },
            ],
            steps: [
              {
                reasoning: "Total thickness = $0.01+0.01=0.02$ mm.",
                working: "0.01+0.01=0.02",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are two cell layers: alveolus and capillary.",
                working: "2\\text{ layers}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.02 mm barrier; 2 cell layers",
          },
        },
        {
          id: "mypb5-u2-gas-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which muscles and structures increase thoracic volume during inspiration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Alveoli shrink" },
              { id: "b", text: "Diaphragm contracts and ribs move up" },
              { id: "c", text: "Stomata close" },
              { id: "d", text: "Diaphragm relaxes and ribs move down" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inspiration",
                statement:
                  "Diaphragm contraction and rib movement increase thoracic volume, drawing air in.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Increased volume lowers pressure, so air enters the lungs.",
                working: "inspiration",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Diaphragm contracts and ribs move up",
          },
        },
        {
          id: "mypb5-u2-gas-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A leaf has 100 stomata and 70 are open. Calculate the number of open stomata and the number closed.",
          figure: acctTable(
            ["Stomata state", "Number"],
            [
              ["Total stomata", "100"],
              ["Open", "70"],
              ["Closed", "?"],
            ],
            { caption: "Stomatal opening in a leaf sample" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Open stomata", answer: 70 },
              { label: "Closed stomata", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stomata",
                statement:
                  "Stomata open for gas exchange and close to conserve water.",
              },
            ],
            steps: [
              {
                reasoning: "Seventy stomata are stated to be open.",
                working: "70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closed stomata = $100-70=30$.",
                working: "100-70=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "70 open and 30 closed stomata",
          },
        },
        {
          id: "mypb5-u2-gas-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student describes breathing and leaf gas exchange.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe what happens to the diaphragm during inspiration.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the role of guard cells around stomata.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ventilation and stomata",
                statement:
                  "Inspiration increases thoracic volume; guard cells control stomatal opening.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The diaphragm contracts and flattens during inspiration.",
                working: "diaphragm\\text{ contracts}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Thoracic volume increases, pressure falls and air enters the lungs.",
                working: "volume\\uparrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Guard cells change shape to open or close the stomatal pore.",
                working: "guard\\text{ cells}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They open to allow CO$_2$ uptake for photosynthesis and close to reduce water loss.",
                working: "CO_2\\text{ in}; water\\text{ saved}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diaphragm contracts to inspire; guard cells open stomata for CO$_2$ and close them to conserve water.",
          },
        },
        {
          id: "mypb5-u2-gas-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which cells control the opening and closing of stomata?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Palisade cells" },
              { id: "b", text: "Guard cells" },
              { id: "c", text: "Root hairs" },
              { id: "d", text: "Xylem vessels" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Guard cells",
                statement:
                  "Guard cells regulate stomatal aperture to balance gas exchange and water conservation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Guard cells swell or shrink to open or close the pore.",
                working: "guard\\text{ cells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Guard cells",
          },
        },
        {
          id: "mypb5-u2-gas-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A person has a tidal volume of 400 mL and breathes 15 times per minute. Calculate the minute ventilation and the number of breaths in 5 minutes.",
          figure: acctTable(
            ["Measurement", "Value"],
            [
              ["Tidal volume", "400 mL"],
              ["Breathing rate", "15 breaths/min"],
              ["Time", "5 min"],
            ],
            { caption: "Ventilation data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Minute ventilation (mL)", answer: 6000 },
              { label: "Breaths in 5 min", answer: 75 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ventilation",
                statement:
                  "Minute ventilation = tidal volume × breaths per minute.",
              },
            ],
            steps: [
              {
                reasoning: "Minute ventilation = $400\\times15=6000$ mL.",
                working: "400\\times15=6000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Breaths in 5 min = $15\\times5=75$.",
                working: "15\\times5=75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6000 mL/min and 75 breaths in 5 minutes",
          },
        },
        {
          id: "mypb5-u2-gas-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is a large surface-area-to-volume ratio important for gas exchange?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It increases the area available for diffusion",
              },
              { id: "b", text: "It reduces the need for moisture" },
              { id: "c", text: "It prevents all water loss" },
              { id: "d", text: "It makes surfaces thicker" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Surface area",
                statement:
                  "A large exchange area increases the rate of diffusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Millions of alveoli and leaf air spaces provide extensive exchange area.",
                working: "SA:V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It increases the area available for diffusion",
          },
        },
        {
          id: "mypb5-u2-gas-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "How does asthma reduce gas exchange efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It constricts airways and reduces airflow" },
              { id: "b", text: "It increases oxygen concentration" },
              { id: "c", text: "It increases alveolar surface area" },
              { id: "d", text: "It opens all stomata" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Asthma",
                statement:
                  "Asthma causes airway constriction, reducing ventilation and gas exchange.",
              },
            ],
            steps: [
              {
                reasoning: "Narrower airways increase resistance to airflow.",
                working: "airway\\text{ constriction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It constricts airways and reduces airflow",
          },
        },
        {
          id: "mypb5-u2-gas-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about oxygen and carbon dioxide movement across alveoli is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No gases cross the alveolar wall" },
              {
                id: "b",
                text: "Oxygen diffuses into blood while carbon dioxide diffuses out",
              },
              { id: "c", text: "Both gases move by active transport only" },
              {
                id: "d",
                text: "Carbon dioxide diffuses into the alveolus from blood",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas diffusion",
                statement:
                  "Gases diffuse down concentration gradients across thin moist surfaces.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxygen moves from air to blood and carbon dioxide from blood to air.",
                working: "O_2\\text{ in}, CO_2\\text{ out}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Oxygen diffuses into blood while carbon dioxide diffuses out",
          },
        },
        {
          id: "mypb5-u2-gas-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the surface area of one alveolus as 0.02 mm² and a person's lungs contain 300 million alveoli. Calculate the total alveolar surface area in mm² and in cm².",
          figure: acctTable(
            ["Measurement", "Value"],
            [
              ["Area per alveolus", "0.02 mm²"],
              ["Number of alveoli", "300 000 000"],
              ["Total area", "?"],
            ],
            { caption: "Alveolar surface area calculation" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total area (mm²)", answer: 6000000 },
              { label: "Total area (cm²)", answer: 60000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total surface area",
                statement:
                  "Total area = area per alveolus × number of alveoli; 1 cm² = 100 mm².",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total area = $0.02\\times300\\,000\\,000=6\\,000\\,000$ mm².",
                working: "0.02\\times3\\times10^8=6\\times10^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Convert to cm²: $6\\,000\\,000\\div100=60\\,000$ cm².",
                working: "6\\times10^6/100=6\\times10^4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "State both answers with correct units.",
                working: "\\text{mm}^2\\text{ and cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6,000,000 mm² (= 60,000 cm²)",
          },
        },
      ],
    },
  ],
};
