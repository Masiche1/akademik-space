import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "biosl-u5-lesson-5-3",
  code: "5-3",
  title: "Reproduction and Plant Physiology",
  goal: "I CAN describe human reproduction and the hormonal control of the menstrual cycle, and explain transport, tropisms and reproduction in flowering plants.",
  standards: ["Topic B.6", "Topic B.7", "Paper 1", "Paper 2"],
  vocabulary: [
    {
      term: "Fertilisation",
      definition: "The fusion of male and female gametes to form a zygote.",
    },
    {
      term: "Menstrual cycle",
      definition:
        "The monthly hormonal cycle in females involving the ovary and uterus, preparing for possible pregnancy.",
    },
    {
      term: "Xylem",
      definition:
        "Plant tissue that transports water and dissolved minerals from roots to leaves.",
    },
    {
      term: "Phloem",
      definition:
        "Plant tissue that transports sugars (sucrose) from sources such as leaves to sinks such as roots and fruits.",
    },
    {
      term: "Transpiration",
      definition:
        "The loss of water vapour from aerial parts of plants, mainly through stomata, driving the transpiration stream.",
    },
    {
      term: "Tropism",
      definition:
        "A directional growth response of a plant to a stimulus, such as auxin-mediated bending towards light.",
    },
  ],
  concepts: [
    {
      id: "biosl-u5-human-reproduction",
      title: "Human reproduction",
      skill:
        "Describe gametogenesis, fertilisation, implantation and hormonal control of the menstrual cycle.",
      lesson: {
        sections: [
          {
            heading: "Gametes and fertilisation",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "**Gametes** are haploid sex cells: sperm produced in the testes and ova produced in the ovaries. During intercourse sperm travel through the cervix and uterus to the oviduct, where **fertilisation** occurs — usually one sperm fuses with the ovum to form a diploid zygote. The zygote divides as it travels to the uterus and **implants** in the endometrium.",
          },
          {
            heading: "The menstrual cycle",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "The cycle (~28 days) is coordinated by the pituitary and ovaries. **FSH** stimulates follicle development; the follicle releases **oestrogen**, which thickens the endometrium and triggers an **LH surge** causing **ovulation** (~day 14). The empty follicle becomes the corpus luteum, secreting **progesterone** to maintain the endometrium. If no pregnancy occurs, progesterone and oestrogen fall, the endometrium breaks down (menstruation) and the cycle restarts.",
          },
          {
            heading: "Pregnancy and prevention",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "If fertilisation occurs, the embryo secretes hCG, maintaining the corpus luteum and progesterone so the endometrium is not shed. Hormonal contraceptives (the pill) supply oestrogen/progesterone to suppress FSH and LH, preventing ovulation; barrier methods prevent sperm reaching the ovum; emergency and permanent methods also exist.",
          },
        ],
        keyFormulas: [
          {
            name: "Cycle hormones",
            statement:
              "FSH → follicle → oestrogen → endometrium thickens + LH surge → ovulation → corpus luteum → progesterone",
          },
          {
            name: "No pregnancy",
            statement:
              "Progesterone + oestrogen fall → endometrium breaks down → menstruation",
          },
          {
            name: "Pregnancy",
            statement:
              "Embryo hCG → corpus luteum maintained → progesterone stays high → no menstruation",
          },
        ],
        workedExample: {
          problem:
            "Explain why the contraceptive pill prevents pregnancy even though ovulation is the usual target.",
          figure: { kind: "process", layout: "row", stages: [{ title: "Given", subtitle: "Read the data", icon: "book-open" }, { title: "Calculate", subtitle: "Apply the relationship", icon: "calculator" }, { title: "Interpret", subtitle: "State the meaning", icon: "check-circle" }] },
          solution:
            "The pill supplies oestrogen and progesterone, which inhibit FSH and LH release from the pituitary; without the LH surge no ovulation occurs, so no ovum is available for fertilisation.",
        },
      },
      questions: [
        {
          id: "biosl-u5-human-reproduction-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Where does fertilisation normally occur in humans?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the ovary" },
              { id: "b", text: "In the oviduct (fallopian tube)" },
              { id: "c", text: "In the cervix" },
              { id: "d", text: "In the uterus" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fertilisation",
                statement:
                  "Fusion of sperm and ovum, normally occurring in the oviduct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The ovum is released into the oviduct where it can meet sperm; the zygote then travels to the uterus.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** In the oviduct",
            commonErrors: [
              "Placing fertilisation in the uterus — implantation occurs there, not fertilisation.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What triggers ovulation during the menstrual cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "FSH directly rupturing the follicle" },
              { id: "b", text: "A surge of LH from the pituitary" },
              { id: "c", text: "A fall in oestrogen only" },
              { id: "d", text: "A surge of progesterone" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "LH surge",
                statement:
                  "A sharp rise in luteinising hormone around day 14 that triggers ovulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oestrogen from the developing follicle feeds back to the pituitary, triggering the LH surge.",
                working: "oestrogen → LH surge",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The LH surge causes the mature follicle to release the ovum — ovulation.",
                working: "LH surge → ovulation",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** An LH surge",
            commonErrors: [
              "Confusing LH (triggers ovulation) with FSH (stimulates follicle growth) or progesterone (maintains endometrium).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A woman is using an intrauterine device (IUD) that releases copper ions. Which statement best describes how it prevents pregnancy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It suppresses FSH so no follicles develop" },
              { id: "b", text: "It destroys ova in the ovary" },
              {
                id: "c",
                text: "It blocks the LH surge so ovulation never occurs",
              },
              {
                id: "d",
                text: "It prevents implantation and immobilises sperm in the uterus",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "IUD",
                statement:
                  "Device placed in the uterus; copper IUDs create an environment hostile to sperm and prevent implantation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Copper ions are spermicidal and create a uterine environment that prevents implantation.",
                working: "sperm immobilised + no implantation",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Unlike the pill, an IUD does not act through pituitary hormones — ovulation may still occur.",
                working: "does not affect ovulation",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Options about FSH, LH or ova are wrong because the IUD acts locally in the uterus.",
                working: "local uterine action",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Prevents implantation and immobilises sperm",
            commonErrors: [
              "Assuming all contraception works by stopping ovulation.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A doctor measures hormone levels in a patient across days 1–28 of her cycle. Oestrogen peaks around day 13, LH surges on day 14, progesterone rises after day 15 and both fall around day 26.",
          parts: [
            {
              label: "a",
              prompt: "State the role of oestrogen in the menstrual cycle.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the significance of the LH surge on day 14.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Predict what happens around day 26 if no fertilisation occurs, and explain.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate how reliable basal body temperature tracking is for detecting ovulation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Menstrual cycle",
                statement:
                  "Monthly cycle of follicle development, ovulation and endometrial preparation controlled by FSH, LH, oestrogen and progesterone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Oestrogen thickens the endometrium and triggers the LH surge via positive feedback.",
                working: "endometrium + LH surge",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "It is secreted by the developing ovarian follicle.",
                working: "from follicle",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The LH surge triggers ovulation — release of the ovum from the mature follicle.",
                working: "LH surge → ovulation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "It marks the most fertile period of the cycle.",
                working: "peak fertility",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Progesterone and oestrogen fall, the endometrium breaks down and menstruation begins, restarting the cycle.",
                working: "hormones fall → menstruation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Without hCG from an embryo, the corpus luteum degenerates and hormone support is withdrawn.",
                working: "no hCG → corpus luteum fails",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Basal body temperature rises slightly (~0.5 °C) after ovulation due to progesterone, so a sustained rise indicates ovulation has occurred.",
                working: "temperature rise post-ovulation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "But it confirms ovulation only retrospectively and can be confounded by illness, alcohol or irregular sleep — less reliable prospectively than LH tests.",
                working: "retrospective, confounded",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Thickens endometrium and triggers LH surge. (b) LH surge causes ovulation. (c) Hormones fall → endometrium sheds → menstruation. (d) Useful but retrospective and easily confounded; LH tests are more reliable for predicting ovulation.",
            commonErrors: [
              "Attributing progesterone's role to oestrogen.",
              "Claiming temperature tracking predicts ovulation — it only detects it afterwards.",
            ],
            examinerNote: "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 R1 (d).",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is the chromosome number of human gametes (sperm and ova)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Triploid" },
              { id: "b", text: "Tetraploid" },
              { id: "c", text: "Haploid ($n$)" },
              { id: "d", text: "Diploid ($2n$)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gametes",
                statement:
                  "Sex cells are haploid so that fertilisation restores the diploid chromosome number in the zygote.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gametes carry half the chromosome set; fusion of two haploid gametes gives a diploid zygote.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Haploid ($n$)",
            commonErrors: ["Thinking gametes are diploid like body cells."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Where does the developing embryo implant after fertilisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the cervix" },
              { id: "b", text: "In the oviduct wall" },
              { id: "c", text: "In the ovary" },
              { id: "d", text: "In the endometrium lining the uterus" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Implantation",
                statement:
                  "The embedding of the blastocyst into the endometrium of the uterus, where it develops into an embryo.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The zygote divides while travelling down the oviduct, forming a blastocyst.",
                working: "zygote → blastocyst",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The blastocyst implants in the endometrium of the uterus — not the ovary, oviduct or cervix.",
                working: "endometrium of uterus",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** In the endometrium of the uterus",
            commonErrors: [
              "Confusing implantation (uterus) with fertilisation (oviduct).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of FSH in the menstrual cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It causes menstruation" },
              { id: "b", text: "It maintains the endometrium after ovulation" },
              {
                id: "c",
                text: "It stimulates the development of ovarian follicles",
              },
              { id: "d", text: "It triggers ovulation directly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "FSH",
                statement:
                  "Follicle-stimulating hormone from the pituitary that stimulates ovarian follicle growth in the early cycle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "FSH acts on the ovary to develop follicles, which then secrete oestrogen.",
                working: "FSH → follicle development",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ovulation is triggered by LH, not FSH; endometrium maintenance is progesterone's role.",
                working: "LH ≠ FSH roles",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Stimulates ovarian follicle development",
            commonErrors: [
              "Confusing FSH (follicle development) with LH (ovulation).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "After ovulation, the ruptured follicle transforms into a structure that sustains the uterine lining. What is this structure and which hormone does it mainly secrete?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Endometrium — hCG" },
              { id: "b", text: "Corpus luteum — oestrogen" },
              { id: "c", text: "Graafian follicle — FSH" },
              { id: "d", text: "Corpus luteum — progesterone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Corpus luteum",
                statement:
                  "Structure formed from the ruptured follicle after ovulation; secretes progesterone to maintain the endometrium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After ovulation the empty follicle becomes the corpus luteum.",
                working: "follicle → corpus luteum",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The corpus luteum mainly secretes progesterone (with some oestrogen).",
                working: "progesterone",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Progesterone maintains the endometrium for possible implantation; hCG is from the embryo.",
                working: "progesterone maintains lining",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Corpus luteum — progesterone",
            commonErrors: [
              "Choosing oestrogen — it is mainly the developing follicle's hormone; progesterone dominates the luteal phase.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Early pregnancy tests detect a hormone in urine that is absent in non-pregnant women. Which hormone is detected, and what is its function?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hCG — it maintains the corpus luteum so progesterone continues to be produced",
              },
              { id: "b", text: "Progesterone — it thickens the endometrium" },
              { id: "c", text: "FSH — it stimulates new follicles" },
              { id: "d", text: "LH — it triggers ovulation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "hCG",
                statement:
                  "Human chorionic gonadotropin, secreted by the embryo/placenta, which maintains the corpus luteum in early pregnancy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pregnancy tests detect hCG, which is produced only once an embryo implants.",
                working: "hCG = pregnancy signal",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "hCG keeps the corpus luteum alive, so progesterone continues and the endometrium is not shed.",
                working: "hCG → corpus luteum → progesterone",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This prevents menstruation and supports early pregnancy.",
                working: "prevents menstruation",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** hCG — maintains the corpus luteum",
            commonErrors: [
              "Choosing progesterone — it is present in every cycle, so it cannot signal pregnancy.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "In a typical 28-day menstrual cycle, ovulation occurs around day 14. Calculate ovulation as a percentage of the cycle length.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage of cycle (%)", answer: 50, tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of cycle",
                statement:
                  "$\\% = \\frac{\\text{day}}{\\text{cycle length}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Ovulation on day $14$ of a $28$-day cycle.",
                working: "14/28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage $= \\frac{14}{28} \\times 100 = 50\\%$.",
                working: "50%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ovulation occurs at the midpoint of a typical cycle.",
                working: "midpoint",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50\\%$",
            commonErrors: ["Using day $15$ instead of $14$ for ovulation."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A woman has a menstrual cycle of $30$ days. The follicular phase (days 1–14, ending at ovulation) lasts $14$ days and the luteal phase lasts $16$ days. Calculate the percentage of her cycle spent in the luteal phase.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Luteal phase percentage (%)",
                answer: 53.3,
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of cycle",
                statement:
                  "$\\% = \\frac{\\text{phase length}}{\\text{cycle length}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Luteal phase length: $30 - 14 = 16$ days.",
                working: "16 days luteal",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage $= \\frac{16}{30} \\times 100$.",
                working: "16/30 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $53.3\\%$ (accept $53$–$53.4\\%$).",
                working: "53.3%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The follicular phase therefore accounts for about $46.7\\%$ — check that phases sum to $100\\%$.",
                working: "46.7% follicular",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$53.3\\%$ (accept $53\\%$)",
            commonErrors: [
              "Dividing $16$ by $14$ instead of the full cycle length $30$.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 53.3 or 16/30 shown.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A typical ejaculation releases about $400$ million sperm, while the ovary releases one ovum per cycle. Calculate the ratio of sperm to ova in terms of 'sperm per ovum'.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sperm per ovum",
                answer: 400000000,
                tolerance: 1000000,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ratio",
                statement:
                  "$\\text{ratio} = \\frac{\\text{sperm count}}{\\text{ova count}} = \\frac{4 \\times 10^8}{1}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sperm count $= 400 \\times 10^6 = 4 \\times 10^8$; ovum count $= 1$.",
                working: "4e8 sperm / 1 ovum",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ratio $= 4 \\times 10^8 : 1$, i.e. $400\\,000\\,000$ sperm per ovum.",
                working: "4 x 10^8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the ratio clearly — it illustrates why only one sperm usually fertilises.",
                working: "400 million : 1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$4 \\times 10^8$ sperm per ovum ($400\\,000\\,000 : 1$)",
            commonErrors: [
              "Dividing $1$ by $4 \\times 10^8$ — invert the ratio.",
              "Misplacing powers of ten.",
            ],
            examinerNote: "M1 M1 A1. Accept 4e8 or 400,000,000.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Oestrogen concentration in the blood rises from $50$ pg/ml early in the cycle to a peak of $350$ pg/ml just before ovulation. Calculate (i) the absolute increase and (ii) the percentage increase.",
          response: {
            type: "numeric",
            parts: [
              { label: "Absolute increase (pg/ml)", answer: 300, tolerance: 1 },
              { label: "Percentage increase (%)", answer: 600, tolerance: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Absolute and percentage change",
                statement:
                  "Absolute $= \\text{new} - \\text{old}$; $\\% = \\frac{\\text{change}}{\\text{old}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Absolute increase: $350 - 50 = 300$ pg/ml.",
                working: "300 pg/ml",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct units (pg/ml).",
                working: "pg/ml",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Percentage: $\\frac{300}{50} \\times 100 = 600\\%$.",
                working: "300/50 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Note the final concentration is $7$ times the initial — a $600\\%$ increase, not $700\\%$.",
                working: "7x = 600% increase",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(i) $300$ pg/ml; (ii) $600\\%$",
            commonErrors: [
              "Quoting $700\\%$ — that is the final value relative to the start, not the increase.",
              "Dividing by $350$ instead of $50$.",
            ],
            examinerNote: "M1 A1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Menstruation typically lasts $5$ days in a $28$-day cycle. Calculate menstruation as a percentage of the cycle.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Percentage of cycle (%)",
                answer: 17.9,
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of cycle",
                statement:
                  "$\\% = \\frac{\\text{days}}{\\text{cycle length}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Percentage $= \\frac{5}{28} \\times 100$.",
                working: "5/28 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $17.86\\%$.",
                working: "17.86%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Round to one decimal place: $17.9\\%$ (accept $17.8\\%$–$18\\%$).",
                working: "17.9%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$17.9\\%$ (accept $17.8\\%$ or $18\\%$)",
            commonErrors: ["Using $28$ as the numerator instead of $5$."],
            examinerNote: "M1 M1 A1. Accept 17.9 or 5/28 = 17.86%.",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The menstrual cycle repeats approximately every $28$ days in most women.",
          parts: [
            {
              label: "a",
              prompt:
                "List the four main hormones controlling the cycle and their sources.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the sequence of hormonal events from day 1 to ovulation.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe what happens after ovulation if no fertilisation occurs.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why the endometrium is shed at the start of each cycle.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Menstrual cycle",
                statement:
                  "Cycle of follicle development, ovulation and endometrial changes controlled by FSH, LH, oestrogen and progesterone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "FSH and LH from the anterior pituitary; oestrogen and progesterone from the ovaries.",
                working: "pituitary + ovary hormones",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "All four named with correct sources (hCG also relevant only in pregnancy).",
                working: "FSH, LH, oestrogen, progesterone",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "FSH stimulates follicle growth; the follicle secretes oestrogen which thickens the endometrium.",
                working: "FSH → follicle → oestrogen",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Rising oestrogen triggers an LH surge (~day 14) causing ovulation.",
                working: "oestrogen → LH surge → ovulation",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The corpus luteum secretes progesterone maintaining the endometrium.",
                working: "corpus luteum → progesterone",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Without hCG the corpus luteum degenerates, progesterone and oestrogen fall.",
                working: "no hCG → CL fails",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Falling progesterone and oestrogen remove hormonal support for the endometrium.",
                working: "hormones fall",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The lining breaks down and is shed as menstruation; the cycle then restarts with FSH.",
                working: "endometrium sheds",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) FSH, LH (pituitary); oestrogen, progesterone (ovaries). (b) FSH → follicle → oestrogen → LH surge → ovulation. (c) Corpus luteum → progesterone; without pregnancy it degenerates and hormones fall. (d) Loss of hormonal support causes the endometrium to break down and shed.",
            commonErrors: [
              "Attributing ovarian hormones to the pituitary or vice versa.",
              "Saying the endometrium is shed because of rising hormones — it is falling hormones.",
            ],
            examinerNote: "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 A1 (d).",
          },
        },
        {
          id: "biosl-u5-human-reproduction-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A health clinic compares three contraceptive methods: the combined pill (oestrogen + progesterone), a copper IUD, and male condoms.",
          parts: [
            {
              label: "a",
              prompt: "Explain how the combined pill prevents pregnancy.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain how the copper IUD and condoms each prevent pregnancy.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Compare the reliability of hormonal versus barrier methods.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate which method a couple concerned about sexually transmitted infections should choose, with justification.",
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
                  "Methods either prevent ovulation/fertilisation hormonally or block sperm physically; only barrier methods reduce STI transmission.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The pill supplies oestrogen and progesterone, which inhibit pituitary FSH and LH release.",
                working: "suppresses FSH/LH",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Without the LH surge, ovulation does not occur so no ovum is released.",
                working: "no ovulation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The progestogen also thickens cervical mucus, further reducing sperm passage.",
                working: "thick cervical mucus",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Copper IUD: copper ions immobilise sperm and create a uterine environment preventing implantation.",
                working: "IUD = spermicidal + no implantation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It does not stop ovulation — it acts locally in the uterus.",
                working: "local action",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Condoms: a physical barrier preventing sperm from reaching the ovum.",
                working: "physical barrier",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Hormonal methods are typically more effective at preventing pregnancy when used perfectly because they remove the ovum; barrier methods depend on consistent correct use.",
                working: "hormonal > barrier reliability",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Typical-use failure rates are higher for barrier methods due to incorrect or inconsistent use.",
                working: "typical-use failure",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Condoms should be chosen because they are the only listed method that also blocks pathogen transmission.",
                working: "STI protection",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Justified: pill and IUD offer no protection against STIs; combining condom with another method gives both pregnancy and infection protection.",
                working: "combine for dual protection",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Pill suppresses FSH/LH → no ovulation; thickens cervical mucus. (b) IUD immobilises sperm and prevents implantation locally; condoms are a physical barrier. (c) Hormonal methods more reliable with perfect use; barrier methods depend on consistent use. (d) Condoms for STI protection — ideally combined with another method.",
            commonErrors: [
              "Claiming the IUD stops ovulation — it acts locally in the uterus.",
              "Thinking hormonal methods protect against STIs — they do not.",
            ],
            examinerNote: "M1 M1 A1 (a); M1 A1 M1 (b); M1 A1 (c); M1 R1 (d).",
          },
        },
      ],
    },
    {
      id: "biosl-u5-plant-physiology",
      title: "Plant transport, tropisms and reproduction",
      skill:
        "Explain xylem and phloem transport, transpiration and tropic responses, and describe flowering plant reproduction.",
      lesson: {
        sections: [
          {
            heading: "Transport in plants",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "**Xylem** vessels carry water and dissolved minerals upward from roots to leaves, driven mainly by **transpiration** — water loss through stomata creates tension that pulls the transpiration stream. **Phloem** transports sucrose from sources (photosynthesising leaves) to sinks (roots, fruits, growing tips) by **translocation**, powered by active loading at sources.",
          },
          {
            heading: "Tropisms and plant responses",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "Plants respond to stimuli by differential growth. **Phototropism** — bending towards light — is mediated by **auxin** redistributing to the shaded side, where it promotes cell elongation. **Gravitropism** orients roots downward (positive) and shoots upward (negative) via auxin and statoliths. **Thigmotropism** lets tendrils coil around supports.",
          },
          {
            heading: "Reproduction in flowering plants",
            figure: { kind: "process", layout: "row", stages: [{ title: "Core idea", subtitle: "Identify the principle", icon: "leaf" }, { title: "Mechanism", subtitle: "Trace the process", icon: "repeat" }, { title: "Application", subtitle: "Use the result", icon: "check-circle" }] },
            body: "The **flower** contains male stamens (anther + filament producing pollen) and female carpels (stigma, style, ovary with ovules). **Pollination** transfers pollen to the stigma; the pollen tube grows down the style and **fertilisation** occurs in the ovule, forming a zygote. The ovary develops into fruit and ovules into seeds; seeds disperse by wind, animals or explosion, then germinate when conditions are suitable.",
          },
        ],
        keyFormulas: [
          {
            name: "Transpiration stream",
            statement:
              "Water lost at leaves → tension → pulls water up xylem from roots",
          },
          {
            name: "Auxin and phototropism",
            statement:
              "Auxin accumulates on shaded side → faster elongation → bend towards light",
          },
          {
            name: "Flower reproduction",
            statement:
              "Pollination → pollen tube → fertilisation in ovule → fruit + seeds",
          },
        ],
        workedExample: {
          problem:
            "A seedling is placed beside a window and bends towards the light over several days. Explain the mechanism.",
          figure: { kind: "process", layout: "row", stages: [{ title: "Given", subtitle: "Read the data", icon: "book-open" }, { title: "Calculate", subtitle: "Apply the relationship", icon: "calculator" }, { title: "Interpret", subtitle: "State the meaning", icon: "check-circle" }] },
          solution:
            "Light causes auxin to accumulate on the shaded side of the shoot tip; higher auxin there speeds cell elongation, so that side grows faster and the shoot bends towards the light (positive phototropism).",
        },
      },
      questions: [
        {
          id: "biosl-u5-plant-physiology-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which plant tissue transports water and minerals from roots to leaves?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Palisade mesophyll" },
              { id: "b", text: "Xylem" },
              { id: "c", text: "Cuticle" },
              { id: "d", text: "Phloem" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Xylem",
                statement:
                  "Vascular tissue carrying water and dissolved minerals upward from roots.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Xylem transports the transpiration stream upward; phloem carries sugars.",
                working: "xylem = water/minerals",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Xylem",
            commonErrors: ["Confusing xylem (water) with phloem (sugars)."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How does auxin cause a shoot to bend towards a light source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Auxin kills cells on the lit side" },
              {
                id: "b",
                text: "Auxin accumulates on the shaded side, speeding cell elongation there so the shoot bends towards light",
              },
              { id: "c", text: "Auxin carries water to the shaded side" },
              {
                id: "d",
                text: "Auxin moves to the lit side and slows growth there",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Phototropism mechanism",
                statement:
                  "Auxin redistributes to the shaded side where it promotes faster cell elongation, bending the shoot towards light.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Light causes auxin to accumulate on the shaded side of the tip.",
                working: "auxin → shaded side",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher auxin speeds elongation there; the shaded side grows faster, bending the shoot towards the light.",
                working: "shaded side grows faster → bend to light",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Auxin on shaded side speeds elongation, bending shoot to light",
            commonErrors: [
              "Thinking auxin slows growth — in shoots it promotes elongation.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A student measures water uptake by a cut shoot in a potometer under three conditions: still air, a fan blowing across the leaves, and high humidity. Predict which condition gives the fastest water uptake and explain why.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Still air, because still air always maximises diffusion",
              },
              {
                id: "b",
                text: "Fan blowing across leaves, because increased air movement steepens the water-vapour gradient and increases transpiration",
              },
              {
                id: "c",
                text: "High humidity, because stomata close and transpiration stops",
              },
              { id: "d", text: "All conditions give identical uptake" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transpiration",
                statement:
                  "Water loss through stomata creates tension that pulls the transpiration stream; factors increasing the vapour gradient increase uptake.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Air movement removes water vapour from leaf surfaces, steepening the gradient between leaf and air.",
                working: "fan → steeper gradient",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Greater transpiration increases tension in the xylem, pulling more water up — fastest uptake.",
                working: "more transpiration → faster uptake",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "High humidity reduces the gradient and slows transpiration.",
                working: "humidity slows loss",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Fan — increased transpiration pulls water faster",
            commonErrors: [
              "Confusing transpiration (water loss) with water uptake — faster loss means faster uptake via the transpiration stream.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student investigates factors affecting transpiration using a potometer. She measures water uptake by a leafy shoot under four conditions: (1) normal room conditions; (2) a fan blowing on the leaves; (3) high humidity; (4) leaves removed but stem retained. Results (water uptake per hour): condition 1 = 4.0 ml, condition 2 = 7.2 ml, condition 3 = 1.5 ml, condition 4 = 0.4 ml.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the independent and dependent variables in this investigation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain the results for condition 2 (fan) and condition 4 (leaves removed).",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the result for condition 3 (high humidity).",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the reliability of this experiment and suggest one improvement.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transpiration",
                statement:
                  "Water loss through stomata drives the transpiration stream; rate depends on humidity, air movement, temperature, light and leaf area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent variable: the environmental condition (fan, humidity, leaf removal).",
                working: "IV = condition",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Dependent variable: water uptake rate measured by the potometer.",
                working: "DV = water uptake",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Fan: air movement steepens the water-vapour gradient, increasing transpiration and water uptake to 7.2 ml.",
                working: "fan → faster transpiration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Leaves removed: almost no stomata remain, so transpiration nearly stops — only 0.4 ml via the stem.",
                working: "no leaves → no transpiration",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "High humidity reduces the water-vapour gradient between leaf and air, slowing evaporation and transpiration to 1.5 ml.",
                working: "humidity → less transpiration",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This is consistent with transpiration being driven by the gradient rather than by water uptake itself.",
                working: "gradient explanation",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Reliable aspects: controlled variables can be identified; clear differences between conditions support the transpiration model.",
                working: "clear trends",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Improvement: repeat each condition several times, keep temperature and light constant, or use more shoots — single measurements are vulnerable to error.",
                working: "replicates + controls",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) IV = environmental condition; DV = water uptake. (b) Fan steepens gradient → faster transpiration; no leaves → almost no transpiration. (c) High humidity reduces the gradient → slower transpiration. (d) Clear results but single measurements — improve with repeats and tighter controls.",
            commonErrors: [
              "Claiming water uptake causes transpiration — transpiration drives uptake.",
              "Ignoring that a potometer measures uptake, not transpiration directly.",
            ],
            examinerNote:
              "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 R1 (d). FT for alternative valid improvements.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which plant tissue transports sucrose and other organic substances from leaves to other parts of the plant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Xylem" },
              { id: "b", text: "Phloem" },
              { id: "c", text: "Palisade mesophyll" },
              { id: "d", text: "Epidermis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phloem",
                statement:
                  "Vascular tissue that transports sugars (sucrose) from sources such as leaves to sinks such as roots and fruits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Phloem carries dissolved organic solutes; xylem carries water and minerals.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Phloem",
            commonErrors: [
              "Confusing phloem with xylem — xylem transports water upward.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is positive phototropism?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Growth in response to gravity" },
              { id: "b", text: "Growth away from light" },
              { id: "c", text: "Growth in response to touch" },
              { id: "d", text: "Growth towards a light source" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phototropism",
                statement:
                  "Directional growth response to light; positive phototropism is growth towards the light source.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Positive' means growth towards the stimulus; shoots typically show positive phototropism.",
                working: "towards light",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Growth away from light is negative phototropism; gravity and touch responses are different tropisms.",
                working: "other tropisms differ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Growth towards a light source",
            commonErrors: [
              "Choosing gravitropism or thigmotropism — those respond to gravity and touch.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How does auxin control gravitropism in roots and shoots?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Auxin is produced only in roots" },
              {
                id: "b",
                text: "Auxin accumulates on the lower side; it inhibits elongation in roots (curving down) but promotes it in shoots (curving up)",
              },
              {
                id: "c",
                text: "Auxin accumulates equally in roots and shoots",
              },
              { id: "d", text: "Auxin destroys cells on the upper side" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravitropism",
                statement:
                  "Auxin redistribution causes differential growth: roots curve down (positive), shoots curve up (negative).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravity causes auxin to accumulate on the lower side of the tip.",
                working: "auxin → lower side",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In roots high auxin inhibits elongation so the upper side grows faster (root bends down); in shoots it promotes elongation so the lower side grows faster (shoot bends up).",
                working: "opposite effects in root vs shoot",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Auxin on lower side — inhibits roots, promotes shoots",
            commonErrors: [
              "Assuming auxin always promotes growth — in roots it inhibits elongation.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In a flowering plant, where does fertilisation occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the petals" },
              { id: "b", text: "In the pollen grain" },
              { id: "c", text: "On the stigma" },
              { id: "d", text: "Inside the ovule in the ovary" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plant fertilisation",
                statement:
                  "The pollen tube grows down the style and fertilisation occurs inside the ovule within the ovary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pollination places pollen on the stigma; the pollen tube then grows through the style.",
                working: "stigma → pollen tube",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fertilisation occurs in the ovule inside the ovary, forming a zygote.",
                working: "fertilisation in ovule",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The ovule develops into a seed and the ovary into a fruit.",
                working: "ovule → seed, ovary → fruit",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Inside the ovule in the ovary",
            commonErrors: [
              "Placing fertilisation on the stigma — that is where pollination occurs.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A gardener removes all the leaves from a healthy potted plant but keeps the stem and roots intact. Predict the effect on water uptake measured by a potometer and explain why.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Water uptake will stop entirely because roots die",
              },
              {
                id: "b",
                text: "Water uptake will be unchanged because xylem works independently of leaves",
              },
              {
                id: "c",
                text: "Water uptake will fall dramatically because transpiration — the force driving the transpiration stream — nearly stops",
              },
              {
                id: "d",
                text: "Water uptake will increase because roots work harder",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transpiration stream",
                statement:
                  "Water loss through leaf stomata creates tension that pulls water up the xylem; no leaves means little transpiration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Almost all stomata are in leaves; removing them removes the main site of water loss.",
                working: "stomata in leaves",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without transpiration the tension pulling water up the xylem largely disappears, so uptake falls sharply.",
                working: "no transpiration → weak pull",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Some water may still move by root pressure or capillarity, but uptake is far below normal — roots do not immediately die.",
                working: "small residual uptake",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Water uptake falls dramatically — transpiration nearly stops",
            commonErrors: [
              "Thinking water uptake causes transpiration — transpiration drives uptake.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A potometer shows a leafy shoot takes up $4.5$ ml of water over $1.5$ hours. Calculate the water uptake rate in ml per hour.",
          response: {
            type: "numeric",
            parts: [
              { label: "Uptake rate (ml/hour)", answer: 3, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement:
                  "$\\text{rate} = \\frac{\\text{volume}}{\\text{time}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rate $= \\frac{4.5\\ \\text{ml}}{1.5\\ \\text{h}}$.",
                working: "4.5/1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $3.0$ ml per hour.",
                working: "= 3 ml/h",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State units correctly (ml/hour or ml/h).",
                working: "ml/hour",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.0$ ml per hour",
            commonErrors: [
              "Dividing time by volume instead of volume by time.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A student plants $80$ seeds and records that $60$ germinate. Calculate the germination percentage.",
          response: {
            type: "numeric",
            parts: [{ label: "Germination (%)", answer: 75, tolerance: 0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement:
                  "$\\% = \\frac{\\text{germinated}}{\\text{total}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Percentage $= \\frac{60}{80} \\times 100$.",
                working: "60/80 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $0.75 \\times 100 = 75\\%$.",
                working: "75%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the answer as a percentage of total seeds sown.",
                working: "of 80 seeds",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$75\\%$",
            commonErrors: [
              "Dividing by $60$ instead of $80$, or forgetting to multiply by $100$.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "In a phototropic shoot, auxin concentration on the shaded side is three times that on the lit side. The lit side elongates at $2.0$ mm per day. If elongation rate is proportional to auxin concentration, calculate the elongation rate on the shaded side.",
          response: {
            type: "numeric",
            parts: [
              { label: "Shaded-side rate (mm/day)", answer: 6, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Proportional growth",
                statement:
                  "$\\text{rate}_{\\text{shaded}} = 3 \\times \\text{rate}_{\\text{lit}}$",
              },
            ],
            steps: [
              {
                reasoning: "Auxin concentration ratio shaded : lit $= 3 : 1$.",
                working: "3x auxin shaded",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With proportional elongation, shaded rate $= 3 \\times 2.0 = 6.0$ mm/day.",
                working: "3 x 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The shaded side grows faster by $4.0$ mm/day, bending the shoot towards light.",
                working: "6 - 2 = 4 mm/day difference",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State units (mm/day).",
                working: "mm/day",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.0$ mm per day",
            commonErrors: [
              "Dividing $2.0$ by $3$ instead of multiplying — the shaded side has more auxin.",
            ],
            examinerNote: "M1 M1 A1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Seeds from one plant are found at distances of $10$, $15$, $20$ and $25$ metres from the parent plant. Calculate the mean dispersal distance.",
          response: {
            type: "numeric",
            parts: [
              { label: "Mean distance (m)", answer: 17.5, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Sum $= 10 + 15 + 20 + 25 = 70$ metres.",
                working: "sum = 70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= \\frac{70}{4} = 17.5$ metres.",
                working: "70/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer in metres.",
                working: "metres",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$17.5$ metres",
            commonErrors: ["Dividing by $3$ instead of $4$ measurements."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A plant takes up $500$ ml of water in one day. Measurements show $450$ ml is lost as water vapour through transpiration. Calculate the percentage of absorbed water lost by transpiration.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage lost (%)", answer: 90, tolerance: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement:
                  "$\\% = \\frac{\\text{transpired}}{\\text{absorbed}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "Percentage $= \\frac{450}{500} \\times 100$.",
                working: "450/500 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate: $0.9 \\times 100 = 90\\%$.",
                working: "90%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only $10\\%$ ($50$ ml) is retained for growth and metabolism — most water is transpired.",
                working: "50 ml retained",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State answer as a percentage.",
                working: "percent",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$90\\%$",
            commonErrors: [
              "Calculating the percentage retained ($10\\%$) instead of lost.",
            ],
            examinerNote: "M1 M1 A1 A1. Accept 90%.",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "Flowering plants have two vascular tissues: xylem and phloem.",
          parts: [
            {
              label: "a",
              prompt:
                "State what each tissue transports and its direction of movement.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain what drives the movement of water in the xylem.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how sugars are moved in the phloem.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one reason why plants need both transport systems.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Xylem and phloem",
                statement:
                  "Xylem transports water and minerals upward; phloem transports sucrose from sources to sinks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Xylem: water and dissolved minerals, upward from roots to leaves.",
                working: "xylem = water up",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Phloem: sucrose and amino acids, from sources (leaves) to sinks (roots, fruits, growing tips).",
                working: "phloem = sugars to sinks",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Transpiration at leaves creates tension (negative pressure) in the xylem.",
                working: "transpiration → tension",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This pulls the continuous column of water upward; cohesion between water molecules and adhesion to xylem walls aid the flow.",
                working: "cohesion-tension pull",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Sugars are actively loaded into phloem at sources, creating a high solute concentration.",
                working: "active loading at source",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Water follows by osmosis, generating pressure that drives sap to sinks where sugars are unloaded.",
                working: "pressure flow to sink",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Xylem supplies water for photosynthesis and turgor but cannot carry organic products downward.",
                working: "xylem = supply, not distribution",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Phloem distributes the products of photosynthesis to non-photosynthesising parts — both are needed for a functioning plant.",
                working: "phloem distributes products",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Xylem: water/minerals upward; phloem: sucrose to sinks. (b) Transpiration creates tension pulling the water column. (c) Active loading at sources → osmotic water entry → pressure flow to sinks. (d) Xylem supplies water upward; phloem distributes sugars — complementary roles.",
            commonErrors: [
              "Saying phloem transports water or xylem transports sugars.",
              "Describing phloem transport as the same pull mechanism as xylem — it uses pressure flow.",
            ],
            examinerNote: "M1 A1 (a); M1 A1 (b); M1 A1 (c); M1 A1 (d).",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A student places two oat seedlings in a dark box with a single hole allowing light from one side. After three days both seedlings have bent towards the light hole. She then cuts off the tips of two more seedlings and repeats the experiment; these do not bend.",
          parts: [
            {
              label: "a",
              prompt: "Identify the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain the bending of the intact seedlings using auxin.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why the seedlings without tips did not bend.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the validity of this experiment and suggest one improvement.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Phototropism",
                statement:
                  "Light causes auxin to redistribute to the shaded side of the shoot tip, where it promotes faster cell elongation, bending the shoot towards light.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent variable: presence or absence of the shoot tip.",
                working: "IV = tip present/absent",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Dependent variable: degree of bending towards the light measured after three days.",
                working: "DV = bending",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Light from the hole causes auxin to accumulate on the shaded side of the tip.",
                working: "auxin → shaded side",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Higher auxin speeds cell elongation on the shaded side.",
                working: "shaded side elongates faster",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Differential growth bends the shoot towards the light — positive phototropism.",
                working: "bend towards light",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The shoot tip is the site of auxin production/detection; without it no auxin redistribution occurs.",
                working: "tip needed for auxin",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "With equal growth on both sides there is no differential elongation, so no bending.",
                working: "no differential growth",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Valid: single clear variable tested, suitable controls (intact seedlings), measured response over fixed time.",
                working: "clear IV/DV + control",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Weaknesses: only two seedlings per group, bending measured subjectively, light direction/hole size not fully controlled.",
                working: "small sample + subjective measure",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Improvement: use more replicates, measure bend angle quantitatively, and keep light intensity and box conditions identical.",
                working: "replicates + quantitative measure",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) IV = shoot tip present/absent; DV = degree of bending. (b) Auxin accumulates on shaded side → faster elongation → bend towards light. (c) No tip → no auxin redistribution → no differential growth. (d) Valid design but few replicates and subjective measurement — improve with more seedlings and quantitative angle measurement.",
            commonErrors: [
              "Claiming auxin moves towards the light — it accumulates on the shaded side.",
              "Forgetting that the tip is required for the response.",
            ],
            examinerNote: "M1 A1 (a); M1 M1 A1 (b); M1 A1 (c); M1 M1 R1 (d).",
          },
        },
        {
          id: "biosl-u5-plant-physiology-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "For Reproduction and Plant Physiology, the figure tabulates four recorded sample counts. Calculate the range, the mean count, and the percentage decrease from the first to the last sample.",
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
