import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "bus-u6-lesson-6-2",
  code: "6-2",
  title: "Business ethics and corporate social responsibility",
  goal: "I CAN explain business ethics, describe CSR activities and evaluate the arguments for and against ethical business practice.",
  standards: ["Paper 1", "Paper 2", "Topic 6.2"],
  vocabulary: [
    {
      term: "Business ethics",
      definition:
        "The moral principles that guide how a business treats people and society.",
    },
    {
      term: "Corporate social responsibility (CSR)",
      definition:
        "A business's voluntary contribution to social and environmental wellbeing.",
    },
    {
      term: "Stakeholder theory",
      definition:
        "The view that businesses should consider all stakeholders, not just shareholders.",
    },
    {
      term: "Shareholder theory",
      definition:
        "The view that a firm's only duty is to maximise shareholder returns.",
    },
    {
      term: "Ethical sourcing",
      definition: "Buying materials and labour under fair, humane conditions.",
    },
    {
      term: "Greenwashing",
      definition:
        "Exaggerating or faking environmental credentials for marketing benefit.",
    },
    {
      term: "Triple bottom line",
      definition:
        "Measuring success by profit, people and planet — not profit alone.",
    },
  ],
  concepts: [
    {
      id: "bus-u6-ethics",
      title: "Business ethics",
      skill:
        "Explain ethical principles in business and evaluate shareholder vs stakeholder approaches.",
      lesson: {
        sections: [
          {
            heading: "What business ethics means",
            body: "**Business ethics** covers honesty in advertising, fair treatment of workers, safe products, environmental care and honest accounting. Unethical behaviour — fraud, exploitation, pollution — may raise short-term profit but destroys trust, invites legal penalties and damages reputation. Ethical codes and whistle-blowing policies help firms act responsibly.",
          },
          {
            heading: "Shareholder vs stakeholder theory",
            body: "**Shareholder theory** (Milton Friedman) argues a firm's only duty is to maximise shareholder returns within the law. **Stakeholder theory** argues businesses must balance all stakeholders — employees, customers, suppliers, community, environment — because long-term success depends on their support. IB questions frequently ask you to evaluate both views.",
          },
          {
            heading: "Why ethics matter commercially",
            body: "Ethical behaviour builds brand loyalty, attracts investment and motivated staff, and avoids fines and boycotts. Unethical firms risk scandals (e.g. false advertising, supplier exploitation) that destroy value. However, ethical choices often cost money — paying living wages or clean energy is more expensive than the cheap alternative.",
          },
        ],
        keyFormulas: [
          {
            name: "Shareholder theory",
            statement: "Firms exist to maximise shareholder returns",
          },
          {
            name: "Stakeholder theory",
            statement: "Firms must balance all stakeholder interests",
          },
          { name: "Triple bottom line", statement: "Profit + People + Planet" },
        ],
        workedExample: {
          problem:
            "A clothing brand discovers its supplier uses child labour but switching suppliers would raise costs 20%. Analyse the ethical dilemma.",
          solution:
            "Shareholder view: continue for profit. Stakeholder/ethical view: child labour is unacceptable — reputational and legal risk plus moral duty outweigh the cost. Most modern firms would switch or enforce standards.",
        },
      },
      questions: [
        {
          id: "bus-u6-eth-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The view that a firm's only duty is to maximise shareholder returns is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shareholder theory" },
              { id: "b", text: "CSR theory" },
              { id: "c", text: "Triple bottom line" },
              { id: "d", text: "Stakeholder theory" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Shareholder theory",
                statement:
                  "A firm's duty is to maximise shareholder returns within the law.",
              },
            ],
            steps: [
              {
                reasoning: "Shareholder returns only = shareholder theory.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Shareholder theory",
            commonErrors: ["Reversing shareholder and stakeholder theories."],
          },
        },
        {
          id: "bus-u6-eth-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Purchasing materials produced under fair labour conditions is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethical sourcing" },
              { id: "b", text: "Outsourcing" },
              { id: "c", text: "Greenwashing" },
              { id: "d", text: "Dumping" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ethical sourcing",
                statement:
                  "Buying materials and labour under fair, humane conditions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fair labour conditions in the supply chain = ethical sourcing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Ethical sourcing",
            commonErrors: ["Confusing with greenwashing — faking credentials."],
          },
        },
        {
          id: "bus-u6-eth-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why 'greenwashing' is dangerous for a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenwashing risk",
                statement:
                  "False environmental claims destroy trust when exposed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exaggerated or false environmental claims mislead customers — unethical advertising.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "When exposed, the firm faces boycotts, fines and damaged reputation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Trust is hard to rebuild — customers remember deception.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: greenwashing converts a marketing gain into a long-term liability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exposure leads to fines, boycotts and lasting reputational damage.",
            commonErrors: ["Treating greenwashing as harmless marketing."],
          },
        },
        {
          id: "bus-u6-eth-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A fast-fashion chain is accused of using suppliers that pollute rivers and pay below-minimum wages.",
          parts: [
            {
              label: "a",
              prompt: "Identify two ethical issues in this scenario.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how stakeholder theory would judge the firm's responsibilities.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the firm should switch to ethical suppliers despite higher costs.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ethical supply chains",
                statement:
                  "Businesses are responsible for conditions in their supply chains.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Environmental pollution of rivers; exploitation of workers via below-minimum wages.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Two distinct ethical issues identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Stakeholder theory holds the firm responsible to workers, community and environment, not just shareholders.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Pollution harms the community; low wages exploit workers — both are stakeholder harms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Ignoring them damages long-term reputation and may invite regulation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For: ethics, reputation, legal safety. Against: higher costs, price competition.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — most examiners expect a switch or reform given reputational risk.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Pollution, labour exploitation. (b) Firm owes duties to workers and community. (c) Switch — reputational and legal risk outweigh cost.",
            commonErrors: ["Considering only shareholder returns."],
          },
        },
        {
          id: "bus-u6-eth-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Treating customers honestly and paying workers fair wages are examples of applying:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cost-benefit analysis" },
              { id: "b", text: "Market segmentation" },
              { id: "c", text: "Franchising" },
              { id: "d", text: "Business ethics" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Business ethics",
                statement:
                  "The moral principles guiding how a business treats people and society.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Honesty and fair treatment are moral principles in business conduct — ethics.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Business ethics",
            commonErrors: [
              "Confusing ethics with marketing or finance concepts.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A whistle-blowing policy in a company is designed to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reduce the number of shareholders" },
              { id: "b", text: "Reward employees for meeting sales targets" },
              { id: "c", text: "Cut costs in the supply chain" },
              {
                id: "d",
                text: "Encourage staff to report unethical behaviour safely",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Whistle-blowing",
                statement:
                  "Protected reporting channels help firms detect and stop unethical conduct.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Whistle-blowing lets employees expose wrongdoing without fear of punishment.",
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
              "**(d)** Encourage staff to report unethical behaviour safely",
            commonErrors: [
              "Thinking whistle-blowing is about rewarding performance.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a stakeholder but not a shareholder?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A majority owner" },
              { id: "b", text: "A company director" },
              { id: "c", text: "An employee" },
              { id: "d", text: "An institutional investor" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stakeholder",
                statement:
                  "Anyone affected by or able to affect the business — employees, customers, suppliers, community.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Employees are affected by the firm but do not own shares — a stakeholder only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** An employee",
            commonErrors: ["Assuming all decision-makers are shareholders."],
          },
        },
        {
          id: "bus-u6-eth-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "According to shareholder theory, a firm's social responsibility is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To balance the interests of all stakeholders" },
              { id: "b", text: "To minimise its environmental impact" },
              {
                id: "c",
                text: "To maximise shareholder returns within the law",
              },
              { id: "d", text: "To solve social problems directly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Shareholder theory",
                statement:
                  "A firm's only duty is to maximise shareholder returns within the law.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shareholder theory limits duty to profit maximisation subject to legal compliance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** To maximise shareholder returns within the law",
            commonErrors: [
              "Confusing shareholder theory with stakeholder theory.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A key commercial risk of unethical business behaviour is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Guaranteed higher long-term profits" },
              { id: "b", text: "Reduced competition in the market" },
              {
                id: "c",
                text: "Reputational damage, fines and loss of customer trust",
              },
              { id: "d", text: "Lower production costs" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cost of unethical conduct",
                statement:
                  "Unethical behaviour destroys trust, invites penalties and damages the brand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fraud, exploitation and pollution risk boycotts, fines and lasting reputational harm.",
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
              "**(c)** Reputational damage, fines and loss of customer trust",
            commonErrors: [
              "Assuming unethical shortcuts are commercially safe.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The 'triple bottom line' measures business performance in terms of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profit, people and planet" },
              { id: "b", text: "Quality, speed and price" },
              { id: "c", text: "Sales, costs and revenue" },
              { id: "d", text: "Debt, equity and assets" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Triple bottom line",
                statement:
                  "Performance measured by economic, social and environmental results — profit, people, planet.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The triple bottom line adds social and environmental performance to profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Profit, people and planet",
            commonErrors: ["Reducing it to financial performance only."],
          },
        },
        {
          id: "bus-u6-eth-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Switching to ethical suppliers raises a firm's annual costs by 12%. If current annual costs are $250,000, calculate the additional annual cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Additional cost", answer: 30000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of a value",
                statement: "Part = percentage / 100 x total",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage formula.",
                working: "12 / 100 x 250000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the additional cost.",
                working: "0.12 x 250000 = 30000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "30000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30000$",
            commonErrors: ["Using 12 instead of 0.12, giving 3,000,000."],
          },
        },
        {
          id: "bus-u6-eth-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain one way in which ethical behaviour can benefit a business commercially.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Commercial value of ethics",
                statement:
                  "Ethics builds trust, which translates into loyalty, investment and lower risk.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ethical firms build brand reputation and customer loyalty.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethics attracts motivated staff and investors.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ethical compliance avoids fines, boycotts and legal costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: ethics can lower risk and raise long-term revenue.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "E.g. reputation and loyalty raise sales; avoiding fines and boycotts protects profits.",
            commonErrors: [
              "Claiming ethics only costs money with no commercial return.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain the main difference between shareholder theory and stakeholder theory.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Shareholder theory",
                statement:
                  "Firms exist to maximise shareholder returns within the law.",
              },
              {
                kind: "definition",
                name: "Stakeholder theory",
                statement:
                  "Firms must balance the interests of all stakeholders.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shareholder theory (Friedman) says the firm's only duty is to owners.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Stakeholder theory says the firm owes duties to employees, customers, suppliers, community and environment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The difference is who the firm is responsible to — owners only or everyone affected.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Shareholder view is narrower; stakeholder view is broader but harder to measure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: the debate is about the scope of corporate responsibility.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Shareholder theory serves owners only; stakeholder theory balances all affected groups.",
            commonErrors: ["Presenting the two theories as identical."],
          },
        },
        {
          id: "bus-u6-eth-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A bank is fined after it is found to have mis-sold financial products to elderly customers.",
          parts: [
            {
              label: "a",
              prompt: "Identify two ethical issues in this scenario.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how stakeholder theory would view the bank's responsibilities.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the bank's profits justify its behaviour.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ethical conduct",
                statement:
                  "Businesses must treat all stakeholders fairly, not just pursue profit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Mis-selling unsuitable products to vulnerable customers is dishonest.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A second distinct issue, e.g. exploiting elderly customers' lack of financial knowledge.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Stakeholder theory holds the bank responsible to customers, not just shareholders.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Elderly customers were harmed — financial losses and broken trust.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Such conduct also damages the bank's reputation and invites regulation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For shareholders: short-term sales rose. Against: fines and reputational damage are larger long-term costs.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: profits do not justify harming vulnerable customers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Dishonest sales, exploiting vulnerable customers. (b) Bank owes fair treatment to customers. (c) Profits do not justify the harm.",
            commonErrors: [
              "Considering only the bank's profit and ignoring customer harm.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A smartphone manufacturer discovers that cobalt in its batteries may come from mines using child labour.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why this is an ethical issue for the manufacturer.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe two ways the firm could respond responsibly.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the extra cost of responsible sourcing is justified.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Supply chain ethics",
                statement:
                  "Firms are responsible for conditions in their supply chains.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Profiting from child labour is exploitation regardless of where it occurs in the chain.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Consumers and regulators hold brands accountable for supplier conduct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Audit suppliers and demand certified conflict-free cobalt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Switch to alternative suppliers or recycled materials.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Publicly commit to ethical sourcing standards and report progress.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Extra cost reduces margins and may raise prices.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "But reputational, legal and boycott risks of exposure are far costlier.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: the cost is justified — ethics and long-term profit align here.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Exploitation in the supply chain is the firm's ethical responsibility. (b) Audit, switch suppliers, commit publicly. (c) Cost justified by risk avoided.",
            commonErrors: [
              "Claiming the firm is not responsible for supplier conduct.",
            ],
          },
        },
        {
          id: "bus-u6-eth-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Evaluate the view that 'business ethics and profit always conflict'.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ethics-profit link",
                statement:
                  "Ethical conduct can raise or lower short-term profit but often protects long-term value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "They can conflict: ethical choices often cost more (fair wages, clean energy).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But ethics can also raise profit via loyalty, reputation and motivated staff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Unethical shortcuts risk fines, boycotts and lost trust — profit-eroding in the long run.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "The relationship depends on the specific choice and timeframe.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: conflict is possible but not inevitable — good ethics often supports good business.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Not always — ethics can cost short-term profit but often protects or grows long-term value.",
            commonErrors: [
              "Arguing one extreme — either always conflict or never conflict.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u6-csr",
      title: "Corporate social responsibility",
      skill:
        "Describe CSR activities and evaluate the arguments for and against CSR.",
      lesson: {
        sections: [
          {
            heading: "What CSR involves",
            body: "**CSR** is voluntary action beyond legal requirements: reducing carbon emissions, ethical sourcing, community investment, fair pay, charitable donations, sustainable packaging. It ranges from **philanthropy** (donations) through **ethical responsibility** (fair practices) to **legal responsibility** (obeying laws). The **triple bottom line** measures profit, people and planet.",
          },
          {
            heading: "Arguments for CSR",
            body: "CSR builds brand reputation and customer loyalty; attracts investors and motivated staff; reduces regulatory risk; and benefits society. Consumers increasingly reward responsible firms. Long-term, ethical firms may outperform as trust becomes a competitive advantage.",
          },
          {
            heading: "Arguments against CSR",
            body: "Critics argue CSR diverts resources from profit maximisation; costs raise prices; and firms lack the expertise to solve social problems. Milton Friedman's view: CSR is only justified if it ultimately benefits shareholders. The debate centres on whether ethics and profit conflict or reinforce each other.",
          },
        ],
        keyFormulas: [
          {
            name: "CSR spectrum",
            statement:
              "Philanthropy → ethical responsibility → legal compliance",
          },
          {
            name: "Triple bottom line",
            statement: "Economic + Social + Environmental performance",
          },
        ],
        workedExample: {
          problem:
            "A coffee chain switches to fair-trade beans, raising prices 10%. Give one argument for and one against this CSR decision.",
          solution:
            "For: ethical sourcing builds reputation and customer loyalty. Against: higher costs may lose price-sensitive customers to cheaper rivals.",
        },
      },
      questions: [
        {
          id: "bus-u6-csr-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Voluntary business actions benefiting society and the environment beyond legal requirements describe:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Franchising" },
              { id: "b", text: "Outsourcing" },
              { id: "c", text: "Market segmentation" },
              { id: "d", text: "Corporate social responsibility" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CSR",
                statement:
                  "Voluntary contribution to social and environmental wellbeing.",
              },
            ],
            steps: [
              {
                reasoning: "Voluntary social/environmental action = CSR.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Corporate social responsibility",
            commonErrors: [
              "Confusing CSR with legal compliance — CSR is voluntary.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Give one example of a CSR activity and one benefit it could bring the business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CSR activities",
                statement:
                  "Environmental programs, ethical sourcing, community investment, fair pay.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid CSR activity: e.g. reducing packaging waste, fair-trade sourcing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Linked benefit: improved reputation, customer loyalty or staff morale.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both parts clearly connected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "E.g. sustainable packaging → better reputation and customer loyalty.",
            commonErrors: [
              "Describing an activity without linking a business benefit.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain Milton Friedman's argument against corporate social responsibility.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friedman critique",
                statement:
                  "CSR diverts resources from shareholders; managers should maximise returns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Managers are agents of shareholders — spending on CSR reduces dividends.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Social problems are government's job, not business's.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher costs may make the firm less competitive.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: Friedman saw CSR as a misuse of shareholders' money.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "CSR spends shareholders' money on social goals managers were not hired to pursue.",
            commonErrors: [
              "Misrepresenting Friedman — he did not oppose lawful, profitable ethics.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A profitable electronics firm is considering a $2 million community solar project that will not directly increase sales.",
          parts: [
            {
              label: "a",
              prompt: "Explain what CSR means in this context.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give two arguments for and two against proceeding with the project.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the project is good business as well as good ethics.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CSR evaluation",
                statement:
                  "Weigh reputational and stakeholder benefits against opportunity cost.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Voluntary environmental/community investment beyond legal duty.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Benefits society while building the firm's responsible image.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "For: reputation, staff morale, community goodwill, regulatory goodwill.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Against: $2m could fund R&D or dividends; no direct sales link.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both sides of the argument presented.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "If reputation/retention gains exceed costs, it is good business; otherwise it is philanthropy.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Balanced evaluation of business vs ethical value.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Voluntary social/environmental spending. (b) Reputation vs cost. (c) Good business only if benefits exceed $2m opportunity cost.",
            commonErrors: ["Assuming CSR always helps or always hurts profit."],
          },
        },
        {
          id: "bus-u6-csr-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A company donating money to local charities is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Corporate social responsibility" },
              { id: "b", text: "Outsourcing" },
              { id: "c", text: "Dumping" },
              { id: "d", text: "Market research" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CSR",
                statement:
                  "Voluntary contribution to social and environmental wellbeing beyond legal requirements.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Charitable giving is voluntary social contribution — CSR (philanthropy).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Corporate social responsibility",
            commonErrors: ["Confusing CSR with mandatory legal compliance."],
          },
        },
        {
          id: "bus-u6-csr-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is NOT an example of corporate social responsibility?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reducing packaging waste" },
              {
                id: "b",
                text: "Raising prices simply to maximise short-term profit",
              },
              { id: "c", text: "Investing in local community projects" },
              { id: "d", text: "Paying suppliers fair prices" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CSR",
                statement:
                  "Voluntary action benefiting society and the environment beyond profit motives.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Options a, b and d benefit stakeholders or the environment; price-gouging for profit does not.",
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
              "**(b)** Raising prices simply to maximise short-term profit",
            commonErrors: ["Assuming any profitable action counts as CSR."],
          },
        },
        {
          id: "bus-u6-csr-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The triple bottom line measures business performance in terms of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profit, people and planet" },
              { id: "b", text: "Debt, equity and assets" },
              { id: "c", text: "Revenue, costs and profit" },
              { id: "d", text: "Sales, marketing and distribution" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Triple bottom line",
                statement:
                  "Economic, social and environmental performance — profit, people, planet.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The triple bottom line adds social and environmental results to financial profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Profit, people and planet",
            commonErrors: ["Confusing it with standard financial reporting."],
          },
        },
        {
          id: "bus-u6-csr-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "CSR differs from legal compliance because CSR is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A government programme" },
              {
                id: "b",
                text: "Voluntary action beyond what the law requires",
              },
              { id: "c", text: "Only concerned with profit" },
              { id: "d", text: "Mandatory for all listed companies" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CSR",
                statement:
                  "Voluntary contribution to social and environmental wellbeing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CSR goes beyond legal minimums — it is chosen, not compelled.",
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
              "**(b)** Voluntary action beyond what the law requires",
            commonErrors: ["Confusing CSR with obeying the law."],
          },
        },
        {
          id: "bus-u6-csr-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A common criticism of CSR is that it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only benefits large multinational firms" },
              { id: "b", text: "Always increases short-term profits" },
              {
                id: "c",
                text: "Diverts resources from profit maximisation and shareholders' interests",
              },
              { id: "d", text: "Is required by law in all countries" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Anti-CSR argument",
                statement:
                  "Critics argue CSR spends shareholders' money on goals managers were not hired to pursue.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The Friedman critique: CSR costs reduce dividends and competitiveness.",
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
              "**(c)** Diverts resources from profit maximisation and shareholders' interests",
            commonErrors: ["Presenting the criticism inaccurately."],
          },
        },
        {
          id: "bus-u6-csr-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm spends $400,000 on CSR activities out of an annual profit of $8 million. Calculate CSR spending as a percentage of profit.",
          response: {
            type: "numeric",
            parts: [{ label: "CSR as % of profit", answer: 5, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of a value",
                statement: "Part as % = part / total x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage formula.",
                working: "400000 / 8000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and multiply by 100.",
                working: "0.05 x 100 = 5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5%",
            commonErrors: [
              "Dividing profit by CSR spending instead of the reverse.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A company's CSR budget is $1.2 million and its annual revenue is $40 million. Calculate CSR spending as a percentage of revenue.",
          response: {
            type: "numeric",
            parts: [{ label: "CSR as % of revenue", answer: 3, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of a value",
                statement: "Part as % = part / total x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage formula.",
                working: "1200000 / 40000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide the two figures.",
                working: "1200000 / 40000000 = 0.03",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by 100.",
                working: "0.03 x 100 = 3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3%",
            commonErrors: ["Forgetting to multiply by 100."],
          },
        },
        {
          id: "bus-u6-csr-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two ways in which CSR can benefit a business commercially.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Commercial CSR benefits",
                statement:
                  "CSR builds reputation, loyalty, staff motivation and reduces regulatory risk.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit one: stronger brand reputation attracts customers and investors.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit two: motivated staff and community goodwill improve retention and productivity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CSR can reduce the risk of fines, boycotts and future regulation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: CSR can convert ethical conduct into competitive advantage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "E.g. reputation/loyalty and staff motivation; also lower regulatory and boycott risk.",
            commonErrors: [
              "Listing social benefits without a commercial link.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain the main arguments against corporate social responsibility.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Anti-CSR arguments",
                statement:
                  "CSR diverts resources from shareholders; firms lack expertise for social problems.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Managers are agents of shareholders — CSR spending reduces dividends and may cut competitiveness.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Social problems are better handled by governments through taxation and regulation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CSR costs can raise prices and lose customers to cheaper rivals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Firms may lack the expertise to solve complex social issues effectively.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: critics see CSR as an unfunded mandate on business.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diverts shareholder resources, raises costs, and firms may lack social expertise.",
            commonErrors: [
              "Ignoring the shareholder-principal argument entirely.",
            ],
          },
        },
        {
          id: "bus-u6-csr-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Distinguish between philanthropy and ethical responsibility as forms of CSR.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CSR spectrum",
                statement:
                  "Philanthropy = donations; ethical responsibility = fair day-to-day practices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Philanthropy is voluntary giving — donations to charity or community projects.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is typically one-off and peripheral to core operations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ethical responsibility concerns how the firm operates — fair wages, honest marketing, sustainable sourcing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is embedded in daily business conduct rather than separate donations.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: philanthropy gives away profit; ethical responsibility changes how profit is earned.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Philanthropy = charitable giving; ethical responsibility = fair practices in core operations.",
            commonErrors: ["Treating all CSR as simply donating money."],
          },
        },
        {
          id: "bus-u6-csr-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A coffee chain announces it will become carbon neutral within five years, investing $3 million in renewable energy and reforestation.",
          parts: [
            {
              label: "a",
              prompt: "Explain what is meant by CSR in this context.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give two arguments for and one argument against the investment.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the investment is good business as well as good ethics.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CSR evaluation",
                statement:
                  "Weigh reputational and stakeholder benefits against opportunity cost.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Voluntary environmental investment beyond legal requirements — CSR.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It benefits society and the environment while building the firm's image.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "For: reputation and customer loyalty among ethically conscious consumers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For: lower long-term energy costs and reduced regulatory risk.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Against: $3 million could fund marketing, expansion or dividends instead.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "If reputation, retention and risk-reduction gains exceed the cost, it is good business.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Otherwise it is philanthropy that weakens competitiveness.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement: worthwhile if long-term benefits exceed opportunity cost.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Voluntary environmental investment. (b) Reputation and cost savings vs opportunity cost. (c) Good business if benefits exceed $3m cost.",
            commonErrors: ["Assuming CSR automatically helps or hurts profit."],
          },
        },
        {
          id: "bus-u6-csr-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A sportswear brand faces accusations that workers in its supplier factories endure long hours and unsafe conditions.",
          parts: [
            {
              label: "a",
              prompt: "Identify two CSR issues raised by this scenario.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how ethical sourcing could address these issues.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the brand should pay higher prices to its suppliers.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ethical sourcing",
                statement:
                  "Buying under fair, humane conditions — covering wages, hours and safety.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Exploitation of workers through excessive hours; unsafe working conditions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A second distinct issue, e.g. failure of the brand's duty of care in its supply chain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Ethical sourcing audits and certifies suppliers, enforcing standards for wages, hours and safety.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It links purchasing decisions to worker welfare rather than lowest price.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Higher prices raise costs and may squeeze margins or consumer prices.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "But ignoring exploitation risks boycotts, regulation and lasting reputational damage.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: the brand should pay fair prices — the long-term costs of inaction are greater.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Long hours, unsafe conditions. (b) Audits and certified fair sourcing. (c) Yes — reputational risk outweighs cost.",
            commonErrors: [
              "Treating supplier conditions as outside the brand's responsibility.",
            ],
          },
        },
      ],
    },
  ],
};
