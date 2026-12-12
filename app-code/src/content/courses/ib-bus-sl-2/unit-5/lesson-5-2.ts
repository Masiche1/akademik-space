import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "bus-u5-lesson-5-2",
  code: "5-2",
  title: "Training and industrial relations",
  goal: "I CAN explain types of training, describe the role of trade unions and outline industrial relations processes.",
  standards: ["Paper 1", "Paper 2", "Topic 5.2"],
  vocabulary: [
    {
      term: "Induction training",
      definition:
        "The introductory training given to new employees on rules, culture and the role.",
    },
    {
      term: "On-the-job training",
      definition:
        "Learning skills while performing the actual job, often under supervision.",
    },
    {
      term: "Off-the-job training",
      definition:
        "Training away from the workplace, e.g. courses, workshops, external providers.",
    },
    {
      term: "Refresher training",
      definition:
        "Updating existing skills to keep pace with new methods or technology.",
    },
    {
      term: "Trade union",
      definition:
        "An organisation of workers that negotiates with employers over pay and conditions.",
    },
    {
      term: "Collective bargaining",
      definition:
        "Negotiation between employers and unions over wages and working conditions.",
    },
    {
      term: "Industrial action",
      definition:
        "Actions by workers such as strikes or work-to-rule to press demands.",
    },
    {
      term: "Grievance procedure",
      definition:
        "A formal process for workers to raise complaints about their treatment.",
    },
  ],
  concepts: [
    {
      id: "bus-u5-training",
      title: "Training and development",
      skill:
        "Distinguish induction, on-the-job, off-the-job and refresher training and evaluate training investment.",
      lesson: {
        sections: [
          {
            heading: "Types of training",
            body: "**Induction** welcomes new starters with rules, culture and role basics — poor induction causes early mistakes and turnover. **On-the-job** training teaches skills in the real workplace under supervision — cheap and practical but can disrupt work. **Off-the-job** training (courses, workshops) builds broader knowledge without production pressure. **Refresher** training updates skills as technology and methods change.",
          },
          {
            heading: "Why invest in training",
            body: "Training raises productivity, reduces errors and improves service quality. It also lifts morale, increases loyalty (lower turnover) and ensures legal compliance (health and safety, equality). The cost — trainer time, course fees — is an investment recovered through better performance and retention.",
          },
          {
            heading: "Training evaluation",
            body: "Exam questions may ask how a firm checks training worked: observe performance, test skills, measure output or error rates, and gather feedback. Training should match identified skills gaps — training for training's sake wastes resources. Development extends beyond job skills to career growth and leadership.",
          },
        ],
        keyFormulas: [
          {
            name: "Training types",
            statement: "Induction, on-the-job, off-the-job, refresher",
          },
          {
            name: "Training returns",
            statement: "Higher productivity + lower errors + better retention",
          },
        ],
        workedExample: {
          problem:
            "A hotel installs a new booking system. Which training type suits teaching receptionists to use it?",
          solution:
            "Off-the-job training (a course on the system) followed by supervised on-the-job practice handling real bookings — combining theory with practice.",
        },
      },
      questions: [
        {
          id: "bus-u5-train-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Teaching existing employees to use newly installed software is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Refresher training" },
              { id: "b", text: "Induction training" },
              { id: "c", text: "Apprenticeship" },
              { id: "d", text: "Rehabilitation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Refresher training",
                statement:
                  "Updating existing skills to keep pace with new methods or technology.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Updating skills for new technology is refresher training.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Refresher training",
            commonErrors: [
              "Confusing refresher (update) with induction (new starters).",
            ],
          },
        },
        {
          id: "bus-u5-train-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Give one advantage and one disadvantage of on-the-job training.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "On-the-job training",
                statement: "Learning while doing real work under supervision.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Advantage: realistic practice on actual tasks, immediately applicable, low cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Disadvantage: slows production and depends on the trainer's quality.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both sides clearly stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Realistic and cheap vs disruptive and trainer-dependent.",
            commonErrors: ["Only listing advantages."],
          },
        },
        {
          id: "bus-u5-train-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why poor induction training can be costly for a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction importance",
                statement:
                  "New starters need rules, culture and role clarity from day one.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without induction, new staff make errors and break rules — harming quality and safety.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They feel unwelcome or confused, lowering morale and raising early turnover.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Repeated recruitment and retraining of replacements multiplies the cost.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: induction is cheap insurance against early failure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Errors, low morale and early leavers — all costly consequences of poor induction.",
            commonErrors: ["Treating induction as optional paperwork."],
          },
        },
        {
          id: "bus-u5-train-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A call centre's error rate has risen since a new CRM system was introduced. Staff complain they were never trained on it.",
          parts: [
            {
              label: "a",
              prompt: "Identify the type of training the staff now need.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain two business benefits of providing this training.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the firm should train all staff or only those struggling.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training response to change",
                statement:
                  "New systems require refresher/off-the-job training matched to the skills gap.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Refresher training on the new CRM — updating skills for new technology.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Type correctly identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Errors fall → better customer service and lower rework costs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Faster handling of calls raises productivity per worker.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Confident staff have higher morale and lower turnover.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "All staff: consistent standards, team cohesion. Only struggling: cheaper but leaves gaps and resentment.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — full training usually justified for a core system.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Refresher training. (b) Fewer errors, higher productivity, better morale. (c) Train all for consistency.",
            commonErrors: ["Choosing induction — staff are not new."],
          },
        },
        {
          id: "bus-u5-train-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Induction training is best described as:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The introductory training given to new employees on rules, culture and the role",
              },
              {
                id: "b",
                text: "Training delivered only by external consultants",
              },
              { id: "c", text: "Advanced training for experienced managers" },
              { id: "d", text: "A course taken after promotion" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Induction training",
                statement:
                  "The introductory training given to new employees on rules, culture and the role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Induction welcomes new starters with the basics they need.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The introductory training for new employees",
            commonErrors: [
              "Confusing induction with refresher or on-the-job training.",
            ],
          },
        },
        {
          id: "bus-u5-train-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an example of off-the-job training?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "New starters being shown the staff handbook" },
              { id: "b", text: "A new cashier learning on the shop floor" },
              { id: "c", text: "A worker shadowing a colleague on shift" },
              {
                id: "d",
                text: "Staff attending an external course at a training centre",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Off-the-job training",
                statement:
                  "Training away from the workplace, e.g. courses, workshops, external providers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Off-the-job training takes place away from the normal workplace.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Staff attending an external course at a training centre",
            commonErrors: [
              "Choosing shadowing or floor practice, which is on-the-job.",
            ],
          },
        },
        {
          id: "bus-u5-train-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Refresher training is provided to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brand-new employees during their first week" },
              { id: "b", text: "Train workers for a different career" },
              { id: "c", text: "Replace initial vocational qualifications" },
              {
                id: "d",
                text: "Update existing employees' skills as methods or technology change",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Refresher training",
                statement:
                  "Updating existing skills to keep pace with new methods or technology.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Refresher training updates skills employees already have.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Update existing employees' skills as methods or technology change",
            commonErrors: [
              "Confusing refresher (existing staff) with induction (new starters).",
            ],
          },
        },
        {
          id: "bus-u5-train-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A firm is hiring 30 new starters who begin work next Monday. Which type of training should they receive first?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No training is needed" },
              { id: "b", text: "Induction training" },
              { id: "c", text: "Management training" },
              { id: "d", text: "Refresher training" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction timing",
                statement:
                  "New starters need induction first — rules, culture and role basics.",
              },
            ],
            steps: [
              {
                reasoning:
                  "New employees need induction covering rules, culture and the role.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Induction training",
            commonErrors: [
              "Choosing refresher training for people who have never done the job.",
            ],
          },
        },
        {
          id: "bus-u5-train-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An off-the-job course costs $850 per person. The firm sends 12 employees. Calculate the total training cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total cost", answer: 10200, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total training cost",
                statement: "Total cost = cost per person x number of people",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply cost per person by the number of employees.",
                working: "850 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "10200",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the total cost.",
                working: "10200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10,200$",
            commonErrors: [
              "Forgetting to multiply by 12 — leaving the answer as 850.",
            ],
          },
        },
        {
          id: "bus-u5-train-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A factory produces 5,000 units. The defect rate falls from 4% to 2.5% after training. Calculate the number of defects before and after training.",
          response: {
            type: "numeric",
            parts: [
              { label: "Defects before", answer: 200 },
              { label: "Defects after", answer: 125 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Defect calculation",
                statement: "Defects = output x defect rate / 100",
              },
            ],
            steps: [
              {
                reasoning: "Calculate defects before training.",
                working: "5000 \\times 0.04",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Before = 200.",
                working: "200",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "After = 125.",
                working: "5000 \\times 0.025 = 125",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$200$ defects before, $125$ defects after",
            commonErrors: [
              "Calculating only one figure or using the wrong percentage.",
            ],
          },
        },
        {
          id: "bus-u5-train-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a benefit of training for the employer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The need to recruit replacement staff" },
              { id: "b", text: "Reduced staff morale and loyalty" },
              { id: "c", text: "Higher course fees and training costs" },
              {
                id: "d",
                text: "Increased productivity and lower staff turnover",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training returns",
                statement:
                  "Higher productivity + lower errors + better retention.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Training raises output quality and keeps skilled staff, cutting recruitment costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Increased productivity and lower staff turnover",
            commonErrors: ["Listing a cost of training as a benefit."],
          },
        },
        {
          id: "bus-u5-train-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why on-the-job training is often cheaper for a business than off-the-job training.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "On-the-job training",
                statement: "Learning while doing real work under supervision.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No course fees or external provider costs are paid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Trainees learn on real tasks using existing equipment and materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, it can slow production while the trainer supervises — a hidden cost.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: cheaper in cash terms but not free of opportunity cost.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No fees or venue costs — though supervision time still has a cost.",
            commonErrors: [
              "Ignoring the productivity lost while trainees learn.",
            ],
          },
        },
        {
          id: "bus-u5-train-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is the best way for a firm to check whether training has been effective?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Count how many staff attended" },
              {
                id: "b",
                text: "Measure output, error rates or observed performance after training",
              },
              { id: "c", text: "Review the training provider's brochure" },
              { id: "d", text: "Ask trainees if they enjoyed the course" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training evaluation",
                statement:
                  "Check performance, output or error rates — not just attendance or enjoyment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Effectiveness is measured by changes in performance or output.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Measure output, error rates or observed performance",
            commonErrors: [
              "Confusing participation or satisfaction with effectiveness.",
            ],
          },
        },
        {
          id: "bus-u5-train-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A small firm with 15 employees is deciding whether to invest in formal training.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training investment",
                statement:
                  "Training should match identified skills gaps and be weighed against its cost.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit: better skills raise productivity and service quality for all 15 staff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cost: course fees plus lost working time are significant for a small firm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Small firms may rely on on-the-job training or external providers to cut cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The decision depends on the skills gap and how quickly it pays back.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Reasoned conclusion — training is justified if the gap is real and costly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weigh real skills gaps against fees and lost time — invest if the return is clear.",
            commonErrors: [
              "Arguing all firms should train equally without considering size.",
            ],
          },
        },
        {
          id: "bus-u5-train-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A factory is installing automated packing machines that will replace manual packing.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the type of training the packing staff will need.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain two benefits of providing this training.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether on-the-job or off-the-job training is more suitable for this change.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training response to change",
                statement:
                  "New technology requires refresher or off-the-job training matched to the skills gap.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Refresher training on the new machines — updating skills for new technology.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Type correctly identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Fewer errors and faster operation of the machines raises output.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Safe operation protects staff and avoids breakdown costs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Off-the-job gives theory without production pressure; on-the-job gives real practice — a blend is often best.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement on the balance for this scenario.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Refresher training. (b) Higher output and safer operation. (c) Blend off-job theory with supervised practice.",
            commonErrors: ["Choosing induction — the staff are not new."],
          },
        },
        {
          id: "bus-u5-train-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A firm spends $20,000 on training. It then saves $30,000 a year in reduced waste and gains $15,000 in extra productivity. Calculate the net annual benefit.",
          response: {
            type: "numeric",
            parts: [{ label: "Net benefit", answer: 25000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Training return",
                statement:
                  "Net benefit = savings + productivity gains - training cost",
              },
            ],
            steps: [
              {
                reasoning: "Add the savings and productivity gains.",
                working: "30000 + 15000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total gains = 45000.",
                working: "45000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the training cost.",
                working: "45000 - 20000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net benefit = 25000.",
                working: "25000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$25,000$ net annual benefit",
            commonErrors: ["Forgetting to subtract the $20,000 training cost."],
          },
        },
        {
          id: "bus-u5-train-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A new warehouse operative learns by doing real tasks under a supervisor's guidance. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Induction only" },
              { id: "b", text: "Off-the-job training" },
              { id: "c", text: "On-the-job training" },
              { id: "d", text: "Performance appraisal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "On-the-job training",
                statement:
                  "Learning skills while performing the actual job under supervision.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Learning through real work under supervision is on-the-job training.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** On-the-job training",
            commonErrors: [
              "Confusing learning at work with a course away from work.",
            ],
          },
        },
        {
          id: "bus-u5-train-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An off-the-job course costs 725 dollars per person. The firm sends 16 employees. Calculate the total course cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total cost", answer: 11600, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total training cost",
                statement: "Total cost = cost per person x number of people",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply cost per person by the number of employees.",
                working: "725 \\times 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "11600",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the total cost.",
                working: "11600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11,600$",
            commonErrors: ["Forgetting to multiply by 16 employees."],
          },
        },
        {
          id: "bus-u5-train-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two advantages of off-the-job training for a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Off-the-job training",
                statement:
                  "Training away from the workplace, such as courses or workshops.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It can provide broader knowledge without interrupting normal production.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is useful for complex or new systems where focused learning is needed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, it may cost more and require trainees to apply learning back at work.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: suitable when deeper or specialised learning is required.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It gives focused learning without production pressure, though it may cost more.",
            commonErrors: [
              "Listing only disadvantages or ignoring application to the workplace.",
            ],
          },
        },
        {
          id: "bus-u5-train-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Training is best distinguished from development by the fact that development:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only covers health and safety rules" },
              { id: "b", text: "Is always delivered on the job" },
              { id: "c", text: "Ends after induction" },
              {
                id: "d",
                text: "Focuses on career growth and broader skills beyond the immediate job",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Training vs development",
                statement:
                  "Training targets job skills; development supports wider growth.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Development extends beyond immediate job requirements to career and leadership growth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Focuses on career growth and broader skills beyond the immediate job",
            commonErrors: [
              "Treating development as simply another name for induction.",
            ],
          },
        },
        {
          id: "bus-u5-train-q21",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a business should evaluate whether its training has been effective.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training evaluation",
                statement:
                  "Check changes in performance, output or errors after training.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Evaluation shows whether the training produced the intended improvement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It identifies whether further training or a different method is needed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without evaluation, firms may waste money on ineffective courses.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: evaluation turns training into a measurable investment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Evaluation checks if performance improved and guides future training decisions.",
            commonErrors: [
              "Measuring only attendance rather than performance change.",
            ],
          },
        },
        {
          id: "bus-u5-train-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which is the most reliable way to assess whether training improved job performance?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Ask trainees whether they enjoyed the session",
              },
              { id: "b", text: "Count certificates issued" },
              { id: "c", text: "Review the trainer's qualifications" },
              {
                id: "d",
                text: "Compare error rates or output before and after training",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Training evaluation",
                statement:
                  "Effectiveness is judged by changes in performance or output.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Before-and-after output or error data provides objective evidence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Compare error rates or output before and after training",
            commonErrors: [
              "Confusing satisfaction or completion with effectiveness.",
            ],
          },
        },
        {
          id: "bus-u5-train-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A factory produces 8,000 units. The defect rate falls from 4% to 1.8% after training.",
          parts: [
            {
              label: "a",
              prompt: "Calculate defects before training.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate defects after training.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Before", answer: 320 },
              { label: "After", answer: 144 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Defect calculation",
                statement: "Defects = output x defect rate / 100",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply 4% to output.",
                working: "8000 \\times 0.04",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Before = 320.",
                working: "320",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply 1.8% to output.",
                working: "8000 \\times 0.018",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "After = 144.",
                working: "144",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$320$ defects before, $144$ defects after",
            commonErrors: ["Using the wrong percentage for either stage."],
          },
        },
        {
          id: "bus-u5-train-q24",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Staff attend a three-day workshop away from the factory to learn a new planning system. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "On-the-job training" },
              { id: "b", text: "Off-the-job training" },
              { id: "c", text: "Performance appraisal" },
              { id: "d", text: "Refresher pay" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Off-the-job training",
                statement:
                  "Training away from the workplace, such as courses and workshops.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A workshop away from the workplace is off-the-job training.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Off-the-job training",
            commonErrors: [
              "Calling any course off-the-job even when delivered during work.",
            ],
          },
        },
        {
          id: "bus-u5-train-q25",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A production line changes to a new machine. Experienced operators are sent on a course to update their skills. This is best called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Remuneration" },
              { id: "b", text: "Recruitment" },
              { id: "c", text: "Refresher training" },
              { id: "d", text: "Induction training" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Refresher training",
                statement:
                  "Updating existing employees' skills as methods or technology change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Existing staff updating skills for new technology is refresher training.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Refresher training",
            commonErrors: [
              "Choosing induction although the operators are already employed.",
            ],
          },
        },
        {
          id: "bus-u5-train-q26",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why training should be matched to identified skills gaps.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Targeted training",
                statement:
                  "Training should address specific gaps between required and actual skills.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Targeted training focuses resources on the skills employees actually lack.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It improves productivity and reduces errors more effectively than generic courses.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Training unrelated to needs wastes money and employee time.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: matching training to gaps gives a better return on investment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Matching training to gaps makes it relevant, cost-effective and performance-focused.",
            commonErrors: [
              "Recommending training without identifying the skills gap.",
            ],
          },
        },
        {
          id: "bus-u5-train-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Training produces savings of 30,000 dollars and productivity gains of 12,000 dollars. The training cost 18,000 dollars. Calculate the net benefit.",
          response: {
            type: "numeric",
            parts: [{ label: "Net benefit", answer: 24000, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Training return",
                statement:
                  "Net benefit = savings + productivity gains - training cost",
              },
            ],
            steps: [
              {
                reasoning: "Add the savings and productivity gains.",
                working: "30000 + 12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total gains = 42000.",
                working: "42000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the cost.",
                working: "42000 - 18000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24,000$ net benefit",
            commonErrors: ["Forgetting to subtract the training cost."],
          },
        },
      ],
    },
    {
      id: "bus-u5-industrial",
      title: "Industrial relations and trade unions",
      skill:
        "Explain the role of trade unions, collective bargaining and industrial action, and describe dispute resolution.",
      lesson: {
        sections: [
          {
            heading: "Trade unions and collective bargaining",
            body: "A **trade union** represents workers collectively. Through **collective bargaining**, unions negotiate pay, hours and conditions — stronger bargaining power than individuals. Unions also provide legal support, training and representation in grievances. Membership has declined in many economies but remains strong in public services and industry.",
          },
          {
            heading: "Industrial action and disputes",
            body: "When bargaining fails, workers may take **industrial action**: strikes (stopping work), work-to-rule (strictly following rules to slow output) or overtime bans. Action pressures employers but costs both sides — lost pay for workers, lost output for firms. Most disputes are resolved through negotiation before action is needed.",
          },
          {
            heading: "Resolving disputes",
            body: "Steps: informal discussion → formal **grievance procedure** → **mediation** (neutral third party) → **arbitration** (binding decision) → industrial action as last resort. Employers may also face **lock-outs**. Good industrial relations — communication, fair pay, consultation — prevent disputes before they escalate.",
          },
        ],
        keyFormulas: [
          {
            name: "Collective bargaining",
            statement: "Union negotiates pay and conditions for all members",
          },
          {
            name: "Industrial action types",
            statement: "Strike, work-to-rule, overtime ban, lock-out",
          },
          {
            name: "Dispute resolution",
            statement:
              "Discussion → grievance → mediation → arbitration → action",
          },
        ],
        workedExample: {
          problem:
            "Workers want a 5% pay rise; the employer offers 2%. Outline the steps before a strike could occur.",
          solution:
            "Union presents claim → negotiation fails → formal grievance → mediation by ACAS or similar → if unresolved, arbitration → strike only as last resort.",
        },
      },
      questions: [
        {
          id: "bus-u5-ir-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Negotiation between a trade union and an employer over pay is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Grievance procedure" },
              { id: "b", text: "Mediation" },
              { id: "c", text: "Arbitration" },
              { id: "d", text: "Collective bargaining" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Collective bargaining",
                statement:
                  "Negotiation between employers and unions over wages and conditions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Union-employer negotiation over pay is collective bargaining.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Collective bargaining",
            commonErrors: [
              "Confusing bargaining (negotiation) with arbitration (binding third party).",
            ],
          },
        },
        {
          id: "bus-u5-ir-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Workers follow every rule strictly, slowing production without technically breaking rules. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A strike" },
              { id: "b", text: "Work-to-rule" },
              { id: "c", text: "Overtime ban" },
              { id: "d", text: "A lock-out" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work-to-rule",
                statement:
                  "Workers follow rules exactly, slowing output without illegal action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strict rule-following that slows work is work-to-rule.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Work-to-rule",
            commonErrors: [
              "Confusing with strike — workers still attend work.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two benefits trade unions provide to workers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Union benefits",
                statement:
                  "Collective bargaining power, legal support, representation, training.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Collective bargaining gives workers more power to negotiate pay and conditions than individuals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Unions provide legal advice and representation in disputes or unfair dismissal cases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They also offer training, insurance benefits and a voice on safety issues.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: unions protect and advance workers' interests.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Stronger bargaining power and legal/representative support.",
            commonErrors: ["Only describing union costs to employers."],
          },
        },
        {
          id: "bus-u5-ir-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A factory's union ballot shows 80% support for strike action over a pay freeze.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain what collective bargaining is and why it has failed here.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe two steps management could take before a strike occurs.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate the costs of a strike to both workers and the firm.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dispute resolution",
                statement:
                  "Bargaining, grievance, mediation, arbitration precede industrial action.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Collective bargaining = union negotiates pay/conditions for members.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It failed because employer imposed a pay freeze and offers did not meet demands.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Breakdown of trust or refusal to negotiate further.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Return to negotiation with a revised offer or mediation by a neutral party.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Use formal grievance procedure or arbitration before action.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Workers lose wages; firm loses output and customers. Both sides lose.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Longer strikes damage both more — relationships and reputation suffer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Failed bargaining over pay freeze. (b) Renegotiate or mediate/arbitrate. (c) Lost wages vs lost output — mutual damage.",
            commonErrors: [
              "Jumping straight to strike without mentioning mediation.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A trade union is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A tribunal that settles all disputes" },
              { id: "b", text: "A government department that sets wages" },
              {
                id: "c",
                text: "An organisation of workers that negotiates with employers over pay and conditions",
              },
              { id: "d", text: "A type of employment contract" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trade union",
                statement:
                  "An organisation of workers that negotiates with employers over pay and conditions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unions represent workers collectively in negotiations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** An organisation of workers that negotiates with employers",
            commonErrors: ["Confusing unions with ACAS or arbitration bodies."],
          },
        },
        {
          id: "bus-u5-ir-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A strike occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Workers follow every rule exactly" },
              { id: "b", text: "The employer closes the workplace" },
              {
                id: "c",
                text: "A neutral third party makes a binding decision",
              },
              { id: "d", text: "Workers stop work to press their demands" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Industrial action",
                statement:
                  "Actions by workers such as strikes or work-to-rule to press demands.",
              },
            ],
            steps: [
              {
                reasoning: "A strike is the withdrawal of labour by workers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Workers stop work to press their demands",
            commonErrors: [
              "Confusing a strike with a lock-out, which is by the employer.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A lock-out is best described as:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Workers following rules strictly to slow output",
              },
              {
                id: "b",
                text: "The employer preventing workers from entering the workplace",
              },
              { id: "c", text: "Union members voting on a pay claim" },
              { id: "d", text: "Workers refusing to work overtime" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lock-out",
                statement:
                  "An employer action preventing employees from working, used during disputes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A lock-out is initiated by the employer, not the workers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** The employer preventing workers from entering the workplace",
            commonErrors: [
              "Attributing the lock-out to the workers instead of the employer.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A grievance procedure is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Negotiation over pay between union and employer",
              },
              { id: "b", text: "The final stage of a strike ballot" },
              {
                id: "c",
                text: "A formal process for workers to raise complaints about their treatment",
              },
              {
                id: "d",
                text: "A binding decision by an independent arbitrator",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Grievance procedure",
                statement:
                  "A formal process for workers to raise complaints about their treatment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A grievance procedure handles individual worker complaints.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** A formal process for workers to raise complaints",
            commonErrors: [
              "Confusing a grievance (individual complaint) with collective bargaining.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A union member earns $32,000 a year and pays union dues of 1.5% of salary. Calculate the annual dues.",
          response: {
            type: "numeric",
            parts: [{ label: "Annual dues", answer: 480, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Union dues",
                statement: "Dues = salary x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage to the salary.",
                working: "32000 \\times 0.015",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "480",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the annual dues.",
                working: "480",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$480$ per year",
            commonErrors: ["Using 1.5 instead of 0.015 — gives 48,000."],
          },
        },
        {
          id: "bus-u5-ir-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A strike stops a factory producing 200 units per day for 5 days. Each unit earns a profit margin of $45. Calculate the total lost output value.",
          response: {
            type: "numeric",
            parts: [{ label: "Lost output", answer: 45000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Lost output",
                statement:
                  "Lost output = units per day x days x profit per unit",
              },
            ],
            steps: [
              {
                reasoning: "Find total units lost.",
                working: "200 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units lost = 1,000.",
                working: "1000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply by margin.",
                working: "1000 \\times 45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$45,000$ lost output value",
            commonErrors: [
              "Forgetting to multiply by the number of strike days.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an advantage of collective bargaining for workers?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Workers gain more bargaining power over pay and conditions",
              },
              { id: "b", text: "It applies only to senior managers" },
              { id: "c", text: "It removes the need for any negotiation" },
              { id: "d", text: "It guarantees a pay rise every year" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collective bargaining",
                statement:
                  "Union negotiates pay and conditions for all members.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Acting together gives workers more power to negotiate than individuals acting alone.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Workers gain more bargaining power over pay and conditions",
            commonErrors: [
              "Claiming collective bargaining guarantees outcomes.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Mediation differs from arbitration because mediation:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is the final stage before a lock-out" },
              {
                id: "b",
                text: "Uses a neutral third party whose suggestions are not binding",
              },
              { id: "c", text: "Produces a legally binding decision" },
              { id: "d", text: "Is only used in court hearings" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mediation vs arbitration",
                statement: "Mediation is advisory; arbitration is binding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A mediator helps parties reach agreement but cannot impose a decision.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Uses a neutral third party whose suggestions are not binding",
            commonErrors: [
              "Confusing mediation (non-binding) with arbitration (binding).",
            ],
          },
        },
        {
          id: "bus-u5-ir-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two costs of a strike to the firm.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Industrial action costs",
                statement:
                  "Strikes mean lost output, lost customers and damaged relationships.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Output and revenue fall while workers are not working — customers may go elsewhere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fixed costs continue, so the firm loses profit on every day of the strike.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Long disputes damage morale, trust and the firm's reputation with customers.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: strikes are costly to both sides — settlement is usually cheaper.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lost output/revenue and damaged morale and reputation.",
            commonErrors: [
              "Listing only the workers' lost wages, not the firm's costs.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A worker earns minimum wage and is deciding whether to join a trade union.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Union membership value",
                statement:
                  "Unions provide bargaining power, legal support and representation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit: collective bargaining can win pay rises that an individual could not achieve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit: free legal advice and representation if the worker faces dismissal or grievance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cost: union dues reduce take-home pay each month.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The value depends on whether the worker expects to need representation or bargaining help.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Reasoned conclusion — for low-paid workers the protection often outweighs the dues.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Bargaining power and legal protection vs the cost of dues — often worthwhile for low-paid workers.",
            commonErrors: [
              "Ignoring the cost of dues when evaluating membership.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A bus company faces a strike threat after pay talks broke down.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain what collective bargaining is and why it failed in this case.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the role of mediation in resolving the dispute.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate the costs and benefits of settling versus going ahead with a strike.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dispute resolution",
                statement:
                  "Bargaining, grievance, mediation, arbitration precede industrial action.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Collective bargaining = union negotiates pay and conditions for members.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It failed because the employer's offer did not meet union demands.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A neutral mediator helps both sides reach a compromise without imposing a decision.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It preserves the relationship and avoids the cost of industrial action.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Settlement costs less than lost output but may concede more than wanted; a strike hurts both sides.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement — settlement is usually preferable unless the issue is fundamental.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Failed bargaining over pay. (b) Mediation brokers a compromise. (c) Settlement is usually cheaper than a strike.",
            commonErrors: ["Skipping mediation and going straight to strike."],
          },
        },
        {
          id: "bus-u5-ir-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm employs 1,200 people. If 60% of employees are union members, calculate how many staff belong to a union.",
          response: {
            type: "numeric",
            parts: [{ label: "Union members", answer: 720 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of workforce",
                statement: "Union members = total employees x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage to the workforce.",
                working: "1200 \\times 0.60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "720",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the number of members.",
                working: "720",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$720$ employees",
            commonErrors: ["Using 60 instead of 0.60 — gives 72,000."],
          },
        },
        {
          id: "bus-u5-ir-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A trade union is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A recruitment agency" },
              { id: "b", text: "A type of bonus scheme" },
              { id: "c", text: "A government department" },
              {
                id: "d",
                text: "An organisation representing workers collectively",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trade union",
                statement:
                  "An organisation of workers that negotiates with employers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A union represents employees collectively in negotiations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** An organisation representing workers collectively",
            commonErrors: [
              "Confusing a union with an employer or government body.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm employs 950 people. If 68% of employees are union members, calculate how many staff belong to a union.",
          response: {
            type: "numeric",
            parts: [{ label: "Union members", answer: 646 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Union membership",
                statement:
                  "Union members = total employees x membership percentage / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply 68% to the workforce.",
                working: "950 \\times 0.68",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "646",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the number of members.",
                working: "646",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$646$ employees",
            commonErrors: ["Using 68 instead of 0.68 — gives 64,600."],
          },
        },
        {
          id: "bus-u5-ir-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain one advantage of collective bargaining for workers and one advantage for the employer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collective bargaining",
                statement:
                  "Union and employer negotiate pay and conditions jointly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Workers gain stronger bargaining power and can secure better pay or conditions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The employer gains a single representative with whom to negotiate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bargaining can produce a stable agreement that avoids disputes.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: bargaining can benefit both sides when it reaches agreement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Workers gain bargaining power; employers gain a clear negotiating partner and potential stability.",
            commonErrors: [
              "Listing only benefits to workers or only to employers.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q20",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Workers continue their jobs but deliberately follow every rule so strictly that output falls. This is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Redundancy" },
              { id: "b", text: "Mediation" },
              { id: "c", text: "Work-to-rule" },
              { id: "d", text: "A lock-out" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work-to-rule",
                statement:
                  "Workers follow rules strictly to slow output without striking.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strict rule-following that reduces output is work-to-rule action.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Work-to-rule",
            commonErrors: [
              "Confusing work-to-rule with a full strike or lock-out.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q21",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the purpose of a grievance procedure in industrial relations.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Grievance procedure",
                statement: "A formal process for workers to raise complaints.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It gives employees a clear channel to raise problems about pay, conditions or treatment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It provides stages for discussion and resolution before conflict escalates.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It can prevent disputes becoming strikes or tribunal claims.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: a grievance procedure supports fair and orderly industrial relations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It gives workers a formal route to resolve complaints before they escalate into disputes.",
            commonErrors: ["Describing it as a method of industrial action."],
          },
        },
        {
          id: "bus-u5-ir-q22",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In mediation, a neutral third party:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stops all workers from working" },
              { id: "b", text: "Helps the parties reach their own agreement" },
              { id: "c", text: "Imposes a binding decision on both sides" },
              { id: "d", text: "Negotiates only with managers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mediation",
                statement: "A neutral party helps disputants reach agreement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mediation facilitates discussion but does not impose a binding outcome.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Helps the parties reach their own agreement",
            commonErrors: [
              "Confusing mediation with arbitration, which can impose a decision.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q23",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A strike stops production of 1,500 units per day for 4 days. Each unit sells for 4 dollars. Calculate the lost revenue.",
          response: {
            type: "numeric",
            parts: [{ label: "Lost revenue", answer: 24000, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Lost revenue",
                statement:
                  "Lost revenue = units per day x days x price per unit",
              },
            ],
            steps: [
              {
                reasoning: "Calculate total units lost.",
                working: "1500 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units lost = 6000.",
                working: "6000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Multiply by price.",
                working: "6000 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lost revenue = 24000.",
                working: "24000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24,000$ lost revenue",
            commonErrors: [
              "Forgetting to multiply by the four days of lost output.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q24",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Evaluate whether industrial action is usually an effective way for workers to achieve their demands.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Industrial action",
                statement:
                  "Strikes and similar action pressure employers but impose costs on both sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Industrial action can force employers to take workers' demands seriously.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, workers lose pay and employers lose output, so both sides are harmed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Action may damage long-term industrial relations and customer trust.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Effectiveness depends on union strength, public support and the employer's financial position.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Negotiation or mediation usually resolves disputes at lower cost.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reasoned conclusion — action is a last resort, not a routine tactic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It can pressure employers but is costly and damaging; it is most effective only as a last resort.",
            commonErrors: [
              "Assuming strikes always achieve demands without costs.",
            ],
          },
        },
        {
          id: "bus-u5-ir-q25",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A lock-out occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Employees follow all rules strictly" },
              { id: "b", text: "A mediator suggests a compromise" },
              {
                id: "c",
                text: "The employer prevents employees from working during a dispute",
              },
              { id: "d", text: "Workers vote to strike" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lock-out",
                statement:
                  "Employer action preventing employees from working during a dispute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A lock-out is imposed by the employer, unlike a strike by workers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** The employer prevents employees from working during a dispute",
            commonErrors: ["Confusing a lock-out with a strike."],
          },
        },
        {
          id: "bus-u5-ir-q26",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Outline the usual sequence of steps used to resolve a dispute between a trade union and an employer before industrial action.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dispute resolution",
                statement:
                  "Negotiation, grievance, mediation and arbitration precede industrial action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Informal discussion or collective bargaining is attempted first.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If unresolved, a formal grievance procedure is used.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mediation uses a neutral third party to help reach agreement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Arbitration may produce a binding decision if parties agree to it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Industrial action remains a last resort when earlier steps fail.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: escalation is gradual to preserve the employment relationship.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Discussion → grievance → mediation → arbitration → industrial action as a last resort.",
            commonErrors: ["Starting with a strike rather than negotiation."],
          },
        },
        {
          id: "bus-u5-ir-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In arbitration, the arbitrator's decision is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ignored by management" },
              { id: "b", text: "Usually binding on both parties" },
              { id: "c", text: "Only advisory" },
              { id: "d", text: "Decided by a strike vote" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Arbitration",
                statement:
                  "A neutral arbitrator makes a binding decision on the dispute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Arbitration differs from mediation because the outcome is binding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Usually binding on both parties",
            commonErrors: ["Confusing arbitration with non-binding mediation."],
          },
        },
      ],
    },
  ],
};
