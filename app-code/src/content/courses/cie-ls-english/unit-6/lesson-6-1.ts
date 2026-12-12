import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "cile-u6-lesson-6-1",
  code: "6-1",
  title: "Persuasive writing: building an argument",
  goal: "I CAN construct a persuasive argument with a clear position, supporting reasons and evidence.",
  standards: ["0861 Writing: persuasive skills"],
  vocabulary: [
    {
      term: "Thesis",
      definition: "The main claim or position the writer is arguing for.",
    },
    {
      term: "Reason",
      definition:
        "A point that supports the thesis — the 'why' behind the claim.",
    },
    {
      term: "Evidence",
      definition:
        "Facts, examples, statistics or quotations that support a reason.",
    },
    {
      term: "Counter-argument",
      definition:
        "The opposing view, which the writer acknowledges and refutes.",
    },
    {
      term: "Refutation",
      definition: "The act of proving a counter-argument wrong or weak.",
    },
    {
      term: "Call to action",
      definition:
        "A direct instruction telling the reader what to do or believe.",
    },
  ],
  concepts: [
    {
      id: "cile-u6-argument-structure",
      title: "Argument structure",
      skill:
        "Build a persuasive argument with thesis, reasons, evidence and counter-argument handling.",
      lesson: {
        sections: [
          {
            heading: "The persuasive skeleton",
            body: "- **Thesis**: your position — 'Schools should start later.'\n- **Reasons**: why — 'Teenagers' sleep cycles shift later.'\n- **Evidence**: proof — 'Studies show improved attendance.'\n- **Counter-argument**: acknowledge the other side — 'Opponents cite logistics.'\n- **Refutation**: show why your position still wins — 'Logistics are solvable; sleep is not.'",
          },
          {
            heading: "Choosing reasons and evidence",
            body: "- **Reasons** should be logical and relevant — each must support the thesis.\n- **Evidence** should be credible — statistics, expert quotes, real examples.\n- **One strong reason** beats three weak ones. Depth over breadth.",
          },
          {
            heading: "Handling counter-arguments",
            body: "Ignoring opposition looks weak. Strong arguments:\n\n- Acknowledge the counter-argument fairly.\n- Refute it with evidence or logic.\n- Show why your position is stronger despite the objection.",
          },
        ],
        keyFormulas: [
          {
            name: "Persuasive structure",
            statement:
              "Thesis → reasons → evidence → counter-argument → refutation → call to action.",
          },
        ],
        workedExample: {
          problem:
            "Thesis: 'Students should have homework-free weekends.' Build the skeleton.",
          solution:
            "Reasons: mental health, family time, sleep. Evidence: studies linking homework to stress; parental surveys. Counter-argument: 'Homework builds discipline.' Refutation: 'Weekend rest improves Monday performance — discipline is built through rest, not exhaustion.'",
        },
      },
      questions: [
        {
          id: "cile-u6-arg-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the thesis in a persuasive argument?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The main claim or position" },
              { id: "b", text: "The evidence" },
              { id: "c", text: "The conclusion" },
              { id: "d", text: "The counter-argument" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thesis",
                statement: "The main position being argued.",
              },
            ],
            steps: [
              {
                reasoning: "Thesis = the claim the whole argument supports.",
                working: "\\text{main claim}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** The main claim or position",
            commonErrors: [
              "Choosing (a) — evidence supports the thesis, it is not the thesis.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it important to include a counter-argument in a persuasive text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Counter-argument",
                statement:
                  "Acknowledging opposition shows fairness and strengthens credibility.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ignoring opposition looks weak — readers know the other side exists.",
                working: "\\text{credibility}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Refuting it shows your argument can survive scrutiny.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Including a counter-argument shows fairness and strengthens credibility — it proves your position can withstand the strongest objection, not just ignore it.",
            commonErrors: [
              "Saying 'to confuse the reader' — the purpose is strengthening, not confusion.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student argues: 'Homework should be banned because it is bad.' Improve this by adding a reason, evidence, and counter-argument.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Argument depth",
                statement:
                  "Claims need reasons, evidence and counter-argument handling.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'because it is bad' is not a reason — it is a restatement.",
                working: "\\text{no reason}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: add reason — 'homework reduces sleep and family time'.",
                working: "\\text{reason}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add evidence: 'studies link heavy homework to stress and sleep loss'.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add counter-argument: 'Some say homework builds discipline' + refutation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Homework should be reduced because it cuts into sleep and family time — studies link heavy homework to stress. Opponents argue it builds discipline, but discipline is better taught through quality work, not quantity.'",
            commonErrors: [
              "Adding more opinions ('it is really bad') instead of reasons and evidence.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a persuasive argument on a topic of your choice.",
          parts: [
            { label: "a", prompt: "State your thesis clearly.", marks: 2 },
            {
              label: "b",
              prompt: "Give two reasons supporting your thesis.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Provide evidence for one reason.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Acknowledge and refute a counter-argument.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive argument",
                statement:
                  "Thesis → reasons → evidence → counter-argument → refutation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Thesis is clear and specific.",
                working: "\\text{thesis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Position is arguable, not obvious.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two relevant reasons given.",
                working: "\\text{reasons}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Reasons logically support thesis.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Evidence is credible and specific.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Evidence clearly supports the reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Counter-argument acknowledged fairly.",
                working: "\\text{acknowledged}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Refutation is logical and evidence-based.",
                working: "\\text{refuted}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion reinforces thesis.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear thesis (b) two supporting reasons (c) credible evidence (d) fair counter-argument + refutation",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear arguable thesis.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two logical reasons.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Weak.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Credible evidence.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Weak.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Fair counter + strong refutation.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) attacking the counter-argument rather than refuting it.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which statement is a thesis for a persuasive argument?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Schools should start later." },
              { id: "b", text: "Buses arrive at 8 am." },
              {
                id: "c",
                text: "Studies show later starts improve attendance.",
              },
              { id: "d", text: "Some people prefer early mornings." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thesis",
                statement:
                  "The thesis is the debatable position the whole argument supports.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Schools should start later' is a claim to be argued; the others are evidence or facts.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Schools should start later.",
            commonErrors: [
              "Choosing (a) — a study result is evidence, not the position.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between a 'reason' and 'evidence' in an argument.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reason vs evidence",
                statement:
                  "A reason is the 'why'; evidence is the proof that makes the reason credible.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reason: a logical point supporting the thesis — 'later starts improve learning'.",
                working: "\\text{why}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Evidence: facts, statistics, examples or quotes that prove the reason.",
                working: "\\text{proof}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A reason is the logical point supporting the thesis ('why'); evidence is the credible proof — statistics, examples, expert quotes — that makes the reason believable.",
            commonErrors: [
              "Using the terms interchangeably — evidence without a reason is just a fact.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An argument gives 1 thesis, 3 supporting reasons and 1 counter-argument with its refutation. How many main structural elements does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Elements", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Argument skeleton",
                statement:
                  "Thesis + reasons + evidence + counter-argument/refutation + call to action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the structural blocks: thesis(1) + reasons(1 block of 3) + counter-argument/refutation(1) + conclusion implied — minimum 5 named elements.",
                working: "1+1+1+1+1",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Answering 3 — counting reasons individually instead of structural elements.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the most credible evidence for an argument about school start times?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "'Everyone knows students are tired.'" },
              { id: "b", text: "A celebrity's tweet" },
              {
                id: "c",
                text: "A peer-reviewed study of 10,000 students showing improved attendance with later starts",
              },
              { id: "d", text: "One student's opinion" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Credible evidence",
                statement:
                  "Statistics and peer-reviewed research outweigh anecdote and opinion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A large peer-reviewed study is systematic, replicable evidence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** A peer-reviewed study of 10,000 students showing improved attendance with later starts",
            commonErrors: [
              "Choosing (c) — one anecdote cannot support a general claim.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student's argument 'Students should have homework-free weekends' gives reasons but never acknowledges opposition. Improve it by adding a counter-argument and refutation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Counter-argument handling",
                statement:
                  "Acknowledge opposition fairly, then refute it with evidence or logic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "State the counter-argument fairly: 'Opponents argue homework builds discipline.'",
                working: "\\text{counter}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Refute with logic/evidence: 'rest improves Monday performance — discipline grows from recovery, not exhaustion.'",
                working: "\\text{refutation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Do not attack the opponent — engage the argument.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: the argument now anticipates and defeats objection.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Add: 'Critics claim homework builds discipline; however, research links excessive homework to stress and poorer sleep. Weekend rest improves focus and productivity — discipline is built through recovery, not exhaustion.'",
            commonErrors: [
              "Dismissing the counter-argument ('they are wrong') without evidence — that is assertion, not refutation.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A strong argument uses 1 main reason supported by 3 pieces of evidence. How many pieces of evidence does the main reason have?",
          response: {
            type: "numeric",
            parts: [{ label: "Evidence pieces", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Depth over breadth",
                statement:
                  "One well-evidenced reason beats several unsupported ones.",
              },
            ],
            steps: [
              {
                reasoning: "The main reason carries 3 pieces of evidence.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Counting the reason itself as evidence — evidence supports reasons.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'refutation'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ignoring the opposition" },
              { id: "b", text: "Proving a counter-argument wrong or weak" },
              { id: "c", text: "Repeating the thesis" },
              { id: "d", text: "Adding more evidence" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Refutation",
                statement: "Refutation disproves or weakens the opposing view.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Refutation answers the counter-argument with evidence or logic.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Proving a counter-argument wrong or weak",
            commonErrors: [
              "Confusing it with the counter-argument itself — the counter is the objection, refutation is the answer.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why do strong arguments acknowledge counter-arguments instead of ignoring them?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Counter-argument handling",
                statement:
                  "Addressing opposition shows rigour and pre-empts objections.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ignoring opposition looks weak — readers know the other side exists.",
                working: "\\text{credibility}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Refuting it demonstrates the position survives scrutiny.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It strengthens the argument — surviving objection is proof of robustness.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Acknowledging and refuting counter-arguments proves the position has been tested, builds credibility, and pre-empts the reader's own objections — ignoring them leaves the argument vulnerable.",
            commonErrors: [
              "Saying it 'sounds balanced' — the reason is argumentative strength, not style.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An argument is planned as: introduction, 3 reason paragraphs, conclusion — with no counter-argument. How many structural elements are MISSING from the persuasive skeleton?",
          response: {
            type: "numeric",
            parts: [{ label: "Missing elements", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Persuasive skeleton",
                statement:
                  "Full structure: thesis → reasons → evidence → counter-argument → refutation → call to action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Missing: the counter-argument AND its refutation = 2 elements.",
                working: "2",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 1 — counter-argument and refutation are two distinct elements.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which reason–evidence pairing is weakest?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reason: shorter days suit adolescents. Evidence: attendance data from districts with later starts.",
              },
              {
                id: "b",
                text: "Reason: rest improves learning. Evidence: surveys linking sleep to concentration.",
              },
              {
                id: "c",
                text: "Reason: schools should start later. Evidence: 'it just feels right.'",
              },
              {
                id: "d",
                text: "Reason: later starts improve alertness. Evidence: sleep studies showing adolescent circadian shifts.",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evidence quality",
                statement:
                  "Evidence must be credible and relevant — feelings are not evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'It feels right' is opinion, not verifiable evidence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Reason: schools should start later. Evidence: 'it just feels right.'",
            commonErrors: [
              "Choosing (c) — attendance data is strong relevant evidence.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A student's persuasive paragraph argues only one side: 'Uniforms should be compulsory because they look smart and stop bullying.' Add a counter-argument and refutation, and explain why this strengthens the argument.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Counter-argument handling",
                statement:
                  "Fairly state opposition, then refute with evidence or logic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "State the counter-argument fairly: 'Critics argue uniforms restrict self-expression and cost families money.'",
                working: "\\text{counter}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Refute: expression can continue outside school; costs can be met by second-hand schemes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Keep tone respectful — engage the argument, not the people.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain effect: the argument now survives the obvious objection.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Strength is increased — readers trust arguments that address opposition.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Add: 'Opponents argue uniforms limit self-expression and burden families; however, expression continues outside school hours and schemes provide affordable uniforms. The benefits to equality and bullying reduction outweigh these concerns.' — the argument now withstands the main objection.",
            commonErrors: [
              "Straw-manning the opposition — exaggerating their view makes refutation easy but dishonest.",
            ],
          },
        },
        {
          id: "cile-u6-arg-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a persuasive argument on an issue of your choice (e.g. school phones, later start times, school uniforms).",
          parts: [
            {
              label: "a",
              prompt: "Write a clear thesis stating your position.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give two reasons, each supported by one piece of evidence.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Present a counter-argument and refute it.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a call to action and explain why your argument is stronger than the opposition's.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Persuasive structure",
                statement:
                  "Thesis → reasons+evidence → counter-argument+refutation → call to action.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Thesis is a clear debatable position.",
                working: "\\text{thesis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Position is specific and arguable.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two relevant reasons with supporting evidence.",
                working: "\\text{reasons+evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Evidence is credible and specific.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Counter-argument stated fairly.",
                working: "\\text{counter}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Refutation uses evidence or logic, not attack.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Call to action is direct and specific.",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Comparison with opposition is fair and reasoned.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Strength claim is convincing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear thesis (b) two evidenced reasons (c) fair counter + logical refutation (d) specific CTA + reasoned superiority",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear arguable thesis.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or absent.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two evidenced reasons.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unsupported or irrelevant.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Fair counter + refutation.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or straw man.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Specific CTA + convincing comparison.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) attacking the opposition's character instead of refuting their argument.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u6-persuasive-techniques",
      title: "Persuasive techniques",
      skill:
        "Use rhetorical techniques — emotive language, rhetorical questions, rule of three, inclusive pronouns — to persuade effectively.",
      lesson: {
        sections: [
          {
            heading: "Key persuasive techniques",
            body: "- **Emotive language**: words that trigger feeling — 'innocent', 'cruel', 'hope'.\n- **Rhetorical questions**: 'Do we really want to ignore this?' — involves the reader.\n- **Rule of three**: 'We came, we saw, we conquered' — rhythm and completeness.\n- **Inclusive pronouns**: 'we', 'us', 'our' — creates shared identity.\n- **Repetition**: repeating key phrases for emphasis.",
          },
          {
            heading: "Ethos, pathos, logos",
            body: "- **Ethos**: credibility — 'As a doctor, I can tell you...'\n- **Pathos**: emotion — 'Think of the children...'\n- **Logos**: logic — 'The evidence shows...'\n\nStrong persuasion combines all three.",
          },
          {
            heading: "Using techniques ethically",
            body: "Techniques should serve the argument, not manipulate. Emotive language is fine when backed by evidence; it becomes manipulation when it replaces reasoning.",
          },
        ],
        keyFormulas: [
          {
            name: "Persuasive toolkit",
            statement:
              "Ethos (credibility) + pathos (emotion) + logos (logic) + rhetorical devices = effective persuasion.",
          },
        ],
        workedExample: {
          problem: "Make this persuasive: 'We should recycle more.'",
          solution:
            "'Every week, our streets fill with plastic that will outlive us all. We have the power to change this — together. Recycle today, for our children, for our planet, for our future.' — emotive language, rule of three, inclusive pronouns.",
        },
      },
      questions: [
        {
          id: "cile-u6-tech-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique uses 'we', 'us', 'our' to create shared identity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Emotive language" },
              { id: "b", text: "Rhetorical question" },
              { id: "c", text: "Inclusive pronouns" },
              { id: "d", text: "Rule of three" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclusive pronouns",
                statement:
                  "'We/us/our' makes the reader feel part of the group.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First-person plural pronouns create shared identity.",
                working: "\\text{'we'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Inclusive pronouns",
            commonErrors: [
              "Choosing (a) — emotive language is about feeling, not pronouns.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between ethos, pathos and logos.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ethos/pathos/logos",
                statement:
                  "Credibility, emotion, logic — three persuasive appeals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethos: credibility/authority; Pathos: emotion; Logos: logic/evidence.",
                working: "\\text{credibility/emotion/logic}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Strong persuasion combines all three.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Ethos appeals to credibility ('As an expert...'), pathos to emotion ('Think of the children'), logos to logic ('The evidence shows'). Effective persuasion combines all three.",
            commonErrors: [
              "Mixing up ethos and logos — ethos is about the speaker's credibility, logos about the argument's logic.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes: 'This is really important and everyone should care.' Improve it using two persuasive techniques.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive devices",
                statement:
                  "Replace vague claims with specific emotional and logical appeals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'really important' is vague — no reason or emotion.",
                working: "\\text{vague}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix 1: add reason — 'because it affects every student in this school'.",
                working: "\\text{reason}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix 2: add emotion — 'our children's futures depend on it'.",
                working: "\\text{emotion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: specific, motivating, persuasive.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'This affects every student in this school — our children's futures depend on it. We cannot afford to wait.' — specificity, emotion, urgency replace vague importance.",
            commonErrors: [
              "Adding more vague words ('very important') instead of specific appeals.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a persuasive speech or letter on a topic of your choice.",
          parts: [
            {
              label: "a",
              prompt: "Write an opening that hooks the audience.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Use two persuasive techniques in your argument.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Identify which technique you used and explain its effect.",
              marks: 2,
            },
            { label: "d", prompt: "Write a call to action ending.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive writing",
                statement:
                  "Hook + techniques + call to action = effective persuasion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opening is attention-grabbing and relevant.",
                working: "\\text{hook}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Establishes stakes or curiosity.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two distinct techniques used correctly.",
                working: "\\text{techniques}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Techniques serve the argument.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Effective and appropriate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Techniques identified accurately.",
                working: "\\text{identify}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Effects explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Call to action is clear and urgent.",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Ending is memorable.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) effective hook (b) two appropriate techniques (c) effects explained (d) clear call to action",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Strong hook.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Weak.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Two effective techniques.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "One or weak.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Effects explained.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear CTA.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (b) using techniques that do not serve the argument — manipulation, not persuasion.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'ethos' in persuasive writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The writer's credibility" },
              { id: "b", text: "Logical argument" },
              { id: "c", text: "Emotional appeal" },
              { id: "d", text: "A rhetorical question" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ethos",
                statement:
                  "Ethos is appeal through the speaker's credibility and authority.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'As a doctor, I can tell you...' establishes ethos — trust in the speaker.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** The writer's credibility",
            commonErrors: [
              "Confusing ethos with pathos — ethos is credibility, pathos is emotion.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between pathos and logos.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pathos vs logos",
                statement:
                  "Pathos appeals to emotion; logos appeals to logic and evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pathos: emotional language — 'Think of the children...' triggers feeling.",
                working: "\\text{emotion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Logos: logical evidence — 'The data shows...' persuades through reason.",
                working: "\\text{logic}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Pathos persuades through emotion ('imagine a child without healthcare'); logos persuades through logic and evidence ('the statistics show costs fell 20%').",
            commonErrors: [
              "Mixing them up — logos is the logical appeal, not 'long words'.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Count the repetitions in this line: 'We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.'",
          response: {
            type: "numeric",
            parts: [{ label: "Repetitions of 'we shall fight'", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Repetition",
                statement: "Repeating a phrase builds rhythm and emphasis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'We shall fight' appears 3 times — a deliberate repetition.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Counting 'on the' instead — count the repeated phrase 'we shall fight'.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which technique is used in 'Do we really want to ignore this problem?'",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Inclusive pronoun only" },
              { id: "b", text: "Statistics" },
              { id: "c", text: "Rule of three" },
              { id: "d", text: "Rhetorical question" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rhetorical question",
                statement:
                  "A question asked for effect, not answer — it involves the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The question expects no literal answer; it pressures the reader to agree.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Rhetorical question",
            commonErrors: [
              "Calling it a genuine question — rhetorical questions are not answered.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this flat sentence using two persuasive techniques: 'You should recycle more.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive devices",
                statement:
                  "Emotive language, inclusive pronouns and a call to action strengthen persuasion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add inclusive pronouns: 'we', 'our' — shared identity.",
                working: "\\text{inclusive}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add emotive language: 'our planet', 'our children's future'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Add a direct call to action: 'Recycle today.'",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result persuades through shared identity and emotion, not just instruction.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Together, we can protect our planet for our children. Recycle today — every bottle counts.' — inclusive pronouns, emotive language, call to action.",
            commonErrors: [
              "Adding only one weak technique or making it manipulative without substance.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A speech contains 3 rhetorical questions, 2 repetitions and 1 rule-of-three. How many distinct rhetorical devices does it use?",
          response: {
            type: "numeric",
            parts: [{ label: "Devices", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Device counting",
                statement: "Count each instance of a named rhetorical device.",
              },
            ],
            steps: [
              {
                reasoning: "3 + 2 + 1 = 6 device instances.",
                working: "3+2+1=6",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Answering 3 — counting types rather than instances.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an example of the 'rule of three'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The cat sat on the mat." },
              { id: "b", text: "I think, therefore I am." },
              { id: "c", text: "Is this working?" },
              { id: "d", text: "We came, we saw, we conquered." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rule of three",
                statement:
                  "Three parallel items create rhythm and a sense of completeness.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three parallel clauses ('we came, we saw, we conquered') is the classic triad.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** We came, we saw, we conquered.",
            commonErrors: [
              "Choosing (d) — that is a logical statement, not a triad.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "When does emotive language become manipulation rather than persuasion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ethical persuasion",
                statement:
                  "Techniques should serve the argument; emotion that replaces reasoning is manipulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Emotive language backed by evidence = legitimate pathos.",
                working: "\\text{backed}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Emotion used INSTEAD of reasoning — no evidence, only feeling — is manipulation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Test: can the reader still evaluate the argument, or only react?",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Emotive language becomes manipulation when it substitutes for reasoning — when feeling is all that is offered and evidence is absent, so the reader reacts rather than evaluates.",
            commonErrors: [
              "Saying emotive language is 'always bad' — it is legitimate when supported by evidence.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A persuasive speech has 3 main points. Each point needs one supporting example. How many examples must the speech contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Examples needed", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Supporting points",
                statement: "Each main point requires its own concrete support.",
              },
            ],
            steps: [
              {
                reasoning: "3 points × 1 example each = 3 examples.",
                working: "3",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Answering 1 — one example cannot support three distinct points.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect do inclusive pronouns like 'we' and 'our' create?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They shorten the text" },
              {
                id: "b",
                text: "They create shared identity between writer and reader",
              },
              { id: "c", text: "They add statistics" },
              { id: "d", text: "They make the argument more formal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclusive pronouns",
                statement:
                  "'We/our' positions writer and reader on the same side.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shared pronouns blur the us/them divide — a subtle persuasive device.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** They create shared identity between writer and reader",
            commonErrors: [
              "Thinking pronouns are neutral — 'we' is a deliberate rhetorical choice.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Evaluate this persuasive sentence for technique balance: 'Our children deserve better — don't let them down. Studies prove tutoring raises grades by 15%. Act now.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Technique balance",
                statement:
                  "Strong persuasion combines ethos, pathos and logos rather than relying on one appeal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pathos present: 'Our children deserve better' — emotional appeal.",
                working: "\\text{pathos}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Logos present: '15%' statistic — logical evidence.",
                working: "\\text{logos}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "CTA present: 'Act now' — direct instruction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Ethos weak — no credibility established; could be strengthened.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Verdict: effective balance, could add ethos for full persuasion.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The sentence uses pathos ('deserve better'), logos (15% statistic) and a call to action ('act now') — a strong mix; adding ethos (e.g. 'as teachers we see...') would complete the triangle.",
            commonErrors: [
              "Listing techniques without judging whether they work together.",
            ],
          },
        },
        {
          id: "cile-u6-tech-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a short persuasive piece (speech or letter paragraph) on an issue of your choice.",
          parts: [
            {
              label: "a",
              prompt: "Write an opening using a hook and direct address.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give your main claim supported by one piece of evidence.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Use two different rhetorical techniques and identify each.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a call to action and explain how ethos, pathos and logos each appear in your piece.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive craft",
                statement:
                  "Hook + claim + evidence + rhetorical devices + CTA, balanced across ethos/pathos/logos.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Opening hooks attention and addresses the audience.",
                working: "\\text{hook}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Direct address ('you/we') used.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Claim is clear and supported by evidence.",
                working: "\\text{claim+evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Evidence is credible and relevant.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Two genuine rhetorical techniques used.",
                working: "\\text{techniques}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Each technique is identified accurately.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Call to action is direct and specific.",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "All three appeals identified in the piece.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanation shows how they work together.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) hooking direct-address opening (b) evidenced claim (c) two identified techniques (d) specific CTA + ethos/pathos/logos explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Effective hook + address.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Weak or missing.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Claim + credible evidence.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unsupported.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two correct techniques identified.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or misidentified.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Specific CTA + full appeal analysis.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) labelling techniques without showing how they serve the argument.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u6-persuasive-notes",
      title: "Persuasive and argumentative writing — revision notes",
      summary:
        "Argument structure, persuasive techniques, and formal discussion.",
      sections: [
        {
          heading: "Argument structure",
          body: "Thesis → reasons → evidence → counter-argument → refutation → call to action. Acknowledge opposition fairly.",
        },
        {
          heading: "Techniques",
          body: "Ethos (credibility), pathos (emotion), logos (logic). Emotive language, rhetorical questions, rule of three, inclusive pronouns — used ethically.",
        },
        {
          heading: "Discussion",
          body: "Issue → fair viewpoints → evidence weighing → balanced conclusion. Formal register, objective tone, logical connectives.",
        },
      ],
    },
  ],
};
