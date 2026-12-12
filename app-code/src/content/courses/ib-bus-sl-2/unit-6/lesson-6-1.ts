import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "bus-u6-lesson-6-1",
  code: "6-1",
  title: "Strategic planning and SWOT analysis",
  goal: "I CAN describe the strategic planning process and use SWOT analysis to evaluate strategic options.",
  standards: ["Paper 1", "Paper 2", "Topic 6.1"],
  vocabulary: [
    {
      term: "Strategy",
      definition:
        "The long-term plan for achieving organisational objectives in a competitive environment.",
    },
    {
      term: "Strategic planning",
      definition:
        "The process of setting objectives, analysing the environment and choosing strategies.",
    },
    {
      term: "Vision",
      definition: "The long-term aspiration of where the business wants to be.",
    },
    {
      term: "Mission",
      definition: "The business's purpose — what it does and for whom.",
    },
    {
      term: "SWOT analysis",
      definition:
        "A framework assessing Strengths, Weaknesses, Opportunities and Threats.",
    },
    {
      term: "Competitive advantage",
      definition:
        "Something that makes a firm's product more attractive than rivals'.",
    },
    {
      term: "Strategic objectives",
      definition:
        "Specific long-term goals such as market leadership or profitability targets.",
    },
  ],
  concepts: [
    {
      id: "bus-u6-planning",
      title: "Strategic planning process",
      skill:
        "Describe vision, mission, objectives and the steps of strategic planning.",
      lesson: {
        sections: [
          {
            heading: "Vision, mission and objectives",
            body: "**Vision** is the aspirational future ('to be the world's favourite coffee'). **Mission** defines purpose and customers ('to serve great coffee in neighbourhood stores'). **Strategic objectives** are measurable long-term targets (e.g. 20% market share by 2030). Together they give direction before detailed planning begins.",
          },
          {
            heading: "The planning process",
            body: "Strategic planning runs: analyse the environment (internal capabilities and external market) → set objectives → generate and evaluate strategic options → choose a strategy → implement → review and adapt. Analysis must be honest — wishful thinking produces failed strategies.",
          },
          {
            heading: "Strategy in practice",
            body: "Strategies include growth (new markets, products), consolidation, diversification and retrenchment. A good strategy is realistic, uses the firm's strengths and responds to opportunities. The plan must be implemented — strategy without execution is just a document.",
          },
        ],
        keyFormulas: [
          {
            name: "Planning sequence",
            statement:
              "Analyse → objectives → options → choose → implement → review",
          },
          {
            name: "Vision vs mission",
            statement: "Vision = aspiration; Mission = purpose and customers",
          },
        ],
        workedExample: {
          problem:
            "A local bakery wants to become a national brand within 5 years. Identify vision, mission and one strategic objective.",
          solution:
            "Vision: national brand. Mission: bake quality bread for communities. Objective: open 50 stores and reach 10% market share by 2030.",
        },
      },
      questions: [
        {
          id: "bus-u6-strat-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A business's aspirational statement of where it wants to be in the long term is its:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vision" },
              { id: "b", text: "Objective" },
              { id: "c", text: "Strategy" },
              { id: "d", text: "Mission" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vision",
                statement:
                  "The long-term aspiration of where the business wants to be.",
              },
            ],
            steps: [
              {
                reasoning: "Aspiration = vision; mission = purpose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Vision",
            commonErrors: ["Confusing vision (where) with mission (what/why)."],
          },
        },
        {
          id: "bus-u6-strat-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In SWOT analysis, which of the following is an 'Opportunity' rather than a 'Strength'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strong brand loyalty" },
              { id: "b", text: "Efficient production system" },
              { id: "c", text: "Growing demand for organic food" },
              { id: "d", text: "Skilled workforce" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SWOT",
                statement:
                  "Strengths/Weaknesses are internal; Opportunities/Threats are external.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Market demand is external — an opportunity, not an internal strength.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Growing demand for organic food",
            commonErrors: [
              "Misclassifying internal capabilities as external opportunities.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a business should analyse its internal environment before setting strategic objectives.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal analysis",
                statement:
                  "Objectives must be achievable given the firm's resources and capabilities.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal analysis reveals strengths to exploit and weaknesses to fix.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Resources (cash, skills, technology) determine what strategies are feasible.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Objectives set without this check are unrealistic and fail.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: capability analysis grounds strategy in reality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Objectives must match available resources and capabilities to be achievable.",
            commonErrors: ["Setting objectives before analysing capability."],
          },
        },
        {
          id: "bus-u6-strat-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A regional supermarket chain faces competition from discount stores and online grocers.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify two likely strengths and two threats for this business.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain how SWOT analysis would help the business choose a strategy.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Recommend one strategic direction and justify it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT application",
                statement:
                  "Match strengths to opportunities while defending against threats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Strengths: established stores, local knowledge, loyal customers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Threats: discount competition on price, online delivery convenience.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Two of each correctly categorised.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "SWOT shows where strengths meet opportunities and which threats need defence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Strategy follows: build on strengths, address weaknesses, exploit opportunities.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "E.g. develop online delivery using store network, or differentiate on local/fresh products.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Justified by the SWOT analysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Stores/local knowledge vs discount + online threats. (b) Matches strengths to opportunities. (c) Online delivery or differentiation justified.",
            commonErrors: [
              "Listing SWOT items without connecting to a strategy.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A statement describing what a business does and who it serves is its:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "SWOT analysis" },
              { id: "b", text: "Objective" },
              { id: "c", text: "Mission" },
              { id: "d", text: "Vision" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mission",
                statement:
                  "The business's purpose — what it does and for whom.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Purpose and customers define the mission; vision is the aspiration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Mission",
            commonErrors: [
              "Confusing mission (purpose) with vision (aspiration).",
            ],
          },
        },
        {
          id: "bus-u6-strat-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which is the first stage of the strategic planning process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Choosing and implementing a strategy" },
              { id: "b", text: "Setting the annual marketing budget" },
              { id: "c", text: "Reviewing last year's performance" },
              {
                id: "d",
                text: "Analysing the internal and external environment",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Planning sequence",
                statement:
                  "Analyse → objectives → options → choose → implement → review",
              },
            ],
            steps: [
              {
                reasoning:
                  "Analysis of the environment must precede setting objectives and choosing a strategy.",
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
              "**(d)** Analysing the internal and external environment",
            commonErrors: [
              "Putting implementation before analysis — analysis comes first.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a STEEPLE analysis, which of the following is a 'Social' factor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "New government trade agreements" },
              { id: "b", text: "Changes in interest rates" },
              { id: "c", text: "Competitors investing in new technology" },
              {
                id: "d",
                text: "New health and lifestyle trends among consumers",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "STEEPLE — Social",
                statement:
                  "Social factors cover demographics, consumer attitudes, health and lifestyle trends.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Consumer lifestyle trends are social factors; the others are economic, political and technological.",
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
              "**(d)** New health and lifestyle trends among consumers",
            commonErrors: [
              "Confusing social factors with economic or political ones.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a strategic objective rather than a mission statement?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To serve our local community" },
              { id: "b", text: "To be the most trusted brand in the sector" },
              { id: "c", text: "To achieve 15% market share by 2030" },
              { id: "d", text: "To provide quality education for all" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Strategic objective",
                statement:
                  "A measurable long-term target such as a market share or profit goal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only option (b) is measurable and time-bound — the others describe purpose or aspiration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** To achieve 15% market share by 2030",
            commonErrors: [
              "Choosing aspirational statements — objectives must be measurable.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business has annual revenue of $40 million. The total market is worth $200 million. Calculate the business's market share.",
          response: {
            type: "numeric",
            parts: [{ label: "Market share", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Market share",
                statement:
                  "Market share = firm sales / total market sales x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the market share formula.",
                working: "40000000 / 200000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and multiply by 100.",
                working: "0.2 x 100 = 20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer as a percentage.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20%",
            commonErrors: ["Forgetting to multiply by 100, giving 0.2."],
          },
        },
        {
          id: "bus-u6-strat-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm's revenue rises from $25 million to $30 million in one year. Calculate the percentage growth and the absolute increase.",
          response: {
            type: "numeric",
            parts: [
              { label: "Growth rate", answer: 20, unit: "%" },
              { label: "Increase", answer: 5, unit: "$ million" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage growth",
                statement: "Growth % = (new - old) / old x 100",
              },
              {
                kind: "principle",
                name: "Absolute change",
                statement: "Absolute change = new value - old value",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage growth formula.",
                working: "(30000000 - 25000000) / 25000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the growth rate.",
                working: "5 / 25 x 100 = 20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Compute the absolute increase.",
                working: "30000000 - 25000000 = 5000000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the increase in millions.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Growth rate 20%; increase $5 million",
            commonErrors: [
              "Dividing by the new value instead of the original value.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between a vision statement and a mission statement.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vision vs mission",
                statement:
                  "Vision = aspiration of where the business wants to be; mission = purpose and customers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A vision describes the aspirational future state of the business.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A mission defines the business's purpose — what it does and for whom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vision looks forward aspirationally; mission explains present purpose.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: vision is 'where we want to be', mission is 'why we exist'.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Vision is the long-term aspiration; mission is the purpose and target customers.",
            commonErrors: ["Treating the two statements as interchangeable."],
          },
        },
        {
          id: "bus-u6-strat-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain why a business carries out strategic planning.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Purpose of planning",
                statement:
                  "Strategic planning gives direction, coordinates resources and prepares for the future.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It sets clear long-term direction through vision, mission and objectives.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It coordinates resources and effort towards shared goals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It analyses the environment so the firm can exploit opportunities and avoid threats.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It reduces uncertainty and allows better long-term decisions.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: planning turns reactive operating into proactive strategy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Direction, coordination, environmental awareness and reduced uncertainty.",
            commonErrors: [
              "Listing benefits without explaining why planning achieves them.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "FitLife is a regional gym chain that has grown steadily but now faces new competitors and ageing equipment.",
          parts: [
            {
              label: "a",
              prompt:
                "Suggest one suitable vision statement and one measurable strategic objective for FitLife.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain two types of analysis FitLife should carry out before choosing a strategy.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Recommend one strategic direction — growth, consolidation, diversification or retrenchment — and justify it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Strategic planning",
                statement:
                  "Vision and objectives must follow honest analysis of internal and external environments.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A plausible vision statement is given, e.g. 'to be the region's most trusted fitness brand'.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A measurable objective is given, e.g. 'open 10 new clubs by 2030' or 'reach 25% market share'.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both statements are appropriate to FitLife's situation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Internal analysis reveals capabilities and weaknesses such as ageing equipment.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "External analysis (e.g. STEEPLE or competitor analysis) reveals threats and opportunities.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Analysis must precede strategy choice to keep objectives realistic.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A justified strategic direction is recommended, e.g. consolidation via facility upgrades.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "The recommendation links to the analysis — new competitors and old equipment favour investment over expansion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Vision + measurable objective. (b) Internal capability and external environment analysis. (c) Justified strategy linked to analysis.",
            commonErrors: [
              "Recommending a strategy without any supporting analysis.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Evaluate the usefulness of formal strategic planning for a small business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Planning costs vs benefits",
                statement:
                  "Planning gives direction but consumes time and resources small firms may lack.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit: clear direction and objectives help a small firm allocate scarce resources.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit: environmental analysis helps it spot opportunities and threats early.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cost: formal planning takes time and expertise a small firm may not have.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In a fast-changing market, rigid long-term plans can become outdated quickly.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: simplified planning is worthwhile; heavy formal planning may not be.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Planning helps direction and foresight but costs time; a lightweight version suits small firms.",
            commonErrors: [
              "One-sided evaluation ignoring either benefits or costs.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In STEEPLE analysis, which of the following is a 'Legal' factor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rivals launching new products" },
              { id: "b", text: "Changing consumer tastes" },
              { id: "c", text: "Fluctuations in the exchange rate" },
              {
                id: "d",
                text: "New employment legislation affecting working hours",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "STEEPLE — Legal",
                statement:
                  "Legal factors cover laws and regulations affecting the business.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Employment legislation is a legal factor; the others are economic, social and competitive.",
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
              "**(d)** New employment legislation affecting working hours",
            commonErrors: [
              "Confusing legal factors with political or economic ones.",
            ],
          },
        },
        {
          id: "bus-u6-strat-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A coffee shop in a city centre faces rising rents, new competitors and changing customer habits.",
          parts: [
            {
              label: "a",
              prompt:
                "Using the STEEPLE framework, identify two external factors affecting the coffee shop.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain how one of these factors could affect the business.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Recommend one way the business could respond.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "STEEPLE",
                statement:
                  "Social, Technological, Economic, Environmental, Political, Legal, Ethical external factors.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "First external factor correctly identified and categorised, e.g. rising rents (economic).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Second external factor correctly identified and categorised, e.g. changing customer habits (social).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Factors come from different STEEPLE categories.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Impact explained, e.g. higher rents squeeze profit margins or competitors take market share.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Effect linked to the shop's costs, revenue or competitiveness.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A sensible response is recommended, e.g. differentiate on quality or delivery.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "The response is justified by the identified external factors.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Two categorised STEEPLE factors. (b) Explained impact on costs or revenue. (c) Justified response.",
            commonErrors: [
              "Listing factors without categorising them under STEEPLE.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u6-swot",
      title: "SWOT analysis and strategy choice",
      skill:
        "Apply SWOT to generate and evaluate strategic options for a business.",
      lesson: {
        sections: [
          {
            heading: "The four quadrants",
            body: "**Strengths** and **weaknesses** are internal factors — resources, skills, reputation, costs. **Opportunities** and **threats** are external — market growth, new technology, competitors, regulation, economic conditions. SWOT is simple but powerful: it structures analysis before strategy is chosen.",
          },
          {
            heading: "From SWOT to strategy",
            body: "Effective strategies exploit **strengths against opportunities** (SO strategies), use strengths to reduce weaknesses, turn opportunities into strengths, and defend against threats. For example: a firm with strong brand (S) facing growing demand (O) should invest in marketing. A firm with high costs (W) facing price competition (T) must cut costs or differentiate.",
          },
          {
            heading: "Limitations of SWOT",
            body: "SWOT lists factors but does not rank or quantify them — everything looks equal. It can become a brainstorm with no prioritisation. Used well, follow up with evaluation: which factors matter most? Which strategy best fits? Exam answers should show SWOT leading to a justified strategic choice.",
          },
        ],
        keyFormulas: [
          { name: "SWOT quadrants", statement: "S/W internal; O/T external" },
          {
            name: "SO strategy",
            statement: "Use strengths to exploit opportunities",
          },
        ],
        workedExample: {
          problem:
            "A cafe has: S = loyal customers, prime location; W = high costs; O = lunch delivery demand; T = new rival cafe. Suggest one strategy.",
          solution:
            "Exploit S+O: launch a lunch delivery service from the prime location — loyal customers give it a head start while the rival only just opened.",
        },
      },
      questions: [
        {
          id: "bus-u6-swot-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In SWOT analysis, 'high production costs' would be classified as a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strength" },
              { id: "b", text: "Opportunity" },
              { id: "c", text: "Threat" },
              { id: "d", text: "Weakness" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SWOT classification",
                statement:
                  "Internal factors are strengths or weaknesses; external are opportunities or threats.",
              },
            ],
            steps: [
              {
                reasoning: "Costs are internal and negative — a weakness.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Weakness",
            commonErrors: [
              "Classifying costs as threats — threats are external.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A firm's main competitors are cutting prices. In SWOT terms this is best described as a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weakness" },
              { id: "b", text: "Strength" },
              { id: "c", text: "Opportunity" },
              { id: "d", text: "Threat" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Threat",
                statement: "An external factor that could harm the business.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Competitor price cuts are external and harmful — a threat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (d) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Threat",
            commonErrors: [
              "Confusing competitor actions (external) with own costs (internal).",
            ],
          },
        },
        {
          id: "bus-u6-swot-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the main limitation of SWOT analysis as a strategic tool.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT limitation",
                statement:
                  "Lists factors without ranking, weighting or prescribing action.",
              },
            ],
            steps: [
              {
                reasoning:
                  "SWOT identifies factors but does not say which matter most.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It can produce long unprioritised lists with no clear strategy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Factors are static — the environment changes, requiring updates.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: SWOT is a starting point, not a complete strategy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It catalogues factors without prioritising them or choosing a strategy.",
            commonErrors: [
              "Claiming SWOT is useless — it is a useful first step.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A small publisher faces: S = strong editorial team, niche reputation; W = limited marketing budget; O = growing audiobook market; T = big publishers entering the niche.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify which SWOT combination offers the best strategic opportunity.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why the weak marketing budget is a particular problem given the threats.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Recommend a strategy for the publisher and justify it using the SWOT.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT strategy",
                statement:
                  "Exploit strengths against opportunities; address weaknesses exposed by threats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Strengths (editorial, niche reputation) matched with the audiobook opportunity (S+O).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Clearly identified combination.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Big publishers have huge marketing budgets — the publisher cannot outspend them.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Weakness is exposed by the competitive threat.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Launch audiobooks using editorial reputation; partner with platforms instead of big marketing spend.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Leverages niche reputation (S) for the growing market (O) while avoiding budget war (W vs T).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Strategy fully justified by the SWOT analysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) S+O: editorial strength + audiobook opportunity. (b) Cannot outspend big rivals. (c) Audiobook niche via reputation and partnerships.",
            commonErrors: [
              "Recommending a strategy that ignores the marketing weakness.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "'A well-known brand trusted by customers' in SWOT analysis is classified as a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weakness" },
              { id: "b", text: "Strength" },
              { id: "c", text: "Threat" },
              { id: "d", text: "Opportunity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SWOT classification",
                statement:
                  "Strengths and weaknesses are internal; opportunities and threats are external.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Brand reputation is an internal, positive factor — a strength.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Strength",
            commonErrors: [
              "Confusing internal strengths with external opportunities.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an Opportunity rather than a Threat in SWOT analysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "New safety regulations raising costs" },
              { id: "b", text: "A new competitor opening nearby" },
              { id: "c", text: "Growing demand for plant-based products" },
              { id: "d", text: "A recession reducing consumer spending" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Opportunity",
                statement:
                  "A favourable external trend the business could exploit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Growing demand is external and favourable — an opportunity; the others are harmful external factors.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Growing demand for plant-based products",
            commonErrors: [
              "Classifying any external factor as an opportunity regardless of whether it helps the business.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A firm's heavy reliance on a single supplier is best classified in SWOT as a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Opportunity" },
              { id: "b", text: "Weakness" },
              { id: "c", text: "Threat" },
              { id: "d", text: "Strength" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT classification",
                statement:
                  "Internal factors are strengths or weaknesses; the supplier relationship is internal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Over-reliance on one supplier is an internal vulnerability — a weakness.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Weakness",
            commonErrors: [
              "Calling supplier dependence a threat — threats are external to the firm.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An 'SO strategy' derived from a SWOT analysis means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cutting costs to survive a downturn" },
              { id: "b", text: "Selling off weak divisions" },
              { id: "c", text: "Outsourcing to reduce risk" },
              { id: "d", text: "Using strengths to exploit opportunities" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SO strategy",
                statement:
                  "Match internal strengths against external opportunities.",
              },
            ],
            steps: [
              {
                reasoning:
                  "SO = Strengths + Opportunities — deploy strengths where opportunities exist.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Using strengths to exploit opportunities",
            commonErrors: [
              "Confusing SO strategies with defensive (WT) strategies.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The main limitation of SWOT analysis is that it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cannot be used by small firms" },
              { id: "b", text: "Is too expensive to produce" },
              {
                id: "c",
                text: "Lists factors without ranking or prioritising them",
              },
              { id: "d", text: "Only covers external factors" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT limitation",
                statement:
                  "SWOT catalogues factors but does not rank them or prescribe a strategy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Everything appears equal in a SWOT list — no prioritisation or weighting.",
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
              "**(c)** Lists factors without ranking or prioritising them",
            commonErrors: [
              "Claiming SWOT is unusable — it is a useful starting point.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business sells $9 million of products in a market worth $60 million. Calculate its market share.",
          response: {
            type: "numeric",
            parts: [{ label: "Market share", answer: 15, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Market share",
                statement:
                  "Market share = firm sales / total market sales x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the market share formula.",
                working: "9000000 / 60000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and multiply by 100.",
                working: "0.15 x 100 = 15",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer as a percentage.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15%",
            commonErrors: [
              "Dividing the wrong way round — firm sales go on top.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A firm's annual sales rise from $80 million to $100 million. Calculate the percentage increase and the absolute increase.",
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage increase", answer: 25, unit: "%" },
              { label: "Absolute increase", answer: 20, unit: "$ million" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage increase",
                statement: "Increase % = (new - old) / old x 100",
              },
              {
                kind: "principle",
                name: "Absolute change",
                statement: "Absolute change = new value - old value",
              },
            ],
            steps: [
              {
                reasoning: "Apply the percentage increase formula.",
                working: "(100000000 - 80000000) / 80000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the percentage increase.",
                working: "20 / 80 x 100 = 25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Compute the absolute increase.",
                working: "100000000 - 80000000 = 20000000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the increase in millions.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25% increase; $20 million absolute increase",
            commonErrors: [
              "Using $100 million as the denominator instead of $80 million.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A firm invests $600,000 in energy-efficient equipment expected to save $150,000 per year. Calculate the payback period in years.",
          response: {
            type: "numeric",
            parts: [{ label: "Payback period", answer: 4, unit: "years" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback period",
                statement: "Payback = initial cost / annual saving",
              },
            ],
            steps: [
              {
                reasoning: "Recognise payback divides cost by annual saving.",
                working: "600000 / 150000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the figures.",
                working: "600000 / 150000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide to find the period.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer with units.",
                working: "4 years",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 years",
            commonErrors: [
              "Dividing saving by cost instead of cost by saving.",
            ],
          },
        },
        {
          id: "bus-u6-swot-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain how a business can turn one of its weaknesses into a strength.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Turning W into S",
                statement:
                  "Addressing a weakness through investment, training or restructuring can convert it into a strength.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the weakness, e.g. outdated equipment or poor skills.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Take corrective action such as investing in new technology or staff training.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The corrected area becomes a competitive advantage — e.g. lower costs or better service.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: weaknesses are not fixed — they can be developed into strengths.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Invest in fixing the weakness so it becomes a competitive advantage.",
            commonErrors: ["Assuming weaknesses are permanent."],
          },
        },
        {
          id: "bus-u6-swot-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain why a SWOT analysis should be reviewed and updated regularly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dynamic environment",
                statement:
                  "External factors change continuously, so a static SWOT becomes outdated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Opportunities and threats change as markets, technology and regulation evolve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Strengths and weaknesses change as the firm invests or declines.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A stale SWOT can produce strategies aimed at conditions that no longer exist.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Regular review keeps analysis honest and strategy relevant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclusion: SWOT is a living document, not a one-off exercise.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The environment changes, so SWOT must be refreshed to keep strategy relevant.",
            commonErrors: ["Treating SWOT as a permanent document."],
          },
        },
        {
          id: "bus-u6-swot-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An organic bakery has: a strong local reputation and loyal customers (S); high ingredient costs and a limited product range (W); rising demand for plant-based foods and a new supermarket contract opportunity (O); and competition from cheap supermarket own-labels (T).",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the most promising SWOT combination for this bakery.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain why the high ingredient costs are a particular problem given the threats.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Recommend one strategy and justify it using the SWOT analysis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT strategy",
                statement:
                  "Exploit strengths against opportunities; defend weaknesses exposed by threats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The S+O combination: reputation and loyal customers matched with plant-based demand and the supermarket contract.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Explanation: strengths give a head start in exploiting the growing opportunities.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Combination clearly and correctly identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Cheap own-label competition pressures the bakery to hold or cut prices.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "High ingredient costs squeeze margins, making price competition dangerous.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: the weakness is exposed and amplified by the threat.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A justified strategy is recommended, e.g. launch a plant-based range for the contract.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Justification uses the SWOT — S+O exploited while differentiating against own-labels.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) S+O combination. (b) Costs squeeze margins under price competition. (c) Justified strategy exploiting strengths.",
            commonErrors: ["Ignoring how threats amplify weaknesses."],
          },
        },
        {
          id: "bus-u6-swot-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Evaluate the claim that SWOT analysis alone is sufficient for choosing a strategy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SWOT sufficiency",
                statement:
                  "SWOT structures analysis but cannot rank factors or guarantee the right strategy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "SWOT is useful for organising internal and external factors systematically.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It does not rank or quantify factors — every item looks equally important.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It gives a static snapshot; the environment keeps changing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It ignores stakeholder views, resources and implementation feasibility.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Other tools (e.g. Porter's forces, cost-benefit) may be needed for a full evaluation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: SWOT is necessary but not sufficient — it must be followed by evaluation and judgement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "SWOT organises analysis but cannot prioritise or guarantee strategy — further evaluation is needed.",
            commonErrors: [
              "Arguing SWOT is useless rather than merely incomplete.",
            ],
          },
        },
      ],
    },
  ],
};
