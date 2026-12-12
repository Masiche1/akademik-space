import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  circulationFigure,
  compareTables,
  heartFigure,
  menstrualCycleFigure,
  placentaFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "mypb5-u2-lesson-2-3",
  code: "2-3",
  title: "Transport Systems and Reproduction",
  goal: "I CAN describe the mammalian circulatory system, compare xylem and phloem transport, and explain hormonal control of the menstrual cycle and reproduction.",
  standards: [
    "Key concept: Systems",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Double circulation",
      definition:
        "Mammalian system where blood passes through the heart twice per circuit — pulmonary and systemic loops.",
    },
    {
      term: "Xylem",
      definition:
        "Plant tissue transporting water and dissolved minerals from roots to leaves; dead hollow vessels.",
    },
    {
      term: "Phloem",
      definition:
        "Plant tissue transporting dissolved sugars (sucrose) from sources to sinks by translocation.",
    },
    {
      term: "Menstrual cycle",
      definition:
        "Monthly ~28-day cycle of uterine lining changes controlled by oestrogen and progesterone.",
    },
    {
      term: "Oestrogen",
      definition:
        "Hormone that thickens the endometrium and triggers the LH surge causing ovulation.",
    },
    {
      term: "Progesterone",
      definition:
        "Hormone maintaining the endometrium for implantation; drops trigger menstruation if no pregnancy.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u2-transport",
      title: "Circulatory and plant transport",
      skill:
        "Describe the heart, blood vessels and double circulation, and compare xylem and phloem transport mechanisms.",
      lesson: {
        sections: [
          {
            heading: "The mammalian heart",
            figure: heartFigure({
              caption: "Four-chambered mammalian heart",
            }),
            body: "The heart has four chambers: **atria** receive blood, **ventricles** pump it out. The **right side** pumps deoxygenated blood to the lungs (pulmonary loop); the **left side** pumps oxygenated blood to the body (systemic loop) — **double circulation**. **Valves** prevent backflow. Blood flows: body → vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body. Arteries carry blood away, veins return it, capillaries exchange substances.",
          },
          {
            heading: "Plant transport",
            figure: compareTables(
              {
                title: "Xylem",
                columns: ["Substance", "Direction", "Driving force"],
                rows: [
                  ["Water + minerals", "Roots → leaves (up)", "Transpiration pull / cohesion–tension"],
                ],
              },
              {
                title: "Phloem",
                columns: ["Substance", "Direction", "Driving force"],
                rows: [
                  ["Sucrose", "Sources → sinks (e.g. leaf → root)", "Pressure-flow from loading"],
                ],
              },
              { caption: "Comparing plant transport tissues" },
            ),
            body: "**Xylem** vessels (dead, lignified tubes) carry water and minerals upward by **transpiration pull** — evaporation from leaves creates tension drawing the water column. **Phloem** (living sieve tubes) translocates sucrose from **sources** (leaves) to **sinks** (roots, fruits) by pressure-flow: loading at sources raises osmotic pressure, driving flow.",
          },
          {
            heading: "Transport disorders and adaptations",
            figure: compareTables(
              {
                title: "Circulatory disorders",
                columns: ["Condition", "Effect", "Management"],
                rows: [
                  ["Heart disease / valve damage", "Reduced cardiac output", "Surgery, medication, lifestyle"],
                  ["Atherosclerosis / hypertension", "Narrowed vessels, high pressure", "Diet, exercise, medication"],
                ],
              },
              {
                title: "Dry-habitat plant adaptations",
                columns: ["Feature", "Effect", "Benefit"],
                rows: [
                  ["Sunken stomata + waxy cuticle", "Slower transpiration", "Water conservation"],
                  ["Deep roots", "Greater water uptake", "Survive dry periods"],
                ],
              },
              { caption: "Transport problems and plant water-saving adaptations" },
            ),
            body: "Heart disease, hypertension and atherosclerosis reduce circulatory efficiency; regular exercise and low-salt diets help. Plants adapted to dry habitats have sunken stomata, waxy cuticles and deep roots to reduce transpiration while still transporting water.",
          },
        ],
        keyFormulas: [
          {
            name: "Double circulation",
            statement: "Right heart → lungs → left heart → body",
          },
          {
            name: "Vessel roles",
            statement: "Arteries away, veins return, capillaries exchange",
          },
          {
            name: "Xylem vs phloem",
            statement:
              "Xylem = water up (transpiration pull); phloem = sugars both ways (pressure flow)",
          },
        ],
        workedExample: {
          figure: circulationFigure(
            "Double circulation: systemic and pulmonary loops",
          ),
          problem:
            "Trace the path of a red blood cell carrying oxygen from the lungs to a muscle cell and back.",
          solution:
            "Lungs → pulmonary vein → left atrium → left ventricle → aorta → arteries → capillary in muscle (oxygen delivered) → veins → vena cava → right atrium → right ventricle → pulmonary artery → lungs (CO2 released).",
        },
      },
      questions: [
        {
          id: "mypb5-u2-circ-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which vessel carries oxygenated blood away from the heart to the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Aorta" },
              { id: "b", text: "Pulmonary artery" },
              { id: "c", text: "Vena cava" },
              { id: "d", text: "Pulmonary vein" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Aorta",
                statement:
                  "Main artery carrying oxygenated blood from left ventricle to the body.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The aorta is the systemic artery; the pulmonary artery carries deoxygenated blood to the lungs.",
                working: "\\text{aorta}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Aorta",
            commonErrors: [
              "Choosing pulmonary artery — it carries deoxygenated blood to the lungs.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u2-circ-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What drives the upward movement of water in xylem vessels?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Phloem loading pressure" },
              {
                id: "b",
                text: "Transpiration pull from evaporation at the leaves",
              },
              { id: "c", text: "Root pressure alone" },
              { id: "d", text: "Active transport by living xylem cells" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transpiration pull",
                statement:
                  "Water loss from leaves creates tension that pulls the continuous water column up xylem.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Evaporation through stomata generates the pulling force.",
                working: "\\text{transpiration}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The water column stays continuous via hydrogen bonding (cohesion).",
                working: "\\text{cohesion-tension}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Transpiration pull from evaporation at the leaves",
            commonErrors: [
              "Claiming active transport — xylem vessels are dead and transport is passive.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-circ-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A patient has a damaged heart valve between the left ventricle and aorta. What is the likely consequence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Improved circulation due to extra pumping" },
              {
                id: "b",
                text: "Reduced oxygen delivery to body tissues because blood leaks back into the ventricle",
              },
              { id: "c", text: "No effect because valves are not essential" },
              { id: "d", text: "Blood flows backwards to the lungs only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heart valves",
                statement:
                  "Valves prevent backflow; damage causes regurgitation and reduced cardiac output.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The aortic valve prevents backflow into the left ventricle during relaxation.",
                working: "\\text{valve function}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Damage lets blood leak backwards, reducing forward flow.",
                working: "\\text{backflow}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less oxygenated blood reaches tissues.",
                working: "\\text{less O2 delivery}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reduced oxygen delivery to body tissues because blood leaks back into the ventricle",
            commonErrors: [
              "Ignoring the systemic loop — the left side supplies the whole body.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-circ-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A class measures the effect of a sports drink on heart rate before and after exercise.",
          parts: [
            {
              label: "a",
              prompt: "State the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why heart rate increases during exercise in terms of oxygen demand.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe a method to measure heart rate accurately.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate whether the sports drink or exercise is the main cause of any heart rate change observed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cardiac response",
                statement:
                  "Exercise raises metabolic demand for oxygen; heart rate increases to meet it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent: exercise and/or sports drink; dependent: heart rate (bpm).",
                working: "\\text{IV drink/exercise, DV bpm}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both variables identified.",
                working: "\\text{both}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Muscles respire faster, needing more oxygen and producing more CO2; blood must circulate faster.",
                working: "\\text{O2 demand}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Heart rate rises to increase cardiac output.",
                working: "\\text{cardiac output}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use a pulse measurement at wrist/carotid artery or an electronic heart-rate monitor; count beats over 15–60 s and multiply.",
                working: "\\text{pulse count}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Method described clearly and accurately.",
                working: "\\text{accurate method}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "To isolate effects, compare exercise-only vs drink-only vs both conditions; control diet, rest period and timing.",
                working: "\\text{controlled comparison}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Conclusion must separate the two factors using evidence.",
                working: "\\text{separate factors}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) IV = exercise/drink, DV = heart rate; (b) exercise raises O2 demand so heart pumps faster; (c) pulse count or heart-rate monitor; (d) compare drink-only, exercise-only and combined conditions with controls",
            commonErrors: [
              "In (d), assuming the drink caused the change without a control condition.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-circ-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many times does blood pass through the heart in one complete circulatory circuit?",
          response: {
            type: "numeric",
            parts: [{ label: "Heart passages", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Double circulation",
                statement:
                  "Blood passes through the heart twice: pulmonary loop to lungs and systemic loop to body.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pulmonary and systemic loops each pass through the heart once.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 passages",
          },
        },
        {
          id: "mypb5-u2-circ-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "The mammalian heart has four chambers and two circulatory loops. Count the major vessel types and calculate the total number of these three features.",
          figure: acctTable(
            ["Feature", "Count"],
            [
              ["Heart chambers", "4"],
              ["Circulatory loops", "2"],
              ["Major vessel types", "3"],
            ],
            { caption: "Key circulatory features" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Heart chambers", answer: 4 },
              { label: "Circulatory loops", answer: 2 },
              { label: "Major vessel types", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circulatory structures",
                statement:
                  "The heart has atria and ventricles; arteries, veins and capillaries transport blood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There are four heart chambers: two atria and two ventricles.",
                working: "4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pulmonary and systemic loops give two circulations.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Arteries, veins and capillaries are three major vessel types.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 chambers, 2 loops, 3 vessel types",
          },
        },
        {
          id: "mypb5-u2-circ-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare xylem and phloem transport in plants.",
          parts: [
            {
              label: "a",
              prompt:
                "State the substances transported and direction of movement for each tissue.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the main driving force for each tissue.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Xylem and phloem",
                statement:
                  "Xylem moves water upward by transpiration pull; phloem moves sucrose from sources to sinks by pressure flow.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Xylem transports water and minerals upward from roots to leaves.",
                working: "xylem\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Phloem transports sucrose from sources such as leaves to sinks such as roots.",
                working: "phloem\\leftrightarrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Transpiration pull and cohesion-tension drive xylem transport.",
                working: "transpiration\\text{ pull}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Pressure-flow caused by loading at sources drives phloem translocation.",
                working: "pressure\\text{ flow}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Xylem carries water/minerals upward by transpiration pull; phloem carries sucrose source-to-sink by pressure flow.",
          },
        },
        {
          id: "mypb5-u2-circ-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A plant loses 200 mL of water by transpiration but gains 150 mL through xylem uptake. Calculate the net water deficit and the transpiration loss.",
          figure: acctTable(
            ["Water balance", "Volume (mL)"],
            [
              ["Lost by transpiration", "200"],
              ["Gained by xylem", "150"],
              ["Net deficit", "?"],
            ],
            { caption: "Plant water balance" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Net water deficit (mL)", answer: 50 },
              { label: "Transpiration loss (mL)", answer: 200 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Water balance",
                statement: "Net deficit = water lost - water gained.",
              },
            ],
            steps: [
              {
                reasoning: "Net deficit = $200-150=50$ mL.",
                working: "200-150=50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The stated transpiration loss is 200 mL.",
                working: "200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Net deficit = 50 mL; transpiration = 200 mL",
          },
        },
        {
          id: "mypb5-u2-circ-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which vessel type allows exchange of substances between blood and tissues?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Capillary" },
              { id: "b", text: "Lymph vessel" },
              { id: "c", text: "Vein" },
              { id: "d", text: "Artery" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Capillary",
                statement:
                  "Capillaries are thin-walled vessels where exchange occurs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Capillaries have thin walls and slow flow for diffusion.",
                working: "capillary",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Capillary",
          },
        },
        {
          id: "mypb5-u2-circ-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Blood pressure in the aorta is 120 mmHg and in the vena cava is 5 mmHg. Calculate the pressure difference and the number of heart chambers that maintain this circulation.",
          figure: acctTable(
            ["Vessel", "Pressure (mmHg)"],
            [
              ["Aorta", "120"],
              ["Vena cava", "5"],
              ["Pressure difference", "?"],
            ],
            { caption: "Blood pressure across the circulation" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Pressure difference (mmHg)", answer: 115 },
              { label: "Heart chambers", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circulatory pressure",
                statement:
                  "The heart maintains a pressure gradient that drives blood flow.",
              },
            ],
            steps: [
              {
                reasoning: "Pressure difference = $120-5=115$ mmHg.",
                working: "120-5=115",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The mammalian heart has four chambers.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "115 mmHg difference; 4 heart chambers",
          },
        },
        {
          id: "mypb5-u2-circ-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A red blood cell carries oxygen from the lungs to a muscle.",
          parts: [
            {
              label: "a",
              prompt: "Trace the path through the heart and vessels.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State where oxygen is delivered to the muscle.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systemic circulation",
                statement:
                  "Oxygenated blood travels from the left heart through arteries to capillaries and returns through veins.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Pulmonary vein → left atrium → left ventricle → aorta → arteries → capillaries.",
                working: "lungs\\to body",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Deoxygenated blood returns via veins → vena cava → right atrium → right ventricle → pulmonary artery.",
                working: "body\\to lungs",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Oxygen diffuses from blood into muscle cells across capillary walls.",
                working: "capillary\\text{ exchange}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Carbon dioxide moves from muscle cells into the blood for transport to lungs.",
                working: "CO_2\\text{ to blood}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxygenated blood goes left heart → aorta → arteries → capillaries; exchange occurs in muscle capillaries.",
          },
        },
        {
          id: "mypb5-u2-circ-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why are valves important in veins and the heart?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They increase blood pressure" },
              { id: "b", text: "They filter blood" },
              { id: "c", text: "They produce hormones" },
              { id: "d", text: "They prevent backflow of blood" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Valves",
                statement:
                  "Valves ensure one-way blood flow and prevent backflow.",
              },
            ],
            steps: [
              {
                reasoning: "Valves close when blood would reverse direction.",
                working: "one-way",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** They prevent backflow of blood",
          },
        },
        {
          id: "mypb5-u2-circ-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "The heart beats 75 times per minute and pumps 80 mL per beat. Calculate the cardiac output per minute and the number of beats in 10 seconds.",
          figure: acctTable(
            ["Measurement", "Value"],
            [
              ["Heart rate", "75 beats/min"],
              ["Stroke volume", "80 mL/beat"],
              ["Time", "10 s"],
            ],
            { caption: "Heart rate and stroke volume data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Cardiac output (mL/min)", answer: 6000 },
              { label: "Beats in 10 s", answer: 12.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cardiac output",
                statement: "Cardiac output = heart rate × stroke volume.",
              },
            ],
            steps: [
              {
                reasoning: "Cardiac output = $75\\times80=6000$ mL/min.",
                working: "75\\times80=6000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Beats in 10 s = $75\\times(10/60)=12.5$.",
                working: "75/6=12.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6000 mL/min and 12.5 beats in 10 seconds",
          },
        },
        {
          id: "mypb5-u2-circ-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A plant transports water from roots to leaves.",
          parts: [
            {
              label: "a",
              prompt:
                "Name the tissue responsible and the direction of transport.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how transpiration helps move water upward.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transpiration pull",
                statement:
                  "Evaporation from leaves creates tension that pulls the water column upward.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Xylem transports water and dissolved minerals upward.",
                working: "xylem",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Transport is from roots to leaves through dead lignified vessels.",
                working: "roots\\to leaves",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Water evaporates from leaf mesophyll cells through stomata.",
                working: "transpiration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This creates tension that pulls the continuous water column upward by cohesion.",
                working: "cohesion\\text{–}tension",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Xylem carries water upward; transpiration pull and cohesion draw the water column.",
          },
        },
        {
          id: "mypb5-u2-circ-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement correctly compares xylem and phloem?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Xylem carries sugars; phloem carries water" },
              { id: "b", text: "Phloem only moves upward" },
              {
                id: "c",
                text: "Xylem carries water upward; phloem carries sucrose from sources to sinks",
              },
              { id: "d", text: "Both tissues are living sieve tubes" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Plant transport",
                statement:
                  "Xylem = water/minerals upward; phloem = sucrose source-to-sink.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Xylem is dead lignified tissue; phloem contains living sieve tubes.",
                working: "xylem\\neq phloem",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Xylem carries water upward; phloem carries sucrose from sources to sinks",
          },
        },
        {
          id: "mypb5-u2-circ-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which adaptation helps plants in dry habitats reduce water loss?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "More open stomata" },
              { id: "b", text: "Thinner xylem walls" },
              { id: "c", text: "Sunken stomata and a waxy cuticle" },
              { id: "d", text: "Fewer root hairs" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Plant adaptations",
                statement:
                  "Dry-habitat plants reduce transpiration with sunken stomata, waxy cuticles and deep roots.",
              },
            ],
            steps: [
              {
                reasoning:
                  "These features conserve water while maintaining transport.",
                working: "water\\text{ conservation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sunken stomata and a waxy cuticle",
          },
        },
      ],
    },
    {
      id: "mypb5-u2-reproduction",
      title: "Reproduction and hormonal control",
      skill:
        "Explain the menstrual cycle, fertilisation and early pregnancy, and compare plant reproductive strategies.",
      lesson: {
        sections: [
          {
            heading: "The menstrual cycle",
            figure: menstrualCycleFigure(
              "Hormone levels and events across the ~28-day menstrual cycle",
            ),
            body: "The cycle (~28 days) is controlled by the hypothalamus–pituitary–ovary axis. **FSH** stimulates follicle development; follicles secrete **oestrogen**, thickening the **endometrium**. Around day 14, high oestrogen triggers an **LH surge** → **ovulation** releases an ovum into the oviduct. The ruptured follicle becomes the **corpus luteum**, secreting **progesterone** to maintain the lining. If no pregnancy, progesterone falls → menstruation.",
          },
          {
            heading: "Fertilisation and pregnancy",
            figure: placentaFigure(
              "The placenta exchanges materials between maternal and fetal blood",
            ),
            body: "Sperm travel through the cervix and uterus to the oviduct; **fertilisation** typically occurs there. The zygote divides into a **blastocyst** that implants in the endometrium. The placenta exchanges gases and nutrients between maternal and fetal blood (which never mix), and secretes hCG to maintain the corpus luteum and progesterone production.",
          },
          {
            heading: "Contraception and plant reproduction",
            figure: compareTables(
              {
                title: "Physical & IUD methods",
                columns: ["Method", "How it works", "Effectiveness note"],
                rows: [
                  ["Condom / diaphragm", "Blocks sperm physically", "Also prevents STIs"],
                  ["IUD", "Interferes with implantation", "Long-acting, reversible"],
                ],
              },
              {
                title: "Hormonal & permanent methods",
                columns: ["Method", "How it works", "Effectiveness note"],
                rows: [
                  ["Pill / implant", "Suppresses ovulation", ">99% with perfect use"],
                  ["Sterilisation", "Blocks tubes / vasectomy", "Permanent"],
                ],
              },
              { caption: "Contraception methods compared" },
            ),
            body: "**Barrier methods** (condoms) block sperm; **hormonal methods** (pill, implant) prevent ovulation or implantation; **IUDs** interfere with implantation; **sterilisation** is permanent. Plants reproduce sexually via flowers: pollination → fertilisation → seed/fruit development; many also reproduce asexually by runners, bulbs or cuttings, producing clones.",
          },
        ],
        keyFormulas: [
          {
            name: "Cycle hormones",
            statement:
              "FSH → follicle; oestrogen → endometrium; LH surge → ovulation; progesterone → maintain lining",
          },
          { name: "Fertilisation site", statement: "Oviduct (fallopian tube)" },
          {
            name: "Placenta",
            statement:
              "Exchange surface for nutrients/gases; never mixes maternal and fetal blood",
          },
        ],
        workedExample: {
          figure: menstrualCycleFigure(
            "Oestrogen peak triggers the LH surge that causes ovulation",
          ),
          problem:
            "Which hormone directly triggers ovulation and what triggers its release?",
          solution:
            "LH (luteinising hormone) triggers ovulation; it is released when oestrogen levels reach a peak, producing the LH surge around day 14.",
        },
      },
      questions: [
        {
          id: "mypb5-u2-repro-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where does fertilisation of the ovum usually occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the ovary" },
              { id: "b", text: "In the uterus" },
              { id: "c", text: "In the cervix" },
              { id: "d", text: "In the oviduct (fallopian tube)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fertilisation site",
                statement: "Sperm meet the ovum in the oviduct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The zygote then travels to the uterus for implantation.",
                working: "\\text{oviduct}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** In the oviduct",
            commonErrors: [
              "Choosing the uterus — that is where implantation occurs, not fertilisation.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u2-repro-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which hormone maintains the endometrium during early pregnancy before the placenta is fully developed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Progesterone" },
              { id: "b", text: "Oestrogen alone" },
              { id: "c", text: "LH" },
              { id: "d", text: "FSH" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Progesterone",
                statement:
                  "Maintains the endometrium for implantation; produced by corpus luteum then placenta.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Progesterone thickens and maintains the uterine lining.",
                working: "\\text{progesterone}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Its drop triggers menstruation when there is no pregnancy.",
                working: "\\text{lining maintenance}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Progesterone",
            commonErrors: [
              "Choosing oestrogen — it thickens the lining early in the cycle but progesterone maintains it in pregnancy.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-repro-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A woman tracks her basal body temperature and notices it rises by ~0.5°C after day 14 of her cycle. What does this indicate and why?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "FSH is peaking; temperature rises randomly" },
              { id: "b", text: "Pregnancy is impossible to detect this way" },
              {
                id: "c",
                text: "Menstruation is starting; body temperature always falls",
              },
              {
                id: "d",
                text: "Ovulation has occurred; progesterone raises metabolic heat production",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Fertility awareness",
                statement:
                  "Basal temperature rises after ovulation due to progesterone's thermogenic effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Temperature rise after day 14 coincides with ovulation and corpus luteum formation.",
                working: "\\text{post-ovulation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Progesterone increases metabolic rate and therefore body temperature.",
                working: "\\text{progesterone heat}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct interpretation: ovulation has occurred.",
                working: "\\text{ovulation occurred}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ovulation has occurred; progesterone raises metabolic heat production",
            commonErrors: [
              "Attributing the rise to oestrogen — the rise is specifically due to progesterone.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-repro-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A couple consults a doctor about contraception options.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain how the combined oral contraceptive pill prevents pregnancy.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Compare the pill with a condom in terms of effectiveness and protection against STIs.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A woman asks whether she could become pregnant while taking the pill perfectly. Design a simple explanation of why consistent use matters.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the social and ethical considerations of providing contraception to teenagers.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Contraception",
                statement:
                  "Hormonal methods suppress ovulation; barrier methods block sperm; effectiveness depends on correct use.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The pill contains oestrogen and progesterone that inhibit FSH/LH, preventing follicle development and ovulation.",
                working: "\\text{suppresses ovulation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "It also thickens cervical mucus, impeding sperm.",
                working: "\\text{mucus barrier}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Pill is >99% effective with perfect use but offers no STI protection; condoms are less effective against pregnancy but essential for STI prevention.",
                working: "\\text{efficacy vs STI}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Comparison covers both effectiveness and disease protection.",
                working: "\\text{comparison}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Missed pills lower hormone levels, allowing FSH/LH to trigger ovulation; sperm can survive ~5 days, so timing matters.",
                working: "\\text{missed dose risk}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Explanation links consistency to maintained hormone levels.",
                working: "\\text{consistent levels}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefits: prevents unplanned pregnancy, supports education/health; concerns: parental consent, cultural/religious values, confidentiality.",
                working: "\\text{social/ethical}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Balanced evaluation with at least two valid considerations.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) pill suppresses ovulation via FSH/LH inhibition and thickens mucus; (b) pill more effective for pregnancy, condoms needed for STIs; (c) missed doses allow ovulation; sperm survive several days; (d) benefits = health/education, concerns = consent/culture/confidentiality",
            commonErrors: [
              "In (b), claiming the pill protects against STIs — it does not.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-repro-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the typical length of a menstrual cycle in days?",
          response: {
            type: "numeric",
            parts: [{ label: "Cycle length (days)", answer: 28 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Menstrual cycle",
                statement: "The menstrual cycle lasts about 28 days.",
              },
            ],
            steps: [
              {
                reasoning: "The typical cycle is about 28 days.",
                working: "28",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "28 days",
          },
        },
        {
          id: "mypb5-u2-repro-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A menstrual cycle lasts 30 days and ovulation occurs halfway through. Calculate the day of ovulation and the number of days after ovulation.",
          figure: acctTable(
            ["Cycle length (days)", "Ovulation day", "Days after ovulation"],
            [["30", "15", "15"]],
            { caption: "Ovulation timing in a 30-day cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Ovulation day", answer: 15 },
              { label: "Days after ovulation", answer: 15 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cycle timing",
                statement: "Ovulation day = cycle length / 2.",
              },
            ],
            steps: [
              {
                reasoning: "Ovulation day = $30/2=15$.",
                working: "30/2=15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Days after ovulation = $30-15=15$.",
                working: "30-15=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Day 15; 15 days after ovulation",
          },
        },
        {
          id: "mypb5-u2-repro-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The menstrual cycle is controlled by hormones from the hypothalamus, pituitary and ovary.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the roles of FSH, oestrogen, LH and progesterone.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why menstruation occurs if fertilisation does not happen.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Menstrual cycle",
                statement:
                  "FSH develops follicles, oestrogen thickens endometrium, LH triggers ovulation and progesterone maintains the lining.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "FSH stimulates follicle development and oestrogen thickens the endometrium.",
                working: "FSH+oestrogen",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "LH surge causes ovulation; progesterone maintains the lining for implantation.",
                working: "LH+progesterone",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Without pregnancy, the corpus luteum degenerates and progesterone falls.",
                working: "progesterone\\downarrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The endometrium is no longer maintained, so it breaks down and is shed as menstruation.",
                working: "menstruation",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "FSH/oestrogen prepare the lining, LH causes ovulation and progesterone maintains it; falling progesterone triggers menstruation.",
          },
        },
        {
          id: "mypb5-u2-repro-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A menstrual cycle has four main phases and four key hormones. Calculate the total number of phases plus hormones mentioned.",
          response: {
            type: "numeric",
            parts: [{ label: "Phases plus hormones", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cycle components",
                statement:
                  "The cycle includes phases and hormones such as FSH, oestrogen, LH and progesterone.",
              },
            ],
            steps: [
              {
                reasoning: "Four phases + four hormones = $4+4=8$.",
                working: "4+4=8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "mypb5-u2-repro-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which hormone surge directly triggers ovulation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "LH" },
              { id: "b", text: "Progesterone" },
              { id: "c", text: "FSH" },
              { id: "d", text: "Oestrogen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "LH surge",
                statement: "A peak in LH around mid-cycle triggers ovulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "High oestrogen stimulates the LH surge that releases the ovum.",
                working: "LH\\text{ surge}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** LH",
          },
        },
        {
          id: "mypb5-u2-repro-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An LH surge occurs on day 14 and progesterone peaks on day 21. Calculate the number of days between the LH surge and the progesterone peak, and the number of days from the peak to day 28.",
          figure: acctTable(
            ["Cycle event", "Day"],
            [
              ["LH surge (ovulation)", "14"],
              ["Progesterone peak", "21"],
              ["End of cycle", "28"],
            ],
            { caption: "Key events in the 28-day menstrual cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "LH to peak (days)", answer: 7 },
              { label: "Peak to day 28 (days)", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cycle hormones",
                statement:
                  "LH triggers ovulation; the corpus luteum then produces progesterone.",
              },
            ],
            steps: [
              {
                reasoning: "Day 21 - day 14 = 7 days.",
                working: "21-14=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Day 28 - day 21 = 7 days.",
                working: "28-21=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7 days each interval",
          },
        },
        {
          id: "mypb5-u2-repro-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Fertilisation occurs in the oviduct and the embryo implants in the uterus.",
          parts: [
            {
              label: "a",
              prompt:
                "State where fertilisation normally occurs and what forms first.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe two functions of the placenta.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fertilisation and placenta",
                statement:
                  "Fertilisation occurs in the oviduct; the placenta exchanges materials without mixing maternal and fetal blood.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Fertilisation normally occurs in the oviduct/fallopian tube.",
                working: "oviduct",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The fused sperm and egg form a zygote that develops into a blastocyst.",
                working: "zygote",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The placenta exchanges oxygen and nutrients from mother to fetus.",
                working: "gas+nutrient",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It removes carbon dioxide and waste products from fetal blood.",
                working: "waste\\text{ removal}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fertilisation occurs in the oviduct forming a zygote; the placenta exchanges gases, nutrients and wastes.",
          },
        },
        {
          id: "mypb5-u2-repro-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which contraception method physically blocks sperm from reaching the ovum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hormonal pill" },
              { id: "b", text: "Barrier method such as a condom" },
              { id: "c", text: "IUD" },
              { id: "d", text: "Sterilisation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Barrier contraception",
                statement:
                  "Barrier methods prevent sperm from contacting the ovum.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hormonal methods and IUDs act by different mechanisms.",
                working: "barrier",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Barrier method such as a condom",
          },
        },
        {
          id: "mypb5-u2-repro-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A woman has three menstrual cycles each lasting 30 days. Calculate the total number of days and the number of ovulations.",
          figure: acctTable(
            ["Parameter", "Value"],
            [
              ["Number of cycles", "3"],
              ["Cycle length", "30 days"],
              ["Ovulations per cycle", "1"],
            ],
            { caption: "Three consecutive menstrual cycles" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total days", answer: 90 },
              { label: "Ovulations", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cycle calculation",
                statement:
                  "Total days = number of cycles × cycle length; one ovulation occurs per cycle.",
              },
            ],
            steps: [
              {
                reasoning: "Total days = $3\\times30=90$.",
                working: "3\\times30=90",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each cycle normally includes one ovulation, giving 3.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90 days and 3 ovulations",
          },
        },
        {
          id: "mypb5-u2-repro-q14",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A blastocyst implants on day 6 of a 28-day cycle. Calculate the cycle day of implantation and the number of days remaining until day 28.",
          figure: acctTable(
            ["Event", "Cycle day"],
            [
              ["Implantation", "6"],
              ["End of cycle", "28"],
            ],
            { caption: "Implantation timing in the cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Implantation day", answer: 6 },
              { label: "Days remaining", answer: 22 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Implantation",
                statement:
                  "The blastocyst implants in the endometrium early in pregnancy.",
              },
            ],
            steps: [
              {
                reasoning: "Implantation occurs on the stated day 6.",
                working: "6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Days remaining = $28-6=22$.",
                working: "28-6=22",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Day 6; 22 days remaining",
          },
        },
        {
          id: "mypb5-u2-repro-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which hormone maintains the uterine lining after ovulation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Insulin" },
              { id: "b", text: "Oestrogen only" },
              { id: "c", text: "FSH" },
              { id: "d", text: "Progesterone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Progesterone",
                statement:
                  "Progesterone maintains the endometrium for possible implantation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The corpus luteum secretes progesterone after ovulation.",
                working: "progesterone",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Progesterone",
          },
        },
        {
          id: "mypb5-u2-repro-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which plant reproduction method produces clones?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Seed formation after pollination" },
              { id: "b", text: "Fertilisation in flowers" },
              {
                id: "c",
                text: "Asexual reproduction by runners, bulbs or cuttings",
              },
              { id: "d", text: "Cross-pollination between species" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Asexual plant reproduction",
                statement:
                  "Runners, bulbs and cuttings produce genetically identical clones.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sexual reproduction introduces variation; asexual reproduction clones the parent.",
                working: "clone",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Asexual reproduction by runners, bulbs or cuttings",
          },
        },
        {
          id: "mypb5-u2-repro-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows hormone concentrations across one 28-day menstrual cycle. Calculate the number of days between the oestrogen peak (day 12) and ovulation (day 14), the percentage of the cycle during which progesterone is elevated (days 15–28), and the number of cycle days covered by the data.",
          figure: acctTable(
            ["Cycle day", "Key event", "Dominant hormone"],
            [
              ["1–5", "Menstruation", "Low oestrogen/progesterone"],
              ["6–13", "Follicular phase", "Oestrogen rising"],
              ["14", "Ovulation (LH surge)", "Oestrogen peak, LH surge"],
              ["15–28", "Luteal phase", "Progesterone dominant"],
            ],
            { caption: "Events and hormones across the menstrual cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Days between oestrogen peak and ovulation", answer: 2 },
              { label: "Percentage of cycle with elevated progesterone", answer: 50 },
              { label: "Cycle days covered", answer: 28 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Menstrual cycle phases",
                statement:
                  "The cycle runs ~28 days: menstruation, follicular phase, ovulation around day 14, then the progesterone-dominated luteal phase.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ovulation on day 14 follows the oestrogen peak on day 12 by $14-12=2$ days.",
                working: "14-12=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Progesterone dominates days 15–28: $28-15+1=14$ days, which is $14/28\\times100=50\\%$ of the cycle.",
                working: "(28-15+1)/28=0.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The table spans days 1 to 28, covering 28 cycle days.",
                working: "28\\text{ days}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 days; 50%; 28 days",
          },
        },
      ],
    },
  ],
};
