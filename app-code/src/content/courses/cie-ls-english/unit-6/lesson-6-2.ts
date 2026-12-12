import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "cile-u6-lesson-6-2",
  code: "6-2",
  title: "Formal argument, discussion and evaluation",
  goal: "I CAN write balanced discussions and evaluate the strength of arguments critically.",
  standards: ["0861 Writing: discussion and evaluation"],
  vocabulary: [
    {
      term: "Discussion",
      definition:
        "A multi-sided exploration of an issue presenting several viewpoints.",
    },
    {
      term: "Viewpoint",
      definition: "A particular opinion or stance on an issue.",
    },
    {
      term: "Weighing evidence",
      definition:
        "Comparing the strength of evidence for different viewpoints.",
    },
    {
      term: "Fallacy",
      definition:
        "A flaw in reasoning — an argument that seems convincing but is logically flawed.",
    },
    {
      term: "Straw man",
      definition:
        "Misrepresenting an opponent's argument to make it easier to attack.",
    },
    {
      term: "Balanced conclusion",
      definition:
        "A final judgement that acknowledges the complexity of the issue.",
    },
  ],
  concepts: [
    {
      id: "cile-u6-formal-argument",
      title: "Formal argument and discussion",
      skill:
        "Write structured arguments and discussions that present multiple viewpoints fairly.",
      lesson: {
        sections: [
          {
            heading: "Discussion vs argument",
            body: "- **Argument**: one-sided — thesis, reasons, evidence, refutation.\n- **Discussion**: multi-sided — presents several viewpoints, weighs them, reaches a balanced conclusion.",
          },
          {
            heading: "Discussion structure",
            body: "- **Introduce the issue**: what is being discussed and why it matters.\n- **Present viewpoints**: 'Some argue... others claim...' — fairly represent each side.\n- **Weigh evidence**: which arguments are stronger? Why?\n- **Conclude**: your balanced judgement — 'On balance...'",
          },
          {
            heading: "Formal register",
            body: "- No slang or contractions.\n- Precise vocabulary.\n- Objective tone — 'It could be argued that' rather than 'I think'.\n- Logical connectives — 'furthermore', 'nevertheless', 'consequently'.",
          },
        ],
        keyFormulas: [
          {
            name: "Discussion structure",
            statement:
              "Issue → viewpoints → evidence weighing → balanced conclusion.",
          },
        ],
        workedExample: {
          problem: "Discuss whether homework should be banned.",
          solution:
            "'Homework is defended as building discipline and reinforcing learning; critics argue it causes stress and reduces family time. Evidence shows moderate homework correlates with achievement, but excessive amounts correlate with anxiety. On balance, homework should be reduced and quality-focused, not banned.'",
        },
      },
      questions: [
        {
          id: "cile-u6-disc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What distinguishes a discussion from an argument?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Discussion presents multiple viewpoints fairly",
              },
              { id: "b", text: "Discussion is always informal" },
              { id: "c", text: "Discussion is shorter" },
              { id: "d", text: "Discussion uses no evidence" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Discussion",
                statement:
                  "Presents and weighs multiple viewpoints before concluding.",
              },
            ],
            steps: [
              {
                reasoning: "Discussion is multi-sided; argument is one-sided.",
                working: "\\text{multi-sided}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Discussion presents multiple viewpoints fairly",
            commonErrors: [
              "Choosing (a) — length is irrelevant to the distinction.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it important to represent opposing viewpoints fairly in a discussion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fair representation",
                statement:
                  "Strawmanning opponents weakens credibility; fair treatment strengthens it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unfair representation makes the discussion seem biased and untrustworthy.",
                working: "\\text{credibility}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Readers can only weigh viewpoints if they are accurately presented.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fair representation ensures credibility and allows readers to weigh viewpoints accurately — strawmanning opponents makes the discussion seem biased and unreliable.",
            commonErrors: [
              "Saying 'to be polite' — the reason is analytical fairness and credibility.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes a 'discussion' that only presents one side. Rewrite the approach to make it a genuine discussion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discussion structure",
                statement:
                  "Multiple viewpoints → evidence weighing → balanced conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: only one viewpoint — this is an argument, not a discussion.",
                working: "\\text{one-sided}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Fix: introduce the opposing viewpoint fairly.",
                working: "\\text{opposition}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Weigh evidence for both sides.",
                working: "\\text{weigh}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Conclude with balanced judgement — 'on balance'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Supporters argue X because of evidence A; opponents counter with evidence B. While A is compelling, B addresses a critical flaw. On balance, the evidence slightly favours X, though B's concerns warrant attention.' — multiple viewpoints, weighing, balanced conclusion.",
            commonErrors: [
              "Adding a token opposing sentence without genuinely weighing it.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a discussion on a controversial topic (e.g. school uniforms, social media age limits, homework policy).",
          parts: [
            {
              label: "a",
              prompt: "State the issue and why it matters.",
              marks: 2,
            },
            { label: "b", prompt: "Present two viewpoints fairly.", marks: 3 },
            {
              label: "c",
              prompt: "Weigh the evidence for each side.",
              marks: 2,
            },
            { label: "d", prompt: "Reach a balanced conclusion.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discussion writing",
                statement:
                  "Issue → fair viewpoints → evidence weighing → balanced conclusion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Issue stated clearly with significance.",
                working: "\\text{issue}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Why it matters explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two viewpoints presented fairly.",
                working: "\\text{viewpoints}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Each has supporting reasoning/evidence.",
                working: "\\text{support}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Fair representation maintained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Evidence weighed for both sides.",
                working: "\\text{weigh}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Comparison is analytical, not just listing.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Balanced conclusion reached.",
                working: "\\text{conclusion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion acknowledges complexity.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear issue + significance (b) two fair viewpoints (c) analytical weighing (d) balanced conclusion",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear issue and stakes.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Two fair, supported viewpoints.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Analytical weighing.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Balanced conclusion.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "One-sided.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) simply choosing a side — a discussion should weigh complexity.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the first step in structuring a discussion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Give your conclusion" },
              { id: "b", text: "Introduce the issue and why it matters" },
              { id: "c", text: "Attack the opposition" },
              { id: "d", text: "List your opinion" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Discussion structure",
                statement:
                  "Issue → viewpoints → weighing → balanced conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A discussion begins by framing the issue for all sides.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Introduce the issue and why it matters",
            commonErrors: [
              "Choosing (c) — leading with opinion turns discussion into argument.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between an argument and a discussion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Argument vs discussion",
                statement:
                  "Argument is one-sided persuasion; discussion is multi-sided exploration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Argument: thesis → reasons → evidence → refutation — aims to win.",
                working: "\\text{one-sided}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Discussion: presents several viewpoints fairly, weighs them, reaches balanced judgement.",
                working: "\\text{multi-sided}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "An argument advances one position with reasons and refutation; a discussion fairly presents multiple viewpoints, weighs their evidence, and concludes with a balanced judgement.",
            commonErrors: [
              "Saying discussion 'has no opinion' — it reaches a judgement after weighing, not before.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A discussion presents 3 viewpoints. Each viewpoint is explained in 2 paragraphs. How many paragraphs does the viewpoints section contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph counting",
                statement: "Viewpoints × paragraphs each = total paragraphs.",
              },
            ],
            steps: [
              {
                reasoning: "3 × 2 = 6 paragraphs.",
                working: "3 × 2 = 6",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Answering 3 — counting viewpoints, not their paragraphs.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which phrase best suits the formal register of a discussion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "You guys should decide." },
              { id: "b", text: "Obviously everyone agrees." },
              { id: "c", text: "I think homework is rubbish." },
              {
                id: "d",
                text: "It could be argued that homework affects wellbeing.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal register",
                statement:
                  "Discussions use objective, precise phrasing — 'it could be argued that'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) is impersonal, measured and precise; the others are informal or overclaiming.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** It could be argued that homework affects wellbeing.",
            commonErrors: [
              "Choosing (c) — 'obviously everyone agrees' is neither formal nor balanced.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes a one-sided argument: 'Phones should be banned in school because they distract students.' Convert it into the opening of a balanced discussion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discussion opening",
                statement:
                  "Frame the issue and introduce viewpoints fairly before judging.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Frame the issue neutrally: phones in school — distraction vs communication/emergency use.",
                working: "\\text{issue}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Introduce both sides: 'Some argue... others claim...' fairly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Remove one-sided language — no 'obviously' or 'clearly'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result opens a discussion, not a verdict.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'The use of phones in school is debated. Supporters argue they aid communication and safety; opponents claim they distract from learning. This discussion weighs both positions.'",
            commonErrors: [
              "Keeping the verdict language — a discussion must suspend judgement until viewpoints are weighed.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A discussion is planned with 1 introduction paragraph, 3 viewpoint paragraphs, 2 weighing paragraphs and 1 conclusion paragraph. How many paragraphs does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Discussion structure",
                statement: "Introduction + viewpoints + weighing + conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 3 + 2 + 1 = 7 paragraphs.",
                working: "1+3+2+1=7",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "7",
            commonErrors: [
              "Answering 6 — forgetting the conclusion paragraph.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The phrase 'On balance...' signals which part of a discussion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The balanced conclusion" },
              { id: "b", text: "The introduction" },
              { id: "c", text: "A viewpoint" },
              { id: "d", text: "A counter-argument" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Conclusion signal",
                statement: "'On balance' announces the weighed judgement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'On balance' follows the weighing of viewpoints — it introduces the conclusion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** The balanced conclusion",
            commonErrors: [
              "Choosing (a) — conclusions come last, introductions first.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why must a discussion represent each viewpoint fairly, even one the writer disagrees with?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Fair representation",
                statement:
                  "Straw-manning a viewpoint undermines the discussion's credibility.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fair representation lets readers judge the viewpoints themselves.",
                working: "\\text{reader judgement}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Distorting a viewpoint is a straw-man fallacy — dishonest argument.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Weighing only works if each side is presented accurately.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fair representation preserves the discussion's integrity: readers can only weigh viewpoints they understand accurately, and distorting an opponent's view is a logical fallacy that destroys credibility.",
            commonErrors: [
              "Saying it's 'polite' — fairness here is an analytical requirement, not etiquette.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Viewpoint A is supported by 3 pieces of evidence; viewpoint B by 2. How many pieces of evidence does the discussion present in total?",
          response: {
            type: "numeric",
            parts: [{ label: "Evidence pieces", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evidence counting",
                statement:
                  "Count each distinct piece of evidence across all viewpoints.",
              },
            ],
            steps: [
              {
                reasoning: "3 + 2 = 5 pieces of evidence.",
                working: "3+2=5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: ["Answering 3 — that counts only viewpoint A."],
          },
        },
        {
          id: "cile-u6-disc-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which viewpoint presentation is weakest?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "'Evidence is mixed, so both claims are summarised fairly.'",
              },
              {
                id: "b",
                text: "'Critics cite distraction; defenders cite emergency contact.'",
              },
              {
                id: "c",
                text: "'Supporters argue phones aid safety; opponents claim they distract — studies conflict.'",
              },
              { id: "d", text: "'Some people are just wrong about phones.'" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fair viewpoints",
                statement:
                  "Viewpoints must be stated with their reasoning, not dismissed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) dismisses without stating the viewpoint or its reasoning — ad hominem style.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** 'Some people are just wrong about phones.'",
            commonErrors: [
              "Choosing (a) — summarising both sides neutrally is good discussion practice.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Write the 'weighing' paragraph of a discussion on whether homework should be banned.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Weighing evidence",
                statement:
                  "Compare the strength of each viewpoint's evidence and explain the judgement.",
              },
            ],
            steps: [
              {
                reasoning: "Summarise each side's strongest evidence fairly.",
                working: "\\text{evidence recap}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Compare credibility and relevance of the evidence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Weigh: moderate homework correlates with achievement; excessive correlates with stress.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Reach a nuanced judgement — reduce and improve, not ban.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Conclusion acknowledges complexity rather than absolute verdict.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Supporters cite studies linking moderate homework to attainment; critics cite evidence of stress and lost family time. The evidence suggests quality and quantity matter more than existence — on balance, homework should be reduced and purposeful rather than banned.'",
            commonErrors: [
              "Declaring one side 'wins' without acknowledging the other's valid points.",
            ],
          },
        },
        {
          id: "cile-u6-disc-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a balanced discussion on an issue of your choice (e.g. school uniforms, homework, phone use).",
          parts: [
            {
              label: "a",
              prompt: "Introduce the issue and explain why it matters.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Present two opposing viewpoints fairly.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Weigh the evidence for each side and judge which is stronger.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a balanced conclusion using 'on balance' and acknowledging remaining complexity.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Discussion writing",
                statement:
                  "Issue → fair viewpoints → evidence weighing → balanced conclusion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Issue framed clearly and neutrally.",
                working: "\\text{issue}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Significance explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two viewpoints presented fairly.",
                working: "\\text{viewpoints}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "No straw-manning or dismissive language.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Evidence for both sides compared.",
                working: "\\text{weighing}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Strength judgement is reasoned.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "'On balance' conclusion acknowledges both sides.",
                working: "\\text{conclusion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Nuance/complexity recognised.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion is convincing and fair.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) neutral issue + significance (b) two fair viewpoints (c) reasoned weighing (d) nuanced 'on balance' conclusion",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear neutral framing.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Biased or vague.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Fair balanced viewpoints.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Straw man or missing side.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Reasoned weighing.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "One-sided verdict.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Nuanced balanced conclusion.",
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
              "In (d) ignoring one side entirely — a discussion conclusion must acknowledge complexity.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u6-evaluating-arguments",
      title: "Evaluating arguments",
      skill:
        "Critically evaluate arguments by identifying fallacies, weak evidence and logical gaps.",
      lesson: {
        sections: [
          {
            heading: "Common fallacies",
            body: "- **Straw man**: misrepresenting the opponent's argument to attack an easy target.\n- **Ad hominem**: attacking the person, not the argument.\n- **False dilemma**: 'either X or catastrophe' — ignoring middle options.\n- **Hasty generalisation**: 'everyone knows...' from limited evidence.\n- **Slippery slope**: 'if X, then inevitably Y... disaster.'",
          },
          {
            heading: "Evaluating evidence",
            body: "Ask:\n\n- Is the evidence relevant to the claim?\n- Is it sufficient — enough to support the conclusion?\n- Is it credible — from reliable sources?\n- Are there alternative explanations?",
          },
          {
            heading: "Logical gaps",
            body: "Arguments fail when the conclusion does not follow from the premises. 'Some schools improved after later starts, therefore all schools should start later' leaps from partial evidence to universal policy — the gap must be identified.",
          },
        ],
        keyFormulas: [
          {
            name: "Evaluation checklist",
            statement:
              "Check for fallacies, evidence relevance/sufficiency/credibility, and logical gaps between premises and conclusion.",
          },
        ],
        workedExample: {
          problem:
            "'Everyone knows homework is pointless. My brother hated it, so it must be useless.' Identify the fallacies.",
          solution:
            "Hasty generalisation ('everyone knows' from one example) and anecdotal evidence (brother's experience is not data). The claim 'pointless' is asserted, not argued.",
        },
      },
      questions: [
        {
          id: "cile-u6-eval-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a fallacy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A type of evidence" },
              {
                id: "b",
                text: "A flaw in reasoning that makes an argument unsound",
              },
              { id: "c", text: "A correct argument" },
              { id: "d", text: "A persuasive technique" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fallacy",
                statement:
                  "A logical flaw — reasoning that seems convincing but is unsound.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fallacies are reasoning errors, not evidence types.",
                working: "\\text{reasoning error}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** A flaw in reasoning that makes an argument unsound",
            commonErrors: [
              "Choosing (d) — techniques can be used well or badly; fallacies are specifically logical errors.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Identify the fallacy in: 'If we allow phones in class, soon students will be watching videos all day and learning nothing.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slippery slope",
                statement:
                  "Arguing that a small step inevitably leads to extreme consequences without evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The argument leaps from 'allow phones' to 'learning nothing' — extreme consequence assumed.",
                working: "\\text{extreme leap}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "No evidence that the intermediate steps must occur — slippery slope.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Slippery slope — it assumes allowing phones inevitably leads to total collapse of learning without evidence for the chain of consequences.",
            commonErrors: [
              "Calling it 'an opinion' — it is a specific logical fallacy.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate this argument: 'My school should ban uniforms because my friend says they are uncomfortable. Also, uniforms are ugly.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Evidence evaluation",
                statement:
                  "Check relevance, sufficiency, credibility and logical connection.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Evidence 1: friend's opinion — anecdotal, not data.",
                working: "\\text{anecdotal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Evidence 2: 'ugly' — subjective aesthetic judgement, not relevant to policy.",
                working: "\\text{irrelevant}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "No logical connection between evidence and conclusion 'should ban'.",
                working: "\\text{no link}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Overall: weak argument — insufficient, irrelevant evidence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Weak argument: the evidence is anecdotal (one friend's opinion) and irrelevant ('ugly' is aesthetic, not policy-relevant). There is no logical link between discomfort/appearance and the need for a ban.",
            commonErrors: [
              "Saying 'the argument is bad' without specifying which evidence fails and why.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are evaluating an argument on a topic of your choice.",
          parts: [
            { label: "a", prompt: "State the argument's thesis.", marks: 2 },
            {
              label: "b",
              prompt:
                "Identify one piece of evidence and evaluate its strength.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Identify any fallacy or logical gap.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Reach a verdict on the argument's overall strength.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Argument evaluation",
                statement:
                  "Thesis → evidence assessment → fallacy identification → verdict.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Thesis accurately identified.",
                working: "\\text{thesis}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Clear statement.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Evidence identified and assessed for relevance/credibility.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Strength or weakness explained.",
                working: "\\text{strength}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Assessment is sound.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Fallacy or gap identified correctly.",
                working: "\\text{fallacy}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Explained clearly.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Verdict justified by analysis.",
                working: "\\text{verdict}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Nuanced — not just 'good' or 'bad'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) thesis identified (b) evidence assessed (c) fallacy/gap identified (d) justified verdict",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Thesis identified.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Evidence assessed thoroughly.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Fallacy identified.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Nuanced verdict.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Absolute.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) giving a verdict without referencing the analysis.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a 'straw man' fallacy?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Misrepresenting an opponent's argument to attack an easy target",
              },
              { id: "b", text: "Assuming the worst will happen" },
              { id: "c", text: "Using weak statistics" },
              { id: "d", text: "Attacking the person, not the argument" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Straw man",
                statement:
                  "Misrepresenting the opponent's view so it is easier to defeat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The attacker builds a weaker version of the real argument and knocks that down.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Misrepresenting an opponent's argument to attack an easy target",
            commonErrors: [
              "Confusing it with ad hominem — straw man distorts the ARGUMENT, ad hominem attacks the PERSON.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between an 'ad hominem' fallacy and a legitimate criticism of a person's credibility.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ad hominem",
                statement:
                  "Ad hominem attacks the person instead of the argument; credibility critique is relevant only if it bears on the claim.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ad hominem: 'ignore her view — she's young' — the person is attacked, the argument ignored.",
                working: "\\text{irrelevant attack}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Legitimate credibility check: only relevant when expertise genuinely bears on the claim (e.g. a doctor on medicine).",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Ad hominem dismisses an argument by attacking the person with irrelevant traits; questioning credibility is legitimate only when the person's authority genuinely relates to the claim.",
            commonErrors: [
              "Saying all attacks on character are fallacies — relevant expertise critique is valid.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An evaluator checks 4 pieces of evidence against 3 criteria: relevance, sufficiency and credibility.",
          response: {
            type: "numeric",
            parts: [
              { label: "Criteria", answer: 3 },
              { label: "Total checks", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evidence evaluation",
                statement:
                  "Each piece of evidence is tested against every criterion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three criteria listed: relevance, sufficiency, credibility.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "4 × 3 = 12 checks in total.",
                working: "4 × 3 = 12",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3 criteria, 12 checks",
            commonErrors: [
              "Answering 4 for total checks — that counts evidence, not evidence×criteria.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is an example of a 'hasty generalisation'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "'My two friends hated the film, so it must be terrible for everyone.'",
              },
              { id: "b", text: "'Box office figures show it was a hit.'" },
              { id: "c", text: "'Some viewers disliked the ending.'" },
              { id: "d", text: "'The film received 9/10 from 200 critics.'" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hasty generalisation",
                statement:
                  "Drawing a universal conclusion from limited or anecdotal evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two friends' opinions cannot support a claim about everyone.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** 'My two friends hated the film, so it must be terrible for everyone.'",
            commonErrors: [
              "Choosing (d) — 'some viewers' is a limited, accurate claim, not a generalisation.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify the fallacy in this argument and explain why it fails: 'If we allow phones in exams, soon students won't learn anything, grades will collapse, and universities will shut down.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slippery slope",
                statement:
                  "Each step to catastrophe is asserted, not evidenced.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Name the fallacy: slippery slope — a chain of inevitable disasters.",
                working: "\\text{slippery slope}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain the gap: no evidence that phones → no learning → collapse.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each link assumes the worst without justification.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Verdict: the conclusion is possible but unproven — leaps exceed evidence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Slippery slope: the argument asserts an inevitable chain (phones → no learning → collapse → shutdown) without evidence for any link; each step is possible but unproven.",
            commonErrors: [
              "Calling it 'scary language' — the flaw is logical, not emotional.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "An argument contains 1 logical fallacy and 2 unsupported claims. How many distinct flaws does the evaluator identify?",
          response: { type: "numeric", parts: [{ label: "Flaws", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting flaws",
                statement: "Each named flaw counts once.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 2 = 3 flaws.",
                working: "1+2=3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Counting only the fallacy — unsupported claims are separate flaws.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a 'false dilemma'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Making a long argument" },
              { id: "b", text: "Using difficult vocabulary" },
              { id: "c", text: "Citing weak evidence" },
              { id: "d", text: "Presenting only two options when more exist" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "False dilemma",
                statement:
                  "'Either X or catastrophe' — ignoring middle options.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The argument pretends only two choices exist when a spectrum does.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Presenting only two options when more exist",
            commonErrors: [
              "Confusing it with slippery slope — false dilemma restricts options; slippery slope escalates consequences.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what a 'logical gap' is in an argument.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Logical gap",
                statement:
                  "The conclusion does not follow from the premises — the reasoning leaps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Premises are the reasons offered; the conclusion is the claim.",
                working: "\\text{premises→conclusion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A gap exists when the conclusion claims more than the premises support.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Example: 'some schools improved' → 'all schools should' leaps from part to whole.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A logical gap is where the conclusion does not follow from the premises — the argument leaps beyond what its evidence supports, e.g. generalising from a few cases to universal policy.",
            commonErrors: [
              "Saying the argument is 'wrong' without locating WHERE the reasoning breaks.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An argument makes 6 claims. The evaluator finds 2 unsupported. How many claims remain adequately supported?",
          response: {
            type: "numeric",
            parts: [{ label: "Supported claims", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supported claims",
                statement: "Total claims minus unsupported claims.",
              },
            ],
            steps: [
              {
                reasoning: "6 - 2 = 4 claims remain supported.",
                working: "6-2=4",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Answering 2 — that counts the unsupported claims, not the supported ones.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the MOST credible evidence for evaluating a claim about exercise and health?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A fitness influencer's opinion" },
              {
                id: "b",
                text: "A large randomised controlled trial published in a medical journal",
              },
              { id: "c", text: "An advertisement for supplements" },
              { id: "d", text: "A single gym member's testimonial" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Credible evidence",
                statement:
                  "Peer-reviewed controlled trials are the gold standard for health claims.",
              },
            ],
            steps: [
              {
                reasoning:
                  "RCTs control variables and are subject to peer review — systematic, replicable evidence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** A large randomised controlled trial published in a medical journal",
            commonErrors: [
              "Choosing (c) — anecdotes are vivid but statistically meaningless.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Evaluate this argument: 'All students are lazy because my brother never does homework. If homework is reduced, students will fail completely and never get jobs.' Identify two fallacies and one logical gap.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Argument evaluation",
                statement:
                  "Identify named fallacies and locate where premises fail to support the conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fallacy 1: hasty generalisation — 'all students' from one brother.",
                working: "\\text{hasty generalisation}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fallacy 2: slippery slope — reduced homework → total failure → no jobs.",
                working: "\\text{slippery slope}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Logical gap: anecdote about homework habits does not support the claim about laziness or employment.",
                working: "\\text{gap}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Evidence is anecdotal — not sufficient or credible for the claims.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Verdict: argument fails on both reasoning and evidence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Hasty generalisation ('all students' from one example), slippery slope (reduced homework → failure → unemployment), and a gap: personal anecdote cannot support universal claims about laziness or employment.",
            commonErrors: [
              "Identifying only one flaw — a thorough evaluation finds all of them.",
            ],
          },
        },
        {
          id: "cile-u6-eval-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are evaluating a short persuasive argument (e.g. a paragraph arguing for or against a school policy).",
          parts: [
            {
              label: "a",
              prompt: "Summarise the argument's claim and its main reasons.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Identify any fallacies used and name them.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Assess the evidence: is it relevant, sufficient and credible?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Give a verdict on the argument's overall strength, referencing your analysis.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluation",
                statement:
                  "Summary → fallacies → evidence quality → verdict grounded in analysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Claim and reasons accurately summarised.",
                working: "\\text{summary}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Summary is complete, not distorted.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Fallacies identified and correctly named.",
                working: "\\text{fallacies}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Named fallacies match the actual errors.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Evidence assessed on relevance, sufficiency, credibility.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Assessment is specific, not vague.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Verdict references the identified flaws.",
                working: "\\text{verdict}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Strength judgement is nuanced.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Verdict is convincing and fair.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) accurate summary (b) named fallacies (c) specific evidence assessment (d) verdict grounded in analysis",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Accurate summary.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Distorted or missing.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correctly named fallacies.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or wrong.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Specific evidence assessment.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Verdict grounded in analysis.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial verdict.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (d) saying 'the argument is bad' without citing the specific flaws found.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u6-discussion-eval-notes",
      title: "Discussion and argument evaluation — revision notes",
      summary:
        "Formal discussion structure, fallacies, and critical evaluation of evidence.",
      sections: [
        {
          heading: "Discussion",
          body: "Issue → fair viewpoints → evidence weighing → balanced conclusion. Formal register, objective tone.",
        },
        {
          heading: "Fallacies",
          body: "Straw man, ad hominem, false dilemma, hasty generalisation, slippery slope — reasoning errors that undermine arguments.",
        },
        {
          heading: "Evaluation",
          body: "Check evidence relevance, sufficiency, credibility. Look for logical gaps between premises and conclusion. Verdict must be justified.",
        },
      ],
    },
  ],
};
