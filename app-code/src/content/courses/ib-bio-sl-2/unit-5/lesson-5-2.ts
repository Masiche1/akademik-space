import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "biosl-u5-lesson-5-2",
  code: "5-2",
  title: "Circulation, Gas Exchange and Kidney Function",
  goal: "I CAN describe the cardiac cycle and blood vessels, explain gas exchange at the alveoli, and describe how the kidneys regulate water and solute balance.",
  standards: ["Topic B.3", "Topic B.4", "Topic B.5", "Paper 1", "Paper 2"],
  vocabulary: [
    {
      term: "Cardiac cycle",
      definition:
        "The sequence of heart chamber contractions (systole) and relaxations (diastole) that moves blood through the heart and vessels.",
    },
    {
      term: "Double circulation",
      definition:
        "The system in which blood passes through the heart twice per circuit: once to the lungs for oxygenation and once to the body.",
    },
    {
      term: "Alveolus",
      definition:
        "A tiny air sac in the lung where gas exchange occurs across a thin moist membrane into surrounding capillaries.",
    },
    {
      term: "Ventilation",
      definition:
        "The movement of air into and out of the lungs driven by changes in thoracic volume.",
    },
    {
      term: "Nephron",
      definition:
        "The functional unit of the kidney, consisting of a glomerulus and tubule that filters blood and reabsorbs needed substances.",
    },
    {
      term: "Antidiuretic hormone (ADH)",
      definition:
        "A hormone from the pituitary that increases water reabsorption in the kidney tubules when the body is dehydrated.",
    },
  ],
  concepts: [
    {
      id: "biosl-u5-circulatory-system",
      title: "The circulatory system",
      skill:
        "Describe the heart, cardiac cycle, blood vessels and blood components, and explain double circulation.",
      lesson: {
        sections: [
          {
            heading: "The heart and cardiac cycle",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "The four-chambered heart has two atria and two ventricles; one-way **valves** prevent backflow. During **diastole** both atria and ventricles relax and fill; during **systole** the atria contract, then the ventricles contract, forcing blood into the arteries. The **cardiac cycle** repeats about 70 times per minute at rest. The **pacemaker** (SA node) initiates each beat.",
          },
          {
            heading: "Blood vessels",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "**Arteries** carry blood away from the heart under high pressure, with thick muscular walls. **Capillaries** are single-cell-thick exchange vessels where substances move between blood and tissues. **Veins** return blood to the heart at low pressure and have valves to prevent backflow; skeletal-muscle contraction also helps return blood.",
          },
          {
            heading: "Blood and double circulation",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "Blood plasma carries dissolved nutrients, hormones and wastes; **red blood cells** contain haemoglobin that carries oxygen; **white blood cells** fight infection; **platelets** clot wounds. In **double circulation** blood goes heart → lungs → heart → body → heart, keeping oxygenated and deoxygenated blood separate and maintaining high pressure to the body.",
          },
        ],
        keyFormulas: [
          {
            name: "Cardiac cycle",
            statement:
              "Diastole (fill) → atrial systole → ventricular systole → valves close → repeat",
          },
          {
            name: "Double circulation",
            statement:
              "Heart → lungs (oxygenation) → heart → body tissues → heart",
          },
          {
            name: "Vessel roles",
            statement:
              "Arteries: away, high pressure; capillaries: exchange; veins: return, low pressure, valves",
          },
        ],
        workedExample: {
          problem:
            "Trace the path of a red blood cell from the right ventricle to a muscle cell in the leg and back to the right atrium.",
          figure: { kind: "process", layout: "row", stages: [{ title: "Given", subtitle: "Read the data", icon: "book-open" }, { title: "Calculate", subtitle: "Apply the relationship", icon: "calculator" }, { title: "Interpret", subtitle: "State the meaning", icon: "check-circle" }] },
          solution:
            "Right ventricle → pulmonary artery → lungs (gains O2, loses CO2) → pulmonary vein → left atrium → left ventricle → aorta → leg artery → capillary bed in muscle (releases O2, takes up CO2) → leg vein → vena cava → right atrium.",
        },
      },
      questions: [
        {
          id: "biosl-u5-circulatory-system-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which blood vessel carries blood away from the heart?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vena cava" },
              { id: "b", text: "Artery" },
              { id: "c", text: "Vein" },
              { id: "d", text: "Capillary" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Artery",
                statement:
                  "Vessel carrying blood away from the heart under high pressure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Arteries leave the heart; veins and the vena cava return blood to it.",
                working: "away from heart = artery",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Artery",
            commonErrors: [
              "Confusing arteries with veins because of oxygen content — direction from the heart is the defining feature.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "Why does the human heart have two separate circuits (double circulation) rather than one?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "To keep oxygenated and deoxygenated blood separate and maintain high pressure to the body",
              },
              { id: "b", text: "To allow the heart to beat twice as fast" },
              { id: "c", text: "To prevent blood from entering the lungs" },
              {
                id: "d",
                text: "To reduce the total volume of blood in the body",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Double circulation",
                statement:
                  "Blood passes the heart twice per circuit; separation keeps oxygenated blood at high pressure for the body.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pulmonary circuit oxygenates blood; the systemic circuit delivers it to tissues.",
                working: "two circuits",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Separation prevents mixing and the ventricle pumping to the body can generate high pressure.",
                working: "separation + pressure",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** To separate oxygenated blood and maintain body pressure",
            commonErrors: [
              "Thinking double circulation exists to save blood volume.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "During ventricular systole, the pressure inside the ventricles rises sharply. What prevents blood from flowing backwards into the atria at this moment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The atrioventricular (AV) valves" },
              { id: "b", text: "The semilunar valves" },
              { id: "c", text: "Skeletal muscle contraction" },
              { id: "d", text: "Haemoglobin binding oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heart valves",
                statement:
                  "AV valves close when ventricular pressure exceeds atrial pressure; semilunar valves control exit into arteries.",
              },
            ],
            steps: [
              {
                reasoning:
                  "As ventricles contract, pressure exceeds atrial pressure and the AV valves snap shut.",
                working: "ventricular pressure > atrial",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This prevents backflow into the atria; the semilunar valves then open to let blood into the arteries.",
                working: "AV closed, semilunar open",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A 'lub-dub' sound is produced partly by these valves closing.",
                working: "valve closure = heart sounds",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The atrioventricular (AV) valves",
            commonErrors: [
              "Confusing AV valves (between atria and ventricles) with semilunar valves (at artery exits).",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A patient has a condition in which a heart valve fails to close properly, allowing blood to leak backwards. The patient's resting heart rate rises to compensate.",
          parts: [
            {
              label: "a",
              prompt: "State the function of the heart valves.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why a leaking valve forces the heart to beat faster.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe the role of red blood cells and haemoglobin in oxygen transport.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate why regular exercise is recommended for patients with mild valve disease.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heart valves",
                statement:
                  "One-way flaps ensuring blood flows only forwards through the heart.",
              },
              {
                kind: "definition",
                name: "Haemoglobin",
                statement:
                  "Protein in red blood cells that reversibly binds oxygen for transport.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Valves ensure one-way flow, preventing backflow between chambers and into vessels.",
                working: "one-way flow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "They open and close passively in response to pressure changes during the cardiac cycle.",
                working: "pressure-driven opening",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Backflow reduces the volume of blood ejected forward, so less oxygen is delivered per beat.",
                working: "less forward flow per beat",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The heart compensates by beating faster to maintain cardiac output and oxygen supply.",
                working: "rate compensates for volume",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Haemoglobin in red blood cells binds oxygen in the lungs (high O2) and releases it in tissues (low O2).",
                working: "Hb binds in lungs, releases in tissues",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This reversible binding allows efficient oxygen transport in the blood.",
                working: "reversible O2 binding",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Exercise strengthens heart muscle and improves circulation, helping the heart compensate for the leaking valve.",
                working: "strengthens cardiac muscle",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "However, severe disease limits exercise tolerance, so advice must be tailored — exercise is beneficial only for mild cases under guidance.",
                working: "benefit depends on severity",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) One-way valves prevent backflow. (b) Backflow reduces forward output, so rate rises to compensate. (c) Haemoglobin binds O2 in lungs and releases it in tissues. (d) Moderate exercise strengthens the heart but must be matched to severity.",
            commonErrors: [
              "Thinking valves are actively opened by muscles — they respond passively to pressure.",
              "Claiming exercise is always beneficial regardless of disease severity.",
            ],
            examinerNote: "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 R1 (d).",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which structure initiates each heartbeat by generating electrical impulses?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The AV node" },
              { id: "b", text: "A heart valve" },
              { id: "c", text: "The sinoatrial (SA) node" },
              { id: "d", text: "A coronary artery" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SA node",
                statement:
                  "The pacemaker of the heart located in the right atrium; it initiates each heartbeat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The SA node sets the heart rate by firing impulses that spread through the atria.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The sinoatrial (SA) node",
            commonErrors: [
              "Choosing the AV node — it relays the impulse to the ventricles but does not initiate the beat.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which blood vessel carries deoxygenated blood from the heart to the lungs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The vena cava" },
              { id: "b", text: "The pulmonary vein" },
              { id: "c", text: "The pulmonary artery" },
              { id: "d", text: "The aorta" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pulmonary artery",
                statement:
                  "Artery carrying deoxygenated blood from the right ventricle to the lungs for oxygenation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pulmonary artery is an artery (leaves the heart) but carries deoxygenated blood — the exception to the oxygen rule.",
                working: "artery but deoxygenated",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The pulmonary vein carries oxygenated blood back to the heart.",
                working: "vein but oxygenated",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** The pulmonary artery",
            commonErrors: [
              "Choosing the pulmonary vein — despite its name it carries oxygenated blood.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is cardiac output?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The total volume of blood in the body" },
              {
                id: "b",
                text: "The volume of blood pumped by one ventricle per minute",
              },
              { id: "c", text: "The number of heartbeats per day" },
              { id: "d", text: "The pressure inside the arteries" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cardiac output",
                statement:
                  "Volume of blood pumped out of a ventricle per unit time, usually per minute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cardiac output = heart rate × stroke volume; it measures pumping rate per minute.",
                working: "CO = HR x SV",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is a flow rate (volume per time), not a total volume or a pressure.",
                working: "volume/time",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Volume pumped per minute",
            commonErrors: [
              "Confusing cardiac output with blood volume or blood pressure.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Which sequence correctly describes events during one cardiac cycle?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Ventricular systole → atrial systole → diastole",
              },
              {
                id: "b",
                text: "Atrial systole → diastole → ventricular systole",
              },
              {
                id: "c",
                text: "Diastole (filling) → atrial systole → ventricular systole",
              },
              {
                id: "d",
                text: "Ventricular systole → diastole → atrial filling only",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cardiac cycle",
                statement:
                  "Diastole (relaxation and filling) → atrial systole → ventricular systole → valves close → repeat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "During diastole both chambers relax and fill with blood.",
                working: "diastole = filling",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Atrial systole pushes the last blood into the ventricles; then ventricular systole ejects blood into the arteries.",
                working: "atria then ventricles contract",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cycle then repeats; AV and semilunar valves ensure one-way flow.",
                working: "one-way valves",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Diastole → atrial systole → ventricular systole",
            commonErrors: [
              "Putting ventricular systole first — the atria contract just before the ventricles.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why do arteries have much thicker, more muscular walls than veins, even though both carry the same blood?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Arteries must filter the blood before it reaches capillaries",
              },
              {
                id: "b",
                text: "Arteries contain more red blood cells than veins",
              },
              {
                id: "c",
                text: "Veins do not need walls because blood flows by gravity alone",
              },
              {
                id: "d",
                text: "Arteries carry blood at much higher pressure leaving the heart, so they need strong walls to resist it",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vessel wall structure",
                statement:
                  "Wall thickness matches the pressure the vessel must withstand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Blood leaves the heart under high pressure generated by ventricular systole.",
                working: "high pressure from heart",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Thick elastic and muscular walls withstand this pressure and help maintain it; pressure falls along the circuit.",
                working: "thick walls resist pressure",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Veins return blood at low pressure and rely on valves and muscle contraction instead.",
                working: "veins = low pressure + valves",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Arteries carry blood at high pressure and need strong walls",
            commonErrors: [
              "Thinking wall thickness depends on blood type rather than pressure.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A person's heart beats at $80$ beats per minute with a stroke volume of $70$ ml. Calculate the cardiac output in ml per minute.",
          response: {
            type: "numeric",
            parts: [
              { label: "Cardiac output (ml/min)", answer: 5600, tolerance: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cardiac output",
                statement:
                  "$CO = \\text{heart rate} \\times \\text{stroke volume}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify the two quantities and the relationship.",
                working: "CO = HR x SV",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute: $80 \\times 70 = 5600$ ml/min.",
                working: "80 x 70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the answer with correct units (ml/min or $5.6$ litres/min).",
                working: "ml/min",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5600$ ml/min ($5.6$ litres/min)",
            commonErrors: [
              "Dividing instead of multiplying.",
              "Quoting stroke volume alone without units conversion.",
            ],
            examinerNote: "M1 M1 A1. Accept 5.6 litres/min.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A resting heart beats at $72$ beats per minute. Calculate the total number of beats in one day ($24$ hours).",
          response: {
            type: "numeric",
            parts: [{ label: "Beats per day", answer: 103680, tolerance: 100 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Beats per day",
                statement:
                  "$\\text{beats} = \\text{rate (bpm)} \\times 60 \\times 24$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert minutes per hour and hours per day: $72 \\times 60 = 4320$ beats per hour.",
                working: "72 x 60 = 4320/hr",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiply by $24$ hours: $4320 \\times 24 = 103\\,680$ beats.",
                working: "4320 x 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the answer correctly; accept $\\approx 1.0 \\times 10^5$.",
                working: "~104,000 beats",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$103\\,680$ beats per day (about $1.0 \\times 10^5$)",
            commonErrors: [
              "Forgetting to convert minutes to hours — answering $72 \\times 24$.",
              "Arithmetic slips; accept answers within $\\pm 500$.",
            ],
            examinerNote: "M1 M1 A1. Accept 103680 or 1.04e5.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Blood leaving the lungs carries $20$ ml of oxygen per $100$ ml of blood. If the cardiac output is $5000$ ml per minute, calculate the volume of oxygen delivered to the body per minute, in ml.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Oxygen delivered (ml/min)",
                answer: 1000,
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxygen delivery",
                statement:
                  "$\\text{O}_2$ delivered $= \\text{cardiac output} \\times \\text{O}_2$ content fraction",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert the oxygen content to a fraction: $\\frac{20}{100} = 0.20$ ml O2 per ml blood.",
                working: "20/100 = 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by cardiac output: $5000 \\times 0.20$.",
                working: "5000 x 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $1000$ ml of oxygen per minute.",
                working: "= 1000 ml/min",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Units are ml O2 per minute; the answer equals $1$ litre of oxygen per minute.",
                working: "ml O2/min",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1000$ ml of oxygen per minute ($1$ litre/min)",
            commonErrors: [
              "Multiplying $5000$ by $20$ without converting to a fraction ($0.20$).",
              "Using $20$ ml directly as if it were per ml of blood.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 1 litre/min.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "During exercise a person's resting heart rate of $70$ beats per minute rises to $98$ beats per minute. Calculate the percentage increase in heart rate.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage increase (%)", answer: 40, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "$\\% = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Change: $98 - 70 = 28$ beats per minute.",
                working: "28 bpm increase",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage: $\\frac{28}{70} \\times 100 = 40\\%$.",
                working: "28/70 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct percentage relative to resting rate.",
                working: "40%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40\\%$",
            commonErrors: [
              "Dividing by $98$ instead of $70$.",
              "Quoting the absolute change ($28$ bpm) rather than a percentage.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A patient's blood pressure is recorded as $120/80$ mmHg (systolic/diastolic). Using the approximation $MAP = \\frac{\\text{systolic} + 2 \\times \\text{diastolic}}{3}$, calculate the mean arterial pressure in mmHg.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Mean arterial pressure (mmHg)",
                answer: 93.3,
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean arterial pressure",
                statement:
                  "$MAP = \\frac{\\text{systolic} + 2 \\times \\text{diastolic}}{3}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute: $\\frac{120 + 2 \\times 80}{3}$.",
                working: "(120 + 160)/3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate numerator: $120 + 160 = 280$.",
                working: "280",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{280}{3} = 93.3$ mmHg.",
                working: "280/3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Answer lies between systolic and diastolic, closer to diastolic — sensible for MAP.",
                working: "between 80 and 120",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$93.3$ mmHg (accept $93$–$93.4$)",
            commonErrors: [
              "Averaging systolic and diastolic directly ($100$) instead of weighting diastolic twice.",
              "Forgetting the denominator of $3$.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 93 or 93.3.",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The heart completes one cardiac cycle every $0.8$ seconds at rest.",
          parts: [
            {
              label: "a",
              prompt:
                "State the two phases of the cardiac cycle and what happens in each.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the role of the heart valves during the cycle.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why the SA node is called the pacemaker.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate how many cardiac cycles occur per minute at this rate.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cardiac cycle",
                statement:
                  "Alternating relaxation (diastole) and contraction (systole) that moves blood through the heart.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Diastole: atria and ventricles relax and fill with blood.",
                working: "diastole = filling",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Systole: atria then ventricles contract, ejecting blood into arteries.",
                working: "systole = ejection",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "AV valves close when ventricular pressure exceeds atrial pressure, preventing backflow into atria.",
                working: "AV valves prevent backflow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Semilunar valves open to let blood into arteries and close to prevent backflow into ventricles.",
                working: "semilunar valves at artery exits",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The SA node in the right atrium fires first each cycle, setting the rhythm and rate of the heartbeat.",
                working: "SA node sets rhythm",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Its impulses spread through the atria and are relayed by the AV node to the ventricles — it is the natural pacemaker.",
                working: "impulse → AV node → ventricles",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Cycles per minute $= \\frac{60}{0.8} = 75$.",
                working: "60/0.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This matches a typical resting heart rate of about $75$ beats per minute.",
                working: "75 bpm",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Diastole = filling; systole = contraction and ejection. (b) Valves enforce one-way flow. (c) SA node initiates each beat and sets the rate. (d) $\\frac{60}{0.8} = 75$ cycles per minute.",
            commonErrors: [
              "Describing systole as relaxation — systole is contraction.",
              "Forgetting to convert seconds to minutes in part (d).",
            ],
            examinerNote: "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 A1 (d).",
          },
        },
        {
          id: "biosl-u5-circulatory-system-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A patient cuts his finger. Within a minute the wound clots and bleeding stops. Blood tests show normal numbers of red blood cells but a slightly low platelet count.",
          parts: [
            {
              label: "a",
              prompt: "Describe the roles of the main components of blood.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain how platelets and plasma proteins contribute to clotting.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Predict the effect of the low platelet count on wound healing.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate why clotting is essential but also potentially dangerous.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Blood components",
                statement:
                  "Plasma transports dissolved substances; red cells carry oxygen; white cells fight infection; platelets clot wounds.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Plasma carries dissolved nutrients, hormones, CO2 and wastes.",
                working: "plasma = transport",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Red blood cells contain haemoglobin for oxygen transport.",
                working: "RBC + haemoglobin",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "White blood cells phagocytose pathogens and produce antibodies; platelets initiate clotting.",
                working: "WBC immunity + platelets clot",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Platelets aggregate at the wound and release factors that trigger a cascade.",
                working: "platelet plug + cascade",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Fibrinogen is converted to fibrin threads that mesh the plug into a stable clot.",
                working: "fibrin mesh",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The clot seals the vessel so blood loss stops and repair can begin.",
                working: "seals vessel",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "With fewer platelets the initial plug forms more slowly and is weaker.",
                working: "slower, weaker plug",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Bleeding may be prolonged or recur — a bleeding tendency rather than immediate failure.",
                working: "prolonged bleeding",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Essential: prevents blood loss and infection at wounds.",
                working: "stops haemorrhage",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Dangerous: inappropriate clotting in vessels causes thrombosis or blocks blood supply (e.g. stroke, heart attack).",
                working: "thrombosis risk",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Plasma transports; RBCs carry O2; WBCs fight infection; platelets clot. (b) Platelets form a plug; fibrin mesh stabilises it. (c) Slower, weaker clot → prolonged bleeding. (d) Essential to stop blood loss but dangerous if clots form inside vessels.",
            commonErrors: [
              "Attributing oxygen transport to plasma rather than haemoglobin.",
              "Ignoring that low platelets delay rather than prevent clotting.",
            ],
            examinerNote: "M1 M1 A1 (a); M1 M1 A1 (b); M1 A1 (c); M1 R1 (d).",
          },
        },
      ],
    },
    {
      id: "biosl-u5-gas-exchange-kidneys",
      title: "Gas exchange and kidney function",
      skill:
        "Describe ventilation and alveolar gas exchange, and explain how the nephron and ADH regulate osmoregulation.",
      lesson: {
        sections: [
          {
            heading: "Ventilation and gas exchange",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "**Ventilation** moves air into and out of the lungs: the diaphragm and intercostal muscles change thoracic volume, lowering pressure to draw air in. Inside the lungs, **alveoli** provide a huge surface area with walls one cell thick, kept moist and surrounded by capillaries — ideal for diffusion. Oxygen diffuses into blood and CO2 diffuses out, down their concentration gradients.",
          },
          {
            heading: "Oxygen transport",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "Oxygen binds reversibly to **haemoglobin** in red blood cells. In the lungs (high O2) haemoglobin loads oxygen; in tissues (low O2) it unloads it. CO2 is transported mainly as bicarbonate ions in plasma, with some dissolved gas and bound to haemoglobin.",
          },
          {
            heading: "Kidneys and osmoregulation",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "Each **nephron** filters blood at the glomerulus; the tubule reabsorbs glucose, ions and most water while excess water and urea form urine. **ADH** from the pituitary increases water reabsorption in the tubule when the body is dehydrated (detected by osmoreceptors), concentrating urine; low ADH produces dilute urine. Aldosterone regulates sodium and potassium.",
          },
        ],
        keyFormulas: [
          {
            name: "Alveolus adaptations",
            statement:
              "Thin walls + large surface area + moist lining + rich capillary supply → rapid diffusion",
          },
          {
            name: "Gas exchange direction",
            statement:
              "O2 diffuses alveolus → blood; CO2 diffuses blood → alveolus",
          },
          {
            name: "ADH control",
            statement:
              "Dehydration → osmoreceptors → ADH → more water reabsorption → concentrated urine",
          },
        ],
        workedExample: {
          problem:
            "A person drinks very little water for a day. Predict the effect on ADH secretion and urine concentration, and explain.",
          figure: { kind: "process", layout: "row", stages: [{ title: "Given", subtitle: "Read the data", icon: "book-open" }, { title: "Calculate", subtitle: "Apply the relationship", icon: "calculator" }, { title: "Interpret", subtitle: "State the meaning", icon: "check-circle" }] },
          solution:
            "Blood osmotic pressure rises; osmoreceptors detect this and trigger ADH release; ADH makes tubules reabsorb more water; urine volume falls and becomes concentrated (dark).",
        },
      },
      questions: [
        {
          id: "biosl-u5-gas-exchange-kidneys-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In which direction does oxygen move during gas exchange in the lungs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "From blood into the alveolus" },
              { id: "b", text: "From the alveolus into the diaphragm" },
              { id: "c", text: "From the alveolus into the blood" },
              { id: "d", text: "From the trachea into the bronchi" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas exchange by diffusion",
                statement:
                  "Gases diffuse down concentration gradients across the thin alveolar membrane.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxygen concentration is higher in alveolar air than in blood arriving at the lungs, so O2 diffuses into blood.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** From alveolus into blood",
            commonErrors: [
              "Reversing the direction — remember CO2 moves the opposite way.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "Which features of the alveoli make them efficient surfaces for gas exchange?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Thin walls, very large surface area, moist lining and dense capillary network",
              },
              { id: "b", text: "Thick walls and a small surface area" },
              { id: "c", text: "Cartilage rings and ciliated lining" },
              { id: "d", text: "Strong muscles and valves" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alveolus adaptations",
                statement:
                  "Thin moist walls, huge surface area and capillary supply maximise diffusion rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Thin walls shorten the diffusion distance; large area and moist lining maximise exchange.",
                working: "thin + large + moist",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Dense capillaries maintain steep concentration gradients by carrying blood away quickly.",
                working: "capillaries maintain gradient",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Thin walls, large surface area, moist lining, capillary network",
            commonErrors: [
              "Describing trachea features (cartilage, cilia) rather than alveoli.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A person becomes dehydrated after heavy exercise. What happens to ADH secretion and urine production?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "ADH increases and urine volume increases" },
              {
                id: "b",
                text: "ADH is unchanged because it controls sodium, not water",
              },
              {
                id: "c",
                text: "ADH increases and urine volume decreases while becoming more concentrated",
              },
              { id: "d", text: "ADH decreases and urine becomes more dilute" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmoregulation",
                statement:
                  "Dehydration raises blood osmotic pressure → osmoreceptors trigger ADH → more water reabsorption → concentrated urine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dehydration concentrates the blood; osmoreceptors detect the rise in osmotic pressure.",
                working: "blood osmolarity rises",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "ADH is released from the pituitary and increases water reabsorption in the nephron tubules.",
                working: "ADH → water reabsorption",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Less water reaches urine, so volume falls and urine becomes concentrated — conserving body water.",
                working: "less, darker urine",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** ADH increases; urine volume falls and becomes concentrated",
            commonErrors: [
              "Reversing the ADH response — dehydration triggers more, not less, ADH.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A researcher studies two groups of students: Group A drinks 1 litre of water before a 2-hour exam; Group B drinks nothing. Urine volume is measured for 3 hours after the exam. Group A produces about 900 ml of pale urine; Group B produces about 300 ml of dark urine.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why Group A produced a larger volume of paler urine.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Name the hormone that differs between the two groups and state where it is produced.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe the role of the glomerulus and tubule in urine formation.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the reliability of using urine colour as a measure of hydration.",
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
                  "Water intake lowers blood osmotic pressure → less ADH → less water reabsorption → dilute, high-volume urine.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Group A drank 1 litre, diluting the blood and lowering osmotic pressure.",
                working: "water intake → low osmolarity",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Less ADH → tubules reabsorb less water → more water excreted as pale, dilute urine.",
                working: "low ADH → dilute urine",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "ADH (antidiuretic hormone).",
                working: "ADH",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Produced by the pituitary gland (posterior pituitary).",
                working: "pituitary",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The glomerulus filters blood, forming a filtrate of water, glucose, ions and urea.",
                working: "glomerular filtration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The tubule reabsorbs useful substances (glucose, ions, most water) back into blood; the rest becomes urine.",
                working: "tubular reabsorption",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Urine colour does correlate with concentration — pale usually means well hydrated.",
                working: "colour ∝ concentration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "But it is affected by diet (vitamins, beetroots), medications and lighting; volume and specific gravity or blood osmolarity are more reliable.",
                working: "confounding factors",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) More water consumed → less ADH → dilute, high-volume urine. (b) ADH from the pituitary. (c) Glomerulus filters blood; tubule reabsorbs useful substances. (d) Useful rough indicator but confounded by diet, drugs and lighting — less reliable than direct measures.",
            commonErrors: [
              "Claiming Group B's dark urine means kidney damage — it simply reflects concentrated urine.",
              "Forgetting that glucose is fully reabsorbed in a healthy nephron.",
            ],
            examinerNote: "M1 A1 (a); B1 A1 (b); M1 A1 (c); M1 R1 (d).",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which muscle contracts mainly to draw air into the lungs during inhalation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The intercostal relaxers only" },
              { id: "b", text: "The heart" },
              { id: "c", text: "The abdominal wall" },
              { id: "d", text: "The diaphragm" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ventilation",
                statement:
                  "Inhalation is driven mainly by diaphragm contraction, increasing thoracic volume and lowering pressure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diaphragm contraction flattens the dome, enlarging the thorax; external intercostals assist.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The diaphragm",
            commonErrors: [
              "Choosing muscles of exhalation — exhalation at rest is largely passive recoil.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In what form is most carbon dioxide transported in the blood?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "As carbonic acid in red cells only" },
              { id: "b", text: "Bound to haemoglobin exclusively" },
              { id: "c", text: "Bicarbonate ions in plasma" },
              { id: "d", text: "Dissolved CO2 gas only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CO2 transport",
                statement:
                  "Most CO2 is converted to bicarbonate ions ($HCO_3^-$) in red cells and transported in plasma.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CO2 reacts with water to form carbonic acid, which dissociates to bicarbonate and hydrogen ions.",
                working: "CO2 + H2O → HCO3- + H+",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bicarbonate is the main transport form; some CO2 is also dissolved or bound to haemoglobin.",
                working: "bicarbonate = main form",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Bicarbonate ions in plasma",
            commonErrors: [
              "Assuming CO2 is carried only by haemoglobin like oxygen.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of cilia lining the trachea and bronchi?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To produce surfactant" },
              { id: "b", text: "To exchange oxygen with the blood" },
              { id: "c", text: "To warm incoming air" },
              {
                id: "d",
                text: "To move mucus and trapped particles upward toward the throat",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ciliated epithelium",
                statement:
                  "Cilia beat in waves to sweep mucus containing trapped particles up to the throat — the mucociliary escalator.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mucus traps dust and pathogens; cilia move the mucus upward for swallowing or coughing.",
                working: "mucus escalator",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This protects the lower airways from infection and debris.",
                working: "protection from particles",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Move mucus and trapped particles upward",
            commonErrors: [
              "Confusing cilia with gas-exchange surfaces — exchange happens in alveoli, not airways.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Capillaries surrounding alveoli have walls only one cell thick. Why is this important for gas exchange?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It allows red blood cells to pass through the walls",
              },
              {
                id: "b",
                text: "It prevents carbon dioxide from entering the blood",
              },
              {
                id: "c",
                text: "It minimises the diffusion distance so gases cross quickly down their concentration gradients",
              },
              {
                id: "d",
                text: "It makes the capillaries stronger against high blood pressure",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion distance",
                statement:
                  "Rate of diffusion is inversely related to distance; thin walls maximise gas exchange rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alveolar walls are also thin, so together the barrier between air and blood is extremely short.",
                working: "thin alveolus + thin capillary",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Short diffusion distance lets O2 and CO2 move rapidly down their concentration gradients.",
                working: "short distance → fast diffusion",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is essential because blood flows quickly through pulmonary capillaries, leaving little time for exchange.",
                working: "fast blood flow needs fast diffusion",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Minimises diffusion distance for rapid exchange",
            commonErrors: [
              "Describing strength as the reason — thin walls are for diffusion, not pressure resistance.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A drug blocks the action of ADH on the kidney tubules. What effect would this most likely have on a dehydrated person?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They would produce concentrated urine and become more dehydrated",
              },
              {
                id: "b",
                text: "They would retain more water because ADH is blocked",
              },
              {
                id: "c",
                text: "They would be unable to reabsorb water effectively, producing large volumes of dilute urine and worsening dehydration",
              },
              { id: "d", text: "No effect, because ADH only controls sodium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "ADH function",
                statement:
                  "ADH increases water reabsorption in nephron tubules; blocking it causes dilute, high-volume urine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without ADH action, the tubules cannot reabsorb extra water even when the body is dehydrated.",
                working: "no ADH action → no extra reabsorption",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More water is lost as dilute urine, so dehydration worsens despite the body's signals.",
                working: "water loss → worse dehydration",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is the mechanism of diabetes insipidus, where water control fails.",
                working: "diabetes insipidus mechanism",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Large volumes of dilute urine; dehydration worsens",
            commonErrors: [
              "Thinking blocking a hormone increases its effect — an antagonist removes the response.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A person breathes at rest with a tidal volume of $500$ ml and a breathing rate of $12$ breaths per minute. Calculate the ventilation rate in litres per minute.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Ventilation rate (litres/min)",
                answer: 6,
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ventilation rate",
                statement:
                  "$\\text{ventilation} = \\text{tidal volume} \\times \\text{breathing rate}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply tidal volume by breaths per minute: $500 \\times 12$.",
                working: "500 x 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert ml to litres: $6000$ ml $= 6.0$ litres.",
                working: "6000 ml = 6 L",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer in litres per minute.",
                working: "litres/min",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.0$ litres per minute",
            commonErrors: [
              "Quoting $6000$ ml without converting to litres.",
              "Dividing instead of multiplying.",
            ],
            examinerNote:
              "M1 M1 A1. Accept 6 litres/min or 6000 ml/min with units.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The kidneys filter about $180$ litres of fluid per day at the glomerulus, but only about $1.5$ litres is excreted as urine. Calculate the percentage of filtered water that is reabsorbed.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Percentage reabsorbed (%)",
                answer: 99.2,
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage reabsorption",
                statement:
                  "$\\% = \\frac{\\text{reabsorbed}}{\\text{filtered}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water reabsorbed $= 180 - 1.5 = 178.5$ litres per day.",
                working: "178.5 L reabsorbed",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Divide by filtered volume: $\\frac{178.5}{180} \\times 100$.",
                working: "178.5/180 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $\\approx 99.2\\%$.",
                working: "99.17%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Almost all filtered water is reclaimed — only about $0.8\\%$ is lost in urine.",
                working: "0.8% lost",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$99.2\\%$ (accept $99$–$99.3\\%$)",
            commonErrors: [
              "Dividing $1.5$ by $180$ to get the percentage excreted and forgetting to subtract from $100\\%$.",
              "Rounding to $99\\%$ without justification — accept with working.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 99.17% or 99%.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The partial pressure of oxygen in alveolar air is $100$ mmHg and in the pulmonary capillary blood arriving at the lungs is $40$ mmHg. Calculate the partial pressure difference driving oxygen diffusion into the blood.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Partial pressure difference (mmHg)",
                answer: 60,
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Diffusion gradient",
                statement:
                  "$\\Delta P = P_{\\text{alveolus}} - P_{\\text{blood}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxygen diffuses down its partial pressure gradient from alveolus to blood.",
                working: "alveolus → blood",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Difference $= 100 - 40 = 60$ mmHg.",
                working: "100 - 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the gradient and direction; units mmHg.",
                working: "60 mmHg gradient",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ mmHg",
            commonErrors: [
              "Subtracting in the wrong direction or giving $140$ mmHg.",
              "Describing the gradient but not calculating it.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "With high ADH activity a person produces $0.5$ litres of urine per day; with low ADH activity they produce $2.5$ litres per day. Calculate the percentage reduction in urine volume when ADH is high.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage reduction (%)", answer: 80, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "$\\% = \\frac{\\text{original} - \\text{new}}{\\text{original}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Original volume (low ADH): $2.5$ L; new volume (high ADH): $0.5$ L; reduction $= 2.0$ L.",
                working: "2.5 → 0.5 L",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage $= \\frac{2.0}{2.5} \\times 100 = 80\\%$.",
                working: "2/2.5 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Correct percentage relative to the low-ADH (original) volume.",
                working: "80% reduction",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80\\%$",
            commonErrors: [
              "Using $0.5$ as the denominator, giving $400\\%$ — the original value is $2.5$ L.",
            ],
            examinerNote: "M1 M1 A1. Accept 80%.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "During moderate exercise a person consumes $250$ ml of oxygen per minute and produces $200$ ml of carbon dioxide per minute. Calculate the respiratory quotient ($RQ = \\frac{\\text{CO}_2\\ \\text{produced}}{\\text{O}_2\\ \\text{consumed}}$).",
          response: {
            type: "numeric",
            parts: [
              { label: "Respiratory quotient", answer: 0.8, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Respiratory quotient",
                statement:
                  "$RQ = \\frac{\\text{CO}_2\\ \\text{produced}}{\\text{O}_2\\ \\text{consumed}}$; $RQ = 1$ for carbohydrate, $\\approx 0.7$ for fat",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values: $RQ = \\frac{200}{250}$.",
                working: "200/250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $0.8$.",
                working: "= 0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "RQ is a ratio with no units.",
                working: "dimensionless",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "An RQ of $0.8$ is consistent with mixed fuel use (carbohydrate and fat) during moderate exercise.",
                working: "mixed fuels",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$RQ = 0.8$",
            commonErrors: [
              "Inverting the ratio to get $1.25$.",
              "Adding units to a ratio — RQ is dimensionless.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 0.80.",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The lungs contain millions of tiny alveoli clustered at the ends of bronchioles.",
          parts: [
            {
              label: "a",
              prompt:
                "State three structural adaptations of alveoli for gas exchange.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe the direction of diffusion of oxygen and carbon dioxide during gas exchange.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how ventilation maintains the concentration gradients for these gases.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one factor that could reduce the rate of gas exchange and justify your choice.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alveolar adaptations",
                statement:
                  "Thin moist walls, huge surface area and dense capillary supply maximise diffusion of gases.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Walls are one cell thick, minimising diffusion distance.",
                working: "thin walls",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Millions of alveoli give a very large surface area.",
                working: "large surface area",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Alveoli are moist and surrounded by capillaries maintaining gradients.",
                working: "moist + capillaries",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Oxygen diffuses from alveolar air into the blood; carbon dioxide diffuses from blood into alveolar air.",
                working: "O2 in, CO2 out",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each moves down its own concentration/partial-pressure gradient.",
                working: "down gradients",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Ventilation continuously replaces alveolar air, keeping alveolar O2 high and CO2 low.",
                working: "fresh air maintains gradients",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Rapid blood flow through capillaries removes gases, sustaining the gradient between air and blood.",
                working: "blood flow sustains gradient",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Any valid factor with justification: e.g. emphysema thickens/destroys alveolar walls reducing surface area; or reduced ventilation lowers alveolar O2.",
                working: "emphysema or hypoventilation",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Thin walls, huge surface area, moist lining with capillary network. (b) O2 diffuses into blood; CO2 diffuses into alveoli — both down gradients. (c) Ventilation and blood flow maintain the gradients. (d) Any valid impairment (e.g. thickened walls, reduced ventilation) with justification.",
            commonErrors: [
              "Describing gas exchange as active transport — it is passive diffusion.",
              "Reversing the direction of CO2 diffusion.",
            ],
            examinerNote: "M1 M1 A1 (a); M1 A1 (b); M1 A1 (c); R1 (d).",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A patient with a pituitary tumour that reduces ADH secretion drinks normally but produces about $4$ litres of very dilute urine per day. Blood tests show plasma osmolarity rising dangerously high.",
          parts: [
            {
              label: "a",
              prompt: "Name the condition and state its cause.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the normal role of ADH in water balance.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why this patient produces large volumes of dilute urine despite being dehydrated.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Evaluate two possible treatments for this patient.",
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
                  "ADH controls water reabsorption in nephrons; deficiency causes water loss and rising plasma osmolarity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Diabetes insipidus — caused by ADH deficiency from the pituitary (or failure of tubules to respond).",
                working: "diabetes insipidus",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "It is unrelated to diabetes mellitus; the 'insipidus' refers to tasteless (dilute) urine.",
                working: "not sugar diabetes",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Osmoreceptors detect blood osmotic pressure and trigger ADH release when water is needed.",
                working: "osmoreceptors → ADH",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "ADH makes nephron tubules reabsorb more water back into the blood.",
                working: "water reabsorption",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Result: less water lost in urine, which becomes concentrated — conserving body water.",
                working: "concentrated urine",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Without ADH, tubules reabsorb minimal water regardless of need.",
                working: "no ADH → minimal reabsorption",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Excess filtered water passes to urine, producing large volumes of dilute urine.",
                working: "dilute, high-volume urine",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Water lost exceeds intake → plasma concentrates → osmolarity rises dangerously.",
                working: "dehydration → high osmolarity",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Treatment 1: synthetic ADH (desmopressin) replaces the missing hormone.",
                working: "desmopressin",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Treatment 2: ensure adequate water intake or treat the underlying tumour — evaluate effectiveness, side effects and addressing cause.",
                working: "hydration + treat cause",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Diabetes insipidus from ADH deficiency. (b) ADH increases tubular water reabsorption, conserving water. (c) No ADH → minimal reabsorption → dilute high-volume urine → dehydration. (d) Synthetic ADH (desmopressin) and/or treating the tumour plus ensuring water intake.",
            commonErrors: [
              "Confusing diabetes insipidus with diabetes mellitus.",
              "Suggesting insulin as treatment — it is unrelated to water balance.",
            ],
            examinerNote: "B1 A1 (a); M1 M1 A1 (b); M1 M1 A1 (c); M1 R1 (d).",
          },
        },
        {
          id: "biosl-u5-gas-exchange-kidneys-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "For Circulation, Gas Exchange and Kidney Function, the figure tabulates four recorded sample counts. Calculate the range, the mean count, and the percentage decrease from the first to the last sample.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Recorded biological values",
                columns: ["Sample", "Count", "Unit"],
                rows: [
                  ["Sample 1", "120", "individuals"],
                  ["Sample 2", "80", "individuals"],
                  ["Sample 3", "60", "individuals"],
                  ["Sample 4", "40", "individuals"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Range of counts", answer: 80, unit: "individuals" },
              { label: "Mean count", answer: 75, unit: "individuals" },
              {
                label: "Percentage decrease from first to last sample",
                answer: 66.7,
                tolerance: 0.1,
                unit: "%",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Descriptive statistics",
                statement:
                  "Range is maximum minus minimum; mean is the sum divided by the number of values; percentage decrease uses the first value as the base.",
              },
            ],
            steps: [
              {
                reasoning: "The largest count is $120$ and the smallest is $40$, so the range is $120 - 40 = 80$.",
                working: "120 - 40 = 80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The mean is $(120 + 80 + 60 + 40)/4 = 300/4 = 75$.",
                working: "\\frac{120+80+60+40}{4} = 75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The decrease is $(120 - 40)/120 \\times 100 = 66.7\\%$.",
                working: "\\frac{120-40}{120} \\times 100 = 66.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ individuals; $75$ individuals; $66.7\\%$",
            commonErrors: [
              "Using the last value as the base for percentage decrease instead of the first value.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
      ],
    },
  ],
};
