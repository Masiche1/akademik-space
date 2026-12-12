import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "bus-u5-lesson-5-1",
  code: "5-1",
  title: "Recruitment and selection process",
  goal: "I CAN describe each stage of recruitment and selection, compare internal and external recruitment, and evaluate selection methods.",
  standards: ["Paper 1", "Paper 2", "Topic 5.1"],
  vocabulary: [
    {
      term: "Job analysis",
      definition:
        "Breaking a job into its tasks to write an accurate job description.",
    },
    {
      term: "Job description",
      definition:
        "A document listing the tasks, duties and responsibilities of a role.",
    },
    {
      term: "Person specification",
      definition:
        "The skills, qualifications and qualities a candidate needs for the role.",
    },
    {
      term: "Internal recruitment",
      definition: "Filling vacancies from within the existing workforce.",
    },
    {
      term: "External recruitment",
      definition:
        "Filling vacancies by recruiting candidates from outside the business.",
    },
    {
      term: "Induction",
      definition:
        "The introductory programme for new employees covering rules, culture and role.",
    },
    {
      term: "Assessment centre",
      definition:
        "A selection method using exercises, group tasks and interviews to test candidates.",
    },
  ],
  concepts: [
    {
      id: "bus-u5-recruit",
      title: "The recruitment and selection process",
      skill:
        "Describe the stages from identifying a vacancy to appointing and inducting staff, and compare internal and external recruitment.",
      lesson: {
        sections: [
          {
            heading: "Stages of recruitment",
            body: "The process runs: identify the need → **job analysis** → write **job description** and **person specification** → choose internal or external recruitment → advertise → receive applications → **select** via CV screening, interviews and tests → check references → appoint → **induct**. Each stage filters candidates, reducing the risk of a bad hire.",
          },
          {
            heading: "Internal vs external recruitment",
            body: "**Internal** recruitment (promotion, transfers) is cheap, fast and motivates staff but limits fresh ideas and can cause resentment. **External** recruitment brings new skills and perspectives but costs more and takes longer. Many firms combine both — advertising internally first, then externally.",
          },
          {
            heading: "Selection methods",
            body: "Methods include **CV/application screening**, **interviews** (structured interviews are more reliable), **aptitude tests**, **assessment centres** and **references**. Each has strengths: tests measure ability objectively; interviews assess communication but can be biased. The method should match the role — creative jobs need different evidence than accounting roles.",
          },
        ],
        keyFormulas: [
          {
            name: "Recruitment stages",
            statement:
              "Need → job analysis → advert → apply → select → appoint → induct",
          },
          {
            name: "Internal vs external",
            statement:
              "Internal = cheap/fast/motivating; External = new skills/new ideas",
          },
        ],
        workedExample: {
          problem:
            "A firm promotes a supervisor to manager internally. Give two advantages and one disadvantage.",
          solution:
            "Advantages: knows the business, motivates staff, cheap and fast. Disadvantage: may bring old habits and misses the chance to inject new ideas from outside.",
        },
      },
      questions: [
        {
          id: "bus-u5-rec-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A document listing the tasks and duties of a job is a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Job description" },
              { id: "b", text: "Person specification" },
              { id: "c", text: "Job analysis" },
              { id: "d", text: "Contract of employment" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Job description",
                statement:
                  "Lists the tasks, duties and responsibilities of a role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tasks and duties = job description; skills needed = person specification.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Job description",
            commonErrors: [
              "Confusing job description (duties) with person specification (requirements).",
            ],
          },
        },
        {
          id: "bus-u5-rec-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm receives 240 applications and interviews the top 20%. Calculate how many candidates are interviewed.",
          response: {
            type: "numeric",
            parts: [{ label: "Interviewed", answer: 48 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of applicants",
                statement: "Interviewed = applications x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the percentage to the number of applications.",
                working: "240 \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "48",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the number interviewed.",
                working: "48",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48$ candidates",
            commonErrors: ["Using 20 instead of 0.20 — gives 4,800."],
          },
        },
        {
          id: "bus-u5-rec-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why structured interviews are considered more reliable than unstructured interviews.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Structured interviews",
                statement:
                  "Every candidate answers the same job-related questions, scored against set criteria.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All candidates face identical questions, so answers can be compared fairly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Questions are derived from the person specification, keeping them job-relevant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Scoring against criteria reduces interviewer bias.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: consistency and relevance make selection more reliable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Same questions and criteria for all candidates → fairer, more comparable, less biased.",
            commonErrors: [
              "Saying structured interviews are 'friendlier' rather than more reliable.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A growing restaurant must hire 5 waiters quickly for a new branch opening in 6 weeks.",
          parts: [
            {
              label: "a",
              prompt:
                "List the main stages of the recruitment process the restaurant should follow.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Recommend whether to recruit internally or externally and justify your choice.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Evaluate the risk of hiring quickly with limited time.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recruitment process",
                statement:
                  "Job analysis, advert, select, appoint, induct — each stage reduces hiring risk.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write job description/person spec for waiters.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Advertise and screen applications.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Interview, check references, appoint and induct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "External recruitment: existing staff are needed at current branches; new ideas and availability.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Justified by the need for 5 new staff quickly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: rushed selection → unsuitable hires → poor service, high turnover.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Mitigation: use structured interviews and references despite time pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Job spec → advert → screen → interview → appoint → induct. (b) External — need volume fast. (c) Rushed hiring risks poor service; keep some rigour.",
            commonErrors: ["Skipping induction as unnecessary."],
          },
        },
        {
          id: "bus-u5-rec-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "After deciding it needs to hire a new employee, the first step in the recruitment process is to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Advertise the vacancy" },
              { id: "b", text: "Analyse the job" },
              { id: "c", text: "Check references" },
              { id: "d", text: "Interview candidates" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Job analysis",
                statement:
                  "Breaking a job into its tasks to write an accurate job description.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Before advertising, the firm must understand what the role involves.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Analyse the job",
            commonErrors: [
              "Starting with advertising skips defining what is needed.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an example of external recruitment?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Advertising for applicants from outside the firm",
              },
              { id: "b", text: "Transferring staff between branches" },
              { id: "c", text: "Promoting a supervisor to manager" },
              { id: "d", text: "Offering overtime to current employees" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "External recruitment",
                statement:
                  "Filling vacancies by recruiting candidates from outside the business.",
              },
            ],
            steps: [
              {
                reasoning:
                  "External recruitment draws candidates from the labour market outside the firm.",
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
              "**(a)** Advertising for applicants from outside the firm",
            commonErrors: [
              "Confusing external recruitment with internal promotion or transfer.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A main advantage of internal recruitment is that it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is cheaper, faster and can motivate staff" },
              { id: "b", text: "Requires no induction at all" },
              { id: "c", text: "Guarantees the best candidate is found" },
              { id: "d", text: "Always brings fresh ideas into the business" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal recruitment",
                statement:
                  "Filling vacancies from within — cheap, fast and motivating.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal hires already know the business, so recruitment is quicker and cheaper.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Is cheaper, faster and can motivate staff",
            commonErrors: [
              "Claiming internal recruitment always brings new ideas — it usually limits them.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A retailer receives 800 applications and interviews the top 7.5%. Calculate how many candidates are interviewed.",
          response: {
            type: "numeric",
            parts: [{ label: "Interviewed", answer: 60 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of applicants",
                statement: "Interviewed = applications x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the percentage to the number of applications.",
                working: "800 \\times 0.075",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "60",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the number interviewed.",
                working: "60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ candidates",
            commonErrors: ["Using 7.5 instead of 0.075 — gives 6,000."],
          },
        },
        {
          id: "bus-u5-rec-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A recruitment agency charges a fee of 15% of the successful candidate's first-year salary. The salary is $40,000. Calculate the agency fee.",
          response: {
            type: "numeric",
            parts: [{ label: "Agency fee", answer: 6000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Agency fee",
                statement: "Fee = percentage x first-year salary / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage to the salary.",
                working: "40000 \\times 0.15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "6000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the fee.",
                working: "6000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6,000$",
            commonErrors: [
              "Calculating 15% of a different figure such as monthly pay.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Why might a firm advertise a vacancy internally before advertising externally?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is required by employment law in all cases",
              },
              {
                id: "b",
                text: "External advertising is banned for most roles",
              },
              {
                id: "c",
                text: "It removes the need for any selection methods",
              },
              {
                id: "d",
                text: "Internal candidates may apply first; it is cheaper and can motivate staff",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal-first recruitment",
                statement:
                  "Many firms give existing staff first chance before external advertising.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal advertising is cheaper and gives staff career opportunities.",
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
              "**(d)** Internal candidates may apply first; it is cheaper and can motivate staff",
            commonErrors: [
              "Claiming internal-first advertising is always legally required.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an advantage of internal recruitment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It guarantees the best candidate is found" },
              { id: "b", text: "It is cheaper, faster and can motivate staff" },
              {
                id: "c",
                text: "It always brings fresh ideas into the business",
              },
              {
                id: "d",
                text: "It removes the need for any selection methods",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal recruitment",
                statement:
                  "Filling vacancies from within the existing workforce.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal hires already know the business, so recruitment is quicker, cheaper and motivating.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** It is cheaper, faster and can motivate staff",
            commonErrors: [
              "Claiming internal recruitment always brings new ideas.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why induction is an important final stage of the recruitment process.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "The introductory programme for new employees covering rules, culture and role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Induction teaches rules, safety and procedures, preventing early errors and accidents.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It explains the role and company culture, so the new hire knows what is expected.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Poor induction leaves staff confused and unwelcome, raising the risk of early leavers.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: induction protects the investment made in recruiting the right person.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It prevents errors, clarifies expectations and reduces early turnover.",
            commonErrors: [
              "Treating induction as an optional welcome rather than essential training.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A software firm must hire 10 programmers. Evaluate whether it should recruit internally or externally.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal vs external recruitment",
                statement:
                  "Internal = cheap/fast/motivating; External = new skills/new ideas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal recruitment is cheaper and faster, and existing developers already know the systems.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, promoting staff may leave junior gaps and bring no genuinely new ideas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "External recruitment brings fresh skills and perspectives but costs more and takes longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The right choice depends on whether the firm has enough skilled internal candidates.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Reasoned conclusion — e.g. external if skills are scarce, internal if developing staff.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Internal is cheap and fast but may lack new skills; external brings fresh talent at higher cost — depends on the skills gap.",
            commonErrors: [
              "Giving a one-sided answer without weighing both options.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm spends $1,800 on advertising and receives 150 applications. Calculate the cost per application.",
          response: {
            type: "numeric",
            parts: [{ label: "Cost per application", answer: 12, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cost per application",
                statement:
                  "Cost per application = advertising spend / number of applications",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide total advertising cost by applications received.",
                working: "1800 \\div 150",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "12", marks: 1, markCode: "A" },
              {
                reasoning: "State the cost per application.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$ per application",
            commonErrors: ["Dividing in the wrong order — gives 0.12."],
          },
        },
        {
          id: "bus-u5-rec-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which selection method is most likely to measure a candidate's numerical reasoning objectively?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CV screening" },
              { id: "b", text: "Numerical aptitude test" },
              { id: "c", text: "Reference check" },
              { id: "d", text: "Panel interview" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection methods",
                statement:
                  "Choose methods that predict job performance — tests measure ability objectively.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Standardised tests measure ability without interviewer bias.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Numerical aptitude test",
            commonErrors: ["Choosing interviews, which are subjective."],
          },
        },
        {
          id: "bus-u5-rec-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A hospital must recruit 20 nurses within one month for a new ward.",
          parts: [
            {
              label: "a",
              prompt:
                "List the main stages of the recruitment process the hospital should follow.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Recommend whether to recruit internally or externally and justify your choice.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Evaluate the risk of hiring quickly with limited time.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recruitment process",
                statement:
                  "Job analysis, advert, select, appoint, induct — each stage reduces hiring risk.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Write job description and person specification for nurses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Advertise and screen applications.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Interview, check references, appoint and induct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Likely external or combined — existing nurses are needed on current wards and 20 hires are needed fast.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Justified by the volume and tight deadline.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: rushed selection → unsuitable hires → poor patient care and high turnover.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Mitigation: keep structured interviews and references despite time pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Job spec → advert → screen → interview → appoint → induct. (b) Mostly external for volume and speed. (c) Rushed hiring risks poor care; retain rigour.",
            commonErrors: [
              "Skipping reference checks because of the deadline.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A document listing the skills, qualifications and qualities a candidate needs is a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Job advertisement" },
              { id: "b", text: "Person specification" },
              { id: "c", text: "Job description" },
              { id: "d", text: "Reference letter" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Person specification",
                statement:
                  "The skills, qualifications and qualities required for the role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The person specification states candidate requirements rather than job duties.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Person specification",
            commonErrors: [
              "Confusing the person specification with the job description.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm receives 640 applications. It interviews the top 12.5%, then makes offers to the top 25% of those interviewed.",
          parts: [
            {
              label: "a",
              prompt: "Calculate how many candidates are interviewed.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate how many candidates receive offers.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Interviewed", answer: 80 },
              { label: "Offers", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Selection percentages",
                statement:
                  "Interviewed = applications x percentage; offers = interviewed x percentage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply 12.5% to the applications.",
                working: "640 \\times 0.125",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Interviewed = 80.",
                working: "80",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply 25% to the interviewed candidates.",
                working: "80 \\times 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Offers = 20.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ interviewed, $20$ offers",
            commonErrors: [
              "Applying 25% to all 640 applications rather than to the 80 interviewed.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between a job description and a person specification.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Job description vs person specification",
                statement:
                  "Job description lists duties; person specification lists candidate requirements.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A job description defines the tasks, duties and responsibilities of the role.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A person specification defines the skills, qualifications and qualities needed in a candidate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Together they connect what the job involves with what the employer seeks.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Clear conclusion distinguishing the two documents.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Job description = duties of the role; person specification = requirements of the candidate.",
            commonErrors: [
              "Reversing the two documents or treating them as identical.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Checking a candidate's previous employers mainly helps to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Guarantee promotion potential" },
              { id: "b", text: "Replace the need for interviews" },
              { id: "c", text: "Increase the candidate's salary" },
              { id: "d", text: "Verify claims and check reliability" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "References",
                statement:
                  "References help verify a candidate's claims and employment history.",
              },
            ],
            steps: [
              {
                reasoning:
                  "References provide evidence about past performance and reliability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Verify claims and check reliability",
            commonErrors: [
              "Thinking references remove the need for other selection methods.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q21",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A bank is opening a new branch and must hire 12 customer advisers quickly. Evaluate whether it should recruit internally or externally.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal vs external recruitment",
                statement:
                  "Internal = cheap/fast/motivating; external = new skills and fresh ideas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal recruitment could fill some roles quickly and motivate existing staff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, existing advisers may be needed elsewhere and vacancies may exceed internal capacity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "External recruitment provides a larger pool but is costlier and slower.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The deadline and number of hires make external recruitment necessary for at least some roles.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "A combined approach can use internal candidates where possible and external recruitment for the remainder.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reasoned conclusion supported by the branch-opening context.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A combined approach is likely best — internal where possible, external for volume and speed.",
            commonErrors: [
              "Choosing one method without considering capacity, cost or timing.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Job analysis is used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Measure training effectiveness" },
              { id: "b", text: "Negotiate with trade unions" },
              {
                id: "c",
                text: "Break a job into tasks so accurate recruitment documents can be written",
              },
              { id: "d", text: "Pay employees a higher salary" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Job analysis",
                statement:
                  "Breaking a job into its tasks to write accurate recruitment documents.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Job analysis identifies duties and requirements before recruiting.",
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
              "**(c)** Break a job into tasks so accurate recruitment documents can be written",
            commonErrors: [
              "Confusing job analysis with performance appraisal.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A recruitment agency charges 12% of the successful candidate's first-year salary. The salary is 65,000 dollars. Calculate the agency fee.",
          response: {
            type: "numeric",
            parts: [{ label: "Agency fee", answer: 7800, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Agency fee",
                statement: "Fee = percentage x first-year salary / 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply 12% to the salary.",
                working: "65000 \\times 0.12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "7800",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the agency fee.",
                working: "7800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7,800$",
            commonErrors: ["Using 12 instead of 0.12 — gives 780,000."],
          },
        },
        {
          id: "bus-u5-rec-q24",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a structured interview is more reliable than an unstructured interview.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Structured interviews",
                statement:
                  "Same job-related questions and criteria for all candidates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All candidates answer the same questions, making responses comparable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Questions are linked to the person specification, so they test relevant abilities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Standard scoring reduces interviewer bias and inconsistency.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: greater consistency improves the reliability of selection decisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Standard questions and scoring make comparisons fairer and less biased.",
            commonErrors: [
              "Saying structured interviews are simply more formal.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q25",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Induction is important because it:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Helps new employees learn rules, culture and role expectations",
              },
              { id: "b", text: "Replaces the need for job analysis" },
              { id: "c", text: "Guarantees higher pay" },
              {
                id: "d",
                text: "Ends the recruitment process before selection",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Induction",
                statement:
                  "Introductory programme covering rules, culture and role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Induction prepares new employees for safe and effective work.",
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
              "**(a)** Helps new employees learn rules, culture and role expectations",
            commonErrors: ["Treating induction as optional socialising."],
          },
        },
        {
          id: "bus-u5-rec-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why a firm might advertise a vacancy internally before advertising externally.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal-first advertising",
                statement:
                  "Giving existing staff first chance can be cheaper and motivating.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal advertising gives employees career opportunities and can improve morale.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Internal candidates already know the business, reducing recruitment time and cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "However, internal-only advertising may exclude better external candidates.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: internal-first is useful but may need external advertising if no suitable candidate emerges.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It can be cheaper, faster and motivating, but external advertising may still be needed.",
            commonErrors: [
              "Claiming internal advertising is always legally required.",
            ],
          },
        },
        {
          id: "bus-u5-rec-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A company receives 900 applications. It shortlists 30% of applicants, then interviews 20% of the shortlist.",
          response: {
            type: "numeric",
            parts: [
              { label: "Shortlisted", answer: 270 },
              { label: "Interviewed", answer: 54 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Selection funnel",
                statement:
                  "Each stage applies a percentage to the previous stage's total.",
              },
            ],
            steps: [
              {
                reasoning: "Find the shortlist first.",
                working: "900 \\times 0.30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shortlisted = 270.",
                working: "270",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply 20% to the shortlist.",
                working: "270 \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interviewed = 54.",
                working: "54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$270$ shortlisted, $54$ interviewed",
            commonErrors: [
              "Applying 20% to all applicants rather than the shortlist.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u5-select",
      title: "Selection methods",
      skill:
        "Evaluate interviews, tests, assessment centres and references as selection tools.",
      lesson: {
        sections: [
          {
            heading: "Common selection methods",
            body: "**CVs and application forms** screen basics cheaply but can be exaggerated. **Interviews** assess communication and motivation — structured versions are more reliable. **Aptitude and psychometric tests** measure ability objectively but may not reflect real job performance. **Assessment centres** combine exercises and group tasks for a rounded view at high cost. **References** verify claims but may be biased.",
          },
          {
            heading: "Matching method to role",
            body: "Choose methods that predict job performance: numerical tests for accountants, creative exercises for designers, group exercises for team roles. Using several methods together — a process called **triangulation** — gives a fuller picture and reduces the risk of a bad appointment.",
          },
          {
            heading: "Legal and ethical issues",
            body: "Selection must avoid discrimination — questions must relate to the job's requirements. Data protection rules govern how candidate information is stored. An unfair or unlawful selection process can lead to tribunal claims, so fairness and documentation matter as much as accuracy.",
          },
        ],
        keyFormulas: [
          {
            name: "Selection methods",
            statement: "CVs, interviews, tests, assessment centres, references",
          },
          {
            name: "Triangulation",
            statement:
              "Using several selection methods together for reliability",
          },
        ],
        workedExample: {
          problem:
            "A bank is hiring traders. Recommend two selection methods and justify each.",
          solution:
            "Numerical aptitude tests — trading requires quick accurate calculation. Structured interviews — assess judgement under pressure and motivation for the role.",
        },
      },
      questions: [
        {
          id: "bus-u5-sel-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Using several different selection methods together is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shortlisting" },
              { id: "b", text: "Screening" },
              { id: "c", text: "Induction" },
              { id: "d", text: "Triangulation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Triangulation",
                statement:
                  "Combining multiple selection methods to get a fuller, more reliable picture.",
              },
            ],
            steps: [
              {
                reasoning: "Several methods together = triangulation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Triangulation",
            commonErrors: [
              "Confusing with shortlisting — selecting fewer candidates.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Give one advantage and one disadvantage of using psychometric tests in selection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Psychometric tests",
                statement: "Standardised measures of ability or personality.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Advantage: objective, comparable results across candidates.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Disadvantage: may not reflect real job performance and can be gamed with practice.",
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
              "Objective and comparable vs possibly artificial and gameable.",
            commonErrors: ["Listing only one side of the method."],
          },
        },
        {
          id: "bus-u5-sel-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a poorly designed selection process can be more damaging than no selection at all.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selection risk",
                statement:
                  "Bad hires cost money and morale; biased processes create legal risk.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A bad appointment wastes salary, training costs and damages team morale.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "An incompetent hire in a customer-facing role directly harms service quality.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Biased or unlawful selection can lead to discrimination claims and reputational damage.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: the process must reliably predict job performance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Wrong hires cost money and morale; biased methods add legal risk.",
            commonErrors: ["Focusing only on cost, not quality of hire."],
          },
        },
        {
          id: "bus-u5-sel-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A design agency must hire a senior graphic designer. Two candidates have similar portfolios.",
          parts: [
            {
              label: "a",
              prompt: "Describe two selection methods suitable for this role.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why a portfolio review alone may be insufficient.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate which candidate should be appointed if interviews favour one and references favour the other.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Role-relevant selection",
                statement:
                  "Methods should test the actual skills the job requires.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Portfolio review plus practical design exercise or assessment centre.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Structured interview to assess motivation, teamwork and client skills.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Portfolios show past work but not current ability, teamwork or attitude.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Candidates may have had help or used templates — cannot test under pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Does not reveal reliability, communication or how they handle feedback.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Weigh evidence: portfolio + exercise show craft; references show reliability — triangulate all.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement — no single method should decide.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Portfolio + practical exercise, structured interview. (b) Shows craft only, not teamwork/reliability. (c) Weigh all evidence; triangulate.",
            commonErrors: [
              "Letting one impressive portfolio decide the appointment.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the selection process, references are mainly used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decide the candidate's salary" },
              {
                id: "b",
                text: "Verify claims about past work and performance",
              },
              { id: "c", text: "Test numerical ability" },
              { id: "d", text: "Measure creativity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "References",
                statement:
                  "Checks that confirm what a candidate claims about past employment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "References confirm past performance and reliability claims.",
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
              "**(b)** Verify claims about past work and performance",
            commonErrors: [
              "Thinking references measure ability like tests do.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An assessment centre is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A type of contract offered to staff" },
              {
                id: "b",
                text: "A place where candidates wait to be interviewed",
              },
              { id: "c", text: "A training course for new employees" },
              {
                id: "d",
                text: "A method combining exercises, group tasks and interviews to test candidates",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assessment centre",
                statement:
                  "A selection method using exercises, group tasks and interviews to test candidates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Assessment centres combine several exercises to observe candidates.",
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
              "**(d)** A method combining exercises, group tasks and interviews",
            commonErrors: [
              "Confusing an assessment centre with a training centre.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An assessment centre costs $600 per candidate. If 8 candidates attend, calculate the total cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total cost", answer: 4800, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total cost",
                statement:
                  "Total cost = cost per candidate x number of candidates",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply cost per candidate by the number attending.",
                working: "600 \\times 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "4800",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the total cost.",
                working: "4800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4,800$",
            commonErrors: ["Dividing instead of multiplying — gives 75."],
          },
        },
        {
          id: "bus-u5-sel-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Explain two advantages of using structured interviews in selection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Structured interviews",
                statement:
                  "Every candidate answers the same job-related questions, scored against set criteria.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All candidates face identical questions, so answers can be compared fairly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Questions are job-related and scoring reduces interviewer bias.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both advantages clearly stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fairer comparison between candidates and reduced bias.",
            commonErrors: ["Describing unstructured interviews instead."],
          },
        },
        {
          id: "bus-u5-sel-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following interview questions would be inappropriate in a selection interview?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Do you plan to start a family soon?" },
              { id: "b", text: "How would you handle an angry customer?" },
              {
                id: "c",
                text: "What experience do you have with spreadsheets?",
              },
              { id: "d", text: "Why do you want this role?" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair selection",
                statement:
                  "Interview questions must relate to the job's requirements and avoid discrimination.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Family plans are unrelated to job performance and may be discriminatory.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Do you plan to start a family soon?",
            commonErrors: [
              "Choosing a question that is relevant but difficult.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A person specification lists:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The firm's annual report" },
              { id: "b", text: "The tasks and duties of the job" },
              { id: "c", text: "The salary offered for the role" },
              {
                id: "d",
                text: "The skills, qualifications and qualities a candidate needs",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Person specification",
                statement:
                  "The skills, qualifications and qualities a candidate needs for the role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A person specification defines the requirements for the candidate.",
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
              "**(d)** The skills, qualifications and qualities a candidate needs",
            commonErrors: [
              "Confusing person specification with job description.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Explain why relying on CVs alone is an insufficient method of selection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CV screening",
                statement:
                  "Cheap first filter, but claims may be exaggerated or unverifiable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CVs are self-reported and can be exaggerated or tailored to the job.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They show qualifications and history but not current ability, attitude or teamwork.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Two candidates with similar CVs may perform very differently in the role.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: CVs should be combined with other methods such as tests and interviews.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "CVs can be exaggerated and reveal nothing about real performance — use multiple methods.",
            commonErrors: ["Assuming a strong CV guarantees a good hire."],
          },
        },
        {
          id: "bus-u5-sel-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why using several different selection methods together improves the chance of appointing the right candidate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Triangulation",
                statement:
                  "Combining multiple selection methods to get a fuller, more reliable picture.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each method has weaknesses — tests miss soft skills, interviews can be biased.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Different methods reveal different evidence, so strengths and weaknesses balance out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Consistent results across methods increase confidence in the decision.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: triangulation reduces the risk of a bad appointment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Multiple methods compensate for each other's weaknesses and give a fuller picture.",
            commonErrors: [
              "Claiming more methods simply cost more without explaining the reliability gain.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm receives 250 applications and shortlists the top 12%. Calculate how many candidates are shortlisted.",
          response: {
            type: "numeric",
            parts: [{ label: "Shortlisted", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of applicants",
                statement: "Shortlisted = applications x percentage / 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the percentage to the number of applications.",
                working: "250 \\times 0.12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the number shortlisted.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30$ candidates",
            commonErrors: ["Using 12 instead of 0.12 — gives 3,000."],
          },
        },
        {
          id: "bus-u5-sel-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which type of interview is most likely to produce biased results because it lacks standard questions and scoring?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Competency-based interview" },
              { id: "b", text: "Structured interview" },
              { id: "c", text: "Panel interview" },
              { id: "d", text: "Unstructured interview" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unstructured interviews",
                statement:
                  "Free-flowing interviews without standard questions — more prone to bias.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unstructured interviews vary between candidates and rely on interviewer judgement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Unstructured interview",
            commonErrors: [
              "Choosing panel interviews, which can actually reduce individual bias.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "An IT firm must hire 15 helpdesk support staff.",
          parts: [
            {
              label: "a",
              prompt: "Describe two selection methods suitable for this role.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why combining these methods would improve the selection.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Evaluate the risk of relying on CV screening alone.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Role-relevant selection",
                statement:
                  "Methods should test the actual skills the job requires.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Structured interview to assess communication and problem-solving.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Technical/aptitude test or role-play exercise for IT support skills.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each method reveals different evidence — together they give a fuller picture.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Reduces the chance that a weakness in one area goes unnoticed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: CVs can be exaggerated and show no real ability — bad hires follow.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Conclusion: CVs should be only the first filter.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Structured interview + technical test. (b) Triangulation gives fuller evidence. (c) CVs alone risk unsuitable hires.",
            commonErrors: [
              "Choosing methods irrelevant to helpdesk work, such as portfolio review.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A firm receives 900 applications. It shortlists the top 40%, then interviews the top 20% of those shortlisted. Calculate how many candidates are interviewed.",
          response: {
            type: "numeric",
            parts: [
              { label: "Shortlisted", answer: 360 },
              { label: "Interviewed", answer: 72 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Selection funnel",
                statement:
                  "Each stage applies a percentage to the previous stage's number.",
              },
            ],
            steps: [
              {
                reasoning: "Find the shortlist size first.",
                working: "900 \\times 0.40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shortlist = 360.",
                working: "360",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply 20% to the shortlist.",
                working: "360 \\times 0.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interviewed = 72.",
                working: "72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$360$ shortlisted, $72$ interviewed",
            commonErrors: [
              "Applying 20% to all 900 applicants instead of the shortlist.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A main advantage of screening CVs and application forms is that it:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Is cheap and quickly reduces a large applicant pool",
              },
              { id: "b", text: "Guarantees the best candidate is found" },
              { id: "c", text: "Removes all bias from selection" },
              { id: "d", text: "Tests real job performance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CV screening",
                statement:
                  "A cheap first-stage filter for large numbers of applicants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Screening removes unsuitable applicants before expensive methods are used.",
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
              "**(a)** Is cheap and quickly reduces a large applicant pool",
            commonErrors: [
              "Claiming CV screening proves real ability or removes bias.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm receives 1,200 applications. It shortlists 25%, interviews 40% of the shortlist and makes offers to 50% of those interviewed.",
          response: {
            type: "numeric",
            parts: [
              { label: "Interviewed", answer: 120 },
              { label: "Offers", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Selection funnel",
                statement:
                  "Each percentage applies to the previous stage's number.",
              },
            ],
            steps: [
              {
                reasoning: "Find the shortlist first.",
                working: "1200 \\times 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shortlist = 300.",
                working: "300",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Interview 40% of the 300 shortlisted.",
                working: "300 \\times 0.40 = 120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Offers = 50% of 120 interviewed = 60.",
                working: "120 \\times 0.50 = 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$120$ interviewed, $60$ offers",
            commonErrors: [
              "Applying interview and offer percentages to all 1,200 applicants.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain what happens at an assessment centre and why it can improve selection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assessment centre",
                statement:
                  "Selection exercises, group tasks and interviews used to observe candidates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Candidates complete exercises such as role-plays, tests and group tasks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Assessors observe behaviour relevant to the job rather than relying on claims.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiple assessors and tasks reduce individual bias.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: richer evidence improves appointment decisions, though cost is high.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Candidates are observed across several job-related exercises, giving broader and fairer evidence.",
            commonErrors: [
              "Describing an assessment centre as a single interview.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which selection method is most suitable for testing numerical ability needed by an accountant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A numerical aptitude test" },
              { id: "b", text: "A personality quiz unrelated to numbers" },
              { id: "c", text: "A portfolio of artwork" },
              { id: "d", text: "An unstructured chat" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Job-relevant testing",
                statement:
                  "Selection methods should test abilities required by the role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Accounting requires numerical ability, which an aptitude test measures.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** A numerical aptitude test",
            commonErrors: [
              "Choosing a method unrelated to the job's core skills.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q21",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Evaluate the reliability of using references as a selection method.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "References",
                statement:
                  "Former employers can confirm experience and character but may be biased.",
              },
            ],
            steps: [
              {
                reasoning:
                  "References can verify employment history and claims made on a CV.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They may be biased, rushed or unwilling to criticise a former employee.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reference writers may not know the candidate's relevant skills directly.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: useful as supporting evidence but not sufficient alone.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "References help verify claims but are subjective and incomplete, so they should support other methods.",
            commonErrors: [
              "Treating references as conclusive proof of ability.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A candidate answers different questions from each interviewer. This is most likely:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An assessment centre" },
              { id: "b", text: "A structured interview" },
              { id: "c", text: "Psychometric testing" },
              { id: "d", text: "An unstructured interview" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unstructured interviews",
                statement:
                  "Questions vary between candidates, reducing comparability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different questions suggest the interview is not standardised.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** An unstructured interview",
            commonErrors: [
              "Assuming different questions make selection fairer.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An assessment centre costs 450 dollars per candidate. The firm assesses 18 shortlisted candidates. Calculate the total assessment-centre cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total cost", answer: 8100, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Assessment-centre cost",
                statement:
                  "Total cost = cost per candidate x number of candidates",
              },
            ],
            steps: [
              {
                reasoning:
                  "Multiply the cost per candidate by the number assessed.",
                working: "450 \\times 18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "8100",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the total cost.",
                working: "8100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8,100$",
            commonErrors: ["Forgetting to multiply by the 18 candidates."],
          },
        },
        {
          id: "bus-u5-sel-q24",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A hotel needs to appoint a duty manager responsible for leading a team during busy shifts. Recommend and justify three selection methods.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Role-relevant selection",
                statement:
                  "Methods should measure the leadership, judgement and service skills the role requires.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Structured interview — assesses motivation, judgement and communication under standard questions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Assessment-centre group exercise — observes teamwork and leadership in realistic scenarios.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "References — verify previous supervisory experience and reliability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Justification links each method to a specific duty-manager requirement.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Together the methods provide triangulated evidence rather than relying on one source.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reasoned conclusion that the combination suits a leadership role.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Structured interview, assessment-centre group exercise and references — each tests a key duty-manager skill.",
            commonErrors: [
              "Recommending methods irrelevant to leadership, such as a typing test.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q25",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement best describes legal and ethical selection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Questions and tests must relate to the job and avoid discrimination",
              },
              { id: "b", text: "Candidate data can be shared freely" },
              {
                id: "c",
                text: "Employers may ask any personal question they choose",
              },
              { id: "d", text: "Selection methods need not be recorded" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair selection",
                statement:
                  "Selection must avoid discrimination and protect candidate data.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only job-related criteria and lawful data handling are acceptable.",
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
              "**(a)** Questions and tests must relate to the job and avoid discrimination",
            commonErrors: ["Assuming any question or data use is permitted."],
          },
        },
        {
          id: "bus-u5-sel-q26",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why triangulation improves the reliability of selection decisions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Triangulation",
                statement:
                  "Combining several selection methods to obtain broader evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different methods reveal different abilities and behaviours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A weakness or bias in one method can be offset by evidence from another.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Candidates are less able to perform well by chance in every exercise.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: multiple methods reduce the risk of an unfair or inaccurate appointment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Multiple methods provide broader, cross-checked evidence and reduce reliance on one biased measure.",
            commonErrors: [
              "Describing triangulation as repeating the same test.",
            ],
          },
        },
        {
          id: "bus-u5-sel-q27",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which selection exercise best tests a candidate's ability to work in a team on a project?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A written essay completed alone" },
              { id: "b", text: "A reference from a former teacher" },
              {
                id: "c",
                text: "A group project exercise at an assessment centre",
              },
              { id: "d", text: "A numerical test with no collaboration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Job-relevant selection",
                statement:
                  "Selection methods should reflect the actual demands of the role.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A group exercise directly observes teamwork and project behaviour.",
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
              "**(c)** A group project exercise at an assessment centre",
            commonErrors: [
              "Choosing a method that does not show collaborative ability.",
            ],
          },
        },
      ],
    },
  ],
};
