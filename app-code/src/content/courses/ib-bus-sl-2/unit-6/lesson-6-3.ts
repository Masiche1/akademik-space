import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "bus-u6-lesson-6-3",
  code: "6-3",
  title: "Globalisation and international business",
  goal: "I CAN explain globalisation and its drivers, compare entry methods into international markets and evaluate the impacts of global trade.",
  standards: ["Paper 1", "Paper 2", "Topic 6.3"],
  vocabulary: [
    {
      term: "Globalisation",
      definition:
        "The increasing integration of world economies through trade, investment and communication.",
    },
    {
      term: "Multinational corporation (MNC)",
      definition: "A firm operating in more than one country.",
    },
    {
      term: "Exporting",
      definition: "Selling goods produced at home to customers abroad.",
    },
    {
      term: "Licensing",
      definition:
        "Allowing a foreign firm to produce your product in return for royalties.",
    },
    {
      term: "Franchising",
      definition:
        "Granting a foreign firm the right to trade under your brand and system.",
    },
    {
      term: "Joint venture",
      definition:
        "A partnership between a domestic and foreign firm sharing ownership and risk.",
    },
    {
      term: "Foreign direct investment (FDI)",
      definition:
        "Investing directly in foreign operations, e.g. building a factory abroad.",
    },
    {
      term: "Protectionism",
      definition:
        "Government policies restricting free trade, e.g. tariffs and quotas.",
    },
  ],
  concepts: [
    {
      id: "bus-u6-global",
      title: "Globalisation and international entry",
      skill:
        "Explain drivers of globalisation and compare methods of entering international markets.",
      lesson: {
        sections: [
          {
            heading: "What drives globalisation",
            body: "**Globalisation** — the growing integration of world markets — is driven by cheaper transport and communication, trade agreements (WTO, regional blocs), multinational corporations seeking growth, lower production costs abroad, and consumer demand for global brands. It has created vast trade but also inequality and cultural pressures.",
          },
          {
            heading: "Methods of international entry",
            body: "From low to high commitment: **exporting** (sell home-made goods abroad — simple, keeps control, but transport costs and tariffs); **licensing/franchising** (foreign partner produces or trades under your brand — low risk, lower profit); **joint venture** (share ownership and risk); **wholly owned subsidiary/FDI** (full control, highest cost and risk).",
          },
          {
            heading: "Choosing an entry method",
            body: "The choice depends on risk appetite, capital, market knowledge and control needs. Exporting suits testing a market; FDI suits long-term commitment to a major market. Exam questions ask you to recommend a method for a scenario — weigh market size, political risk, cost and desired control.",
          },
        ],
        keyFormulas: [
          {
            name: "Entry methods (low→high risk)",
            statement:
              "Exporting → licensing/franchising → joint venture → FDI",
          },
          {
            name: "Globalisation drivers",
            statement:
              "Transport, communication, trade agreements, MNCs, cost differences",
          },
        ],
        workedExample: {
          problem:
            "A UK coffee brand wants to enter Japan but lacks local knowledge and capital. Recommend an entry method.",
          solution:
            "Franchising or licensing with a Japanese partner: low capital risk, uses local knowledge, and the partner handles distribution — exporting alone would face high transport costs and tariffs.",
        },
      },
      questions: [
        {
          id: "bus-u6-glob-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Allowing a foreign company to produce your product under your brand in return for royalties is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Licensing" },
              { id: "b", text: "Foreign direct investment" },
              { id: "c", text: "Exporting" },
              { id: "d", text: "Dumping" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Licensing",
                statement:
                  "Foreign firm produces your product for royalties — you keep the brand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Brand + royalties for foreign production = licensing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Licensing",
            commonErrors: [
              "Confusing licensing (royalties) with franchising (full business system).",
            ],
          },
        },
        {
          id: "bus-u6-glob-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which factor is a driver of globalisation rather than a barrier?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Trade tariffs" },
              { id: "b", text: "High transport costs" },
              { id: "c", text: "Cheaper international communication" },
              { id: "d", text: "Language barriers" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Globalisation drivers",
                statement:
                  "Cheap transport, communication, trade agreements and MNCs drive integration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Communication technology reduces distance — a driver. Tariffs and transport costs are barriers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Cheaper international communication",
            commonErrors: ["Listing barriers as drivers."],
          },
        },
        {
          id: "bus-u6-glob-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why exporting is often the first step for a firm entering international markets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exporting as entry",
                statement: "Low commitment, tests demand, keeps full control.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exporting requires no foreign investment — minimal capital at risk.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It tests whether foreign customers want the product before committing further.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The firm keeps full control of production and brand.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: low risk makes exporting the natural first step.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Low cost, tests demand, keeps control — minimal risk for market entry.",
            commonErrors: [
              "Ignoring that tariffs and transport costs can make exporting uncompetitive.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A smartphone maker wants to enter the Indian market, which has strict rules on foreign ownership and a price-sensitive population.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why foreign direct investment may be restricted in this market.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Recommend two entry methods suitable for this situation and justify each.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the firm should enter this market at all.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Entry method choice",
                statement: "Match method to regulation, market and risk.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Ownership rules may cap foreign shareholding, limiting FDI options.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Regulation reflects government protection of domestic industry.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Joint venture with an Indian partner — complies with ownership rules, gains local knowledge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Licensing/franchising — avoids ownership limits entirely.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each method justified against regulation and price sensitivity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For: huge market, growing middle class. Against: price competition, regulatory complexity.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — entry worthwhile only with the right low-cost model.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Ownership caps limit FDI. (b) Joint venture or licensing. (c) Attractive but needs low-cost, compliant entry.",
            commonErrors: [
              "Recommending full FDI despite ownership restrictions.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Selling goods produced at home to customers in other countries is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Franchising" },
              { id: "b", text: "Dumping" },
              { id: "c", text: "Importing" },
              { id: "d", text: "Exporting" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exporting",
                statement:
                  "Selling goods produced at home to customers abroad.",
              },
            ],
            steps: [
              {
                reasoning: "Home production sold abroad = exporting.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Exporting",
            commonErrors: [
              "Confusing exporting with importing — direction matters.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Granting a foreign firm the right to run stores using your brand, products and business system is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dumping" },
              { id: "b", text: "Licensing" },
              { id: "c", text: "Franchising" },
              { id: "d", text: "A joint venture" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Franchising",
                statement:
                  "Foreign firm trades under your brand and system for fees.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Brand plus full business system = franchising; licensing covers production only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Franchising",
            commonErrors: [
              "Confusing franchising (whole business system) with licensing (production rights).",
            ],
          },
        },
        {
          id: "bus-u6-glob-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which method of international entry offers the highest level of control over foreign operations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Licensing" },
              { id: "b", text: "Franchising" },
              { id: "c", text: "Exporting" },
              { id: "d", text: "Wholly owned subsidiary via FDI" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Entry methods",
                statement:
                  "Control rises with commitment: exporting < licensing/franchising < joint venture < FDI.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Full ownership gives complete control — but also the highest cost and risk.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Wholly owned subsidiary via FDI",
            commonErrors: [
              "Assuming higher control comes without higher risk and cost.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A joint venture differs from licensing because a joint venture:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only sells finished goods abroad" },
              { id: "b", text: "Gives the foreign firm total control" },
              { id: "c", text: "Involves shared ownership and shared risk" },
              { id: "d", text: "Requires no foreign partner" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Joint venture",
                statement:
                  "A partnership sharing ownership, profits and risk between domestic and foreign firms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Joint ventures share ownership and risk; licensing only grants production rights for royalties.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Involves shared ownership and shared risk",
            commonErrors: [
              "Confusing joint ventures with licensing agreements.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a driver of globalisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Higher tariffs on imports" },
              { id: "b", text: "Rising international transport costs" },
              { id: "c", text: "Stricter immigration controls" },
              {
                id: "d",
                text: "Trade agreements reducing barriers between countries",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Globalisation drivers",
                statement:
                  "Cheap transport, communication, trade agreements and MNCs drive integration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Trade agreements lower barriers — a driver; tariffs and transport costs are barriers.",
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
              "**(d)** Trade agreements reducing barriers between countries",
            commonErrors: [
              "Listing barriers to trade as drivers of globalisation.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A small firm with limited capital wanting to enter a foreign market quickly would most likely choose:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Full foreign direct investment" },
              { id: "b", text: "Acquiring a rival company" },
              { id: "c", text: "Building a wholly owned factory abroad" },
              { id: "d", text: "Exporting through a local distributor" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Entry method choice",
                statement:
                  "Low capital and fast entry favour low-commitment methods like exporting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exporting needs little capital and enters quickly; FDI and acquisitions are costly and slow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Exporting through a local distributor",
            commonErrors: [
              "Choosing high-commitment methods for a low-capital firm.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm earns $15 million from exports out of total revenue of $60 million. Calculate exports as a percentage of revenue.",
          response: {
            type: "numeric",
            parts: [
              { label: "Exports as % of revenue", answer: 25, unit: "%" },
            ],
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
                working: "15000000 / 60000000 x 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and multiply by 100.",
                working: "0.25 x 100 = 25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25%",
            commonErrors: [
              "Using total revenue as the part instead of exports.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "An imported bicycle costs $100 before customs duty. A tariff of 20% is applied. Calculate the tariff amount and the total price paid.",
          response: {
            type: "numeric",
            parts: [
              { label: "Tariff amount", answer: 20, unit: "$" },
              { label: "Total price", answer: 120, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tariff",
                statement:
                  "Tariff = tariff rate x import value; total = value + tariff",
              },
            ],
            steps: [
              {
                reasoning: "Calculate the tariff as 20% of $100.",
                working: "0.20 x 100 = 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the tariff amount.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add the tariff to the import value.",
                working: "100 + 20 = 120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the total price.",
                working: "120",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tariff $20; total price $120",
            commonErrors: [
              "Applying the tariff to the wrong base or forgetting to add it.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a firm might choose franchising rather than exporting to enter a foreign market.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Franchising vs exporting",
                statement:
                  "Franchising uses a local partner's knowledge and distribution; exporting ships goods from home.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Franchising gives access to the partner's local market knowledge and distribution network.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It avoids high international transport costs and tariffs on shipped goods.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The partner shares the risk and adapts the business locally.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: franchising suits rapid expansion with limited capital and knowledge.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Local knowledge, shared risk and no transport/tariff costs — at the price of lower profit share.",
            commonErrors: [
              "Ignoring the profit-sharing and control trade-offs of franchising.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain two benefits of globalisation for a multinational corporation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MNC benefits",
                statement:
                  "Globalisation gives access to larger markets, cheaper inputs and growth beyond home demand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit one: access to billions of new customers in foreign markets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit two: access to cheaper labour, raw materials and production locations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Further benefit: spreading risk across countries reduces dependence on one market.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Economies of scale from global production lower unit costs.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: globalisation multiplies revenue potential and efficiency for MNCs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Larger markets, cheaper inputs, risk spreading and economies of scale.",
            commonErrors: [
              "Listing benefits to countries rather than to the corporation.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A successful UK bakery chain wants to expand into France but has no French language skills or local contacts.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify two challenges the bakery faces when entering the French market.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Recommend one method of entering the French market and justify it.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Evaluate whether the bakery should enter France at all.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Entry method choice",
                statement:
                  "Match the entry method to market knowledge, capital and risk.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Lack of local knowledge — language, culture, consumer preferences.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No distribution network or contacts in France.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Additional challenge, e.g. competition from established French bakeries or transport costs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A suitable method recommended, e.g. franchising or joint venture with a French partner.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Justification: the partner supplies local knowledge, language and distribution the bakery lacks.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Lower risk and capital commitment than building own stores (FDI).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For: proven UK model, large French market. Against: unfamiliar market, strong local competition.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: enter via partnership — the risks are manageable with local help.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Language/culture gap, no local network. (b) Franchising or joint venture for local knowledge. (c) Worth entering with a partner.",
            commonErrors: [
              "Recommending direct exporting despite no local knowledge.",
            ],
          },
        },
        {
          id: "bus-u6-glob-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain two ways in which globalisation can harm the environment or local cultures.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Globalisation costs",
                statement:
                  "Integration can bring pollution, resource depletion and cultural homogenisation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Environmental harm: increased production and shipping raise emissions, waste and resource use.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weakly regulated countries may suffer pollution from foreign factories chasing low costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cultural harm: global brands can displace local traditions, languages and products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Local cultures and ecosystems may be overwhelmed by external influences.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: integration brings benefits but also environmental and cultural costs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pollution/emissions from trade and production; cultural homogenisation displacing local traditions.",
            commonErrors: ["Discussing only economic costs of globalisation."],
          },
        },
      ],
    },
    {
      id: "bus-u6-trade",
      title: "International trade and its impacts",
      skill:
        "Explain free trade vs protectionism and evaluate the impacts of globalisation on businesses and economies.",
      lesson: {
        sections: [
          {
            heading: "Free trade vs protectionism",
            body: "**Free trade** lets goods cross borders without barriers — lower prices, wider choice, efficiency through specialisation. **Protectionism** restricts trade via **tariffs** (taxes on imports), **quotas** (import limits) and **subsidies** to domestic firms. Governments protect jobs and infant industries but pay with higher prices and reduced competition.",
          },
          {
            heading: "Impacts of globalisation",
            body: "Benefits: cheaper goods, larger markets, jobs in export industries, technology transfer. Costs: job losses in uncompetitive domestic industries, environmental damage, exploitation in low-wage countries, cultural homogenisation. **Multinationals** bring investment and jobs to poor countries but may dominate local markets.",
          },
          {
            heading: "Evaluating globalisation",
            body: "Exam questions ask you to weigh benefits against costs for a specific country or business. Consider: does the country have competitive industries? Are workers protected? Does the environment suffer? There is no universal answer — evaluation requires weighing evidence and reaching a reasoned judgement.",
          },
        ],
        keyFormulas: [
          {
            name: "Protectionism tools",
            statement: "Tariffs, quotas, subsidies",
          },
          {
            name: "Globalisation trade-off",
            statement:
              "Cheaper goods + bigger markets vs job losses + exploitation risks",
          },
        ],
        workedExample: {
          problem:
            "A government imposes a tariff on imported steel to protect local jobs. Give one benefit and one cost.",
          solution:
            "Benefit: domestic steel jobs and industry survive. Cost: steel-using industries pay more, raising prices for consumers.",
        },
      },
      questions: [
        {
          id: "bus-u6-trade-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A tax imposed on imported goods is called a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Embargo" },
              { id: "b", text: "Subsidy" },
              { id: "c", text: "Quota" },
              { id: "d", text: "Tariff" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tariff",
                statement:
                  "A tax on imported goods used to protect domestic industry.",
              },
            ],
            steps: [
              {
                reasoning: "Tax on imports = tariff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Tariff",
            commonErrors: [
              "Confusing tariff (tax) with quota (quantity limit).",
            ],
          },
        },
        {
          id: "bus-u6-trade-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A government limits imports of foreign cars to 10,000 per year. This is a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tariff" },
              { id: "b", text: "Free trade agreement" },
              { id: "c", text: "Subsidy" },
              { id: "d", text: "Quota" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Quota",
                statement:
                  "A physical limit on the quantity of imports allowed.",
              },
            ],
            steps: [
              {
                reasoning: "Limiting import quantity is a quota.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Quota",
            commonErrors: ["Confusing quota (quantity) with tariff (tax)."],
          },
        },
        {
          id: "bus-u6-trade-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two benefits of free trade for consumers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free trade benefits",
                statement:
                  "Lower prices, wider choice, efficiency through competition.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Imports increase competition, driving prices down for consumers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Consumers gain access to goods and varieties not produced domestically.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Specialisation lowers production costs, further reducing prices.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: free trade expands choice and lowers prices.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lower prices and wider product choice through competition and specialisation.",
            commonErrors: [
              "Listing benefits to producers rather than consumers.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A developing country opens its borders to foreign multinationals. Unemployment is high and environmental regulations are weak.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain two potential benefits of the MNCs' arrival for this country.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe two risks the country faces from this globalisation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Evaluate whether the country should welcome the MNCs.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "FDI impacts",
                statement:
                  "Jobs and technology vs exploitation and environmental damage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "New jobs in factories and services reduce unemployment.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Technology transfer and skills training raise productivity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Export earnings improve the trade balance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Weak environmental rules → pollution and resource depletion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Low wages/exploitation of workers in poor conditions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For: jobs and growth are urgent. Against: exploitation and pollution need regulation first.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement — welcome with conditions/regulation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Jobs, technology, exports. (b) Pollution, exploitation. (c) Welcome with regulation and conditions.",
            commonErrors: [
              "One-sided evaluation ignoring either benefits or costs.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A government payment to domestic producers to help them compete with imports is a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Quota" },
              { id: "b", text: "Embargo" },
              { id: "c", text: "Tariff" },
              { id: "d", text: "Subsidy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Subsidy",
                statement:
                  "Government financial support to domestic producers — a protectionist tool.",
              },
            ],
            steps: [
              {
                reasoning: "Direct financial support to producers = subsidy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Subsidy",
            commonErrors: [
              "Confusing subsidy (payment to producers) with tariff (tax on imports).",
            ],
          },
        },
        {
          id: "bus-u6-trade-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Free trade allows countries to gain most from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Subsidising all industries equally" },
              { id: "b", text: "Producing every good domestically" },
              { id: "c", text: "Blocking all imports" },
              {
                id: "d",
                text: "Specialisation according to comparative advantage",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Comparative advantage",
                statement:
                  "Countries gain by specialising in what they produce most efficiently.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Free trade rewards specialisation — producing goods at lowest opportunity cost.",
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
              "**(d)** Specialisation according to comparative advantage",
            commonErrors: ["Thinking protectionism creates efficiency."],
          },
        },
        {
          id: "bus-u6-trade-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A quota differs from a tariff because a quota:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Limits the physical quantity of imports allowed",
              },
              { id: "b", text: "Bans all trade with a country" },
              { id: "c", text: "Is a tax on imported goods" },
              { id: "d", text: "Pays money to domestic producers" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Quota",
                statement:
                  "A physical limit on the quantity of imports permitted.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Quota caps quantity; tariff raises price through a tax.",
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
              "**(a)** Limits the physical quantity of imports allowed",
            commonErrors: ["Confusing quota (quantity) with tariff (tax)."],
          },
        },
        {
          id: "bus-u6-trade-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An embargo is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A payment to exporters" },
              { id: "b", text: "A small tax on imports" },
              { id: "c", text: "A limit on import quantities" },
              { id: "d", text: "A complete ban on trade with a country" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Embargo",
                statement:
                  "A complete prohibition of trade with a country — the strictest protectionist measure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An embargo bans trade entirely, unlike tariffs or quotas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** A complete ban on trade with a country",
            commonErrors: ["Confusing embargo with quota."],
          },
        },
        {
          id: "bus-u6-trade-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "One cost of protectionism for consumers is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Faster economic growth" },
              { id: "b", text: "Lower prices and more choice" },
              { id: "c", text: "Guaranteed job growth" },
              { id: "d", text: "Higher prices and reduced product choice" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protectionism costs",
                statement:
                  "Barriers raise prices and reduce the variety of goods available.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tariffs and quotas make imports dearer and scarcer — consumers pay more for less choice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Higher prices and reduced product choice",
            commonErrors: [
              "Listing a benefit of free trade as a cost of protectionism.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A possible benefit of protectionism is that it can:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Encourage specialisation abroad" },
              { id: "b", text: "Lower prices for all consumers" },
              { id: "c", text: "Increase competition for domestic firms" },
              {
                id: "d",
                text: "Protect jobs in declining domestic industries",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protectionism benefits",
                statement:
                  "It shields domestic jobs and infant industries from foreign competition.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tariffs and quotas shield domestic producers and their jobs from cheaper imports.",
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
              "**(d)** Protect jobs in declining domestic industries",
            commonErrors: [
              "Ignoring that protection has real benefits alongside its costs.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A country imports $50 million of goods that face a 10% tariff. Calculate the tariff revenue collected.",
          response: {
            type: "numeric",
            parts: [{ label: "Tariff revenue", answer: 5, unit: "$ million" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tariff revenue",
                statement: "Revenue = tariff rate x value of imports",
              },
            ],
            steps: [
              {
                reasoning: "Apply the tariff formula.",
                working: "0.10 x 50000000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compute the revenue.",
                working: "5000000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer in millions.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5 million",
            commonErrors: ["Using 10 instead of 0.10."],
          },
        },
        {
          id: "bus-u6-trade-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Domestic steel sells for $800 per tonne. Imported steel costs $600 per tonne before a $100 tariff. Calculate the price of imported steel after the tariff and how much cheaper it is than domestic steel.",
          response: {
            type: "numeric",
            parts: [
              { label: "Price after tariff", answer: 700, unit: "$" },
              { label: "Saving vs domestic", answer: 100, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tariff effect",
                statement:
                  "A tariff raises the landed price of imports by the tariff amount.",
              },
            ],
            steps: [
              {
                reasoning: "Add the tariff to the import price.",
                working: "600 + 100 = 700",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the price after tariff.",
                working: "700",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract from the domestic price.",
                working: "800 - 700 = 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the saving.",
                working: "100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$700 per tonne; $100 cheaper than domestic",
            commonErrors: ["Forgetting that the tariff narrows the price gap."],
          },
        },
        {
          id: "bus-u6-trade-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain one benefit of free trade for producers and one cost.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free trade for producers",
                statement:
                  "Export markets bring revenue; import competition pressures uncompetitive firms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Benefit: producers gain access to larger export markets and can specialise.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Benefit: competition and scale can lower costs and improve efficiency.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cost: cheaper imports can undercut domestic producers, costing jobs and market share.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: free trade helps competitive producers but threatens uncompetitive ones.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Benefit: export markets and efficiency; cost: import competition threatening weak producers.",
            commonErrors: ["Describing only consumer effects of free trade."],
          },
        },
        {
          id: "bus-u6-trade-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Explain why governments impose protectionist policies such as tariffs and quotas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reasons for protectionism",
                statement:
                  "Protect jobs, infant industries, strategic sectors and the balance of trade.",
              },
            ],
            steps: [
              {
                reasoning:
                  "To protect domestic jobs in industries threatened by cheaper imports.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "To shield young 'infant' industries until they can compete internationally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "To protect strategically important sectors such as food or defence production.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "To reduce a trade deficit by discouraging imports.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: protectionism buys time and security at the cost of higher prices.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Protect jobs, infant industries, strategic sectors and the trade balance — at the cost of higher prices.",
            commonErrors: [
              "Listing only economic reasons and ignoring social/political motives.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A government removes tariffs on imported rice, which is cheaper than domestically grown rice. Many local rice farmers face falling incomes.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain two effects of removing the tariff on rice consumers.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain two effects on domestic rice farmers.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether removing the tariff was a good decision.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Trade liberalisation",
                statement:
                  "Removing barriers lowers prices for consumers but exposes uncompetitive domestic producers.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Consumers gain access to cheaper imported rice — lower prices.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Greater competition may also widen variety and improve quality.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Lower food costs raise real incomes, especially for poorer households.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Farmers lose sales to cheaper imports — falling incomes and possible job losses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Some farmers may diversify or exit; rural communities can suffer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Long-term, only efficient farms survive — a painful adjustment.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For: cheaper food benefits all consumers. Against: farmer livelihoods and rural decline.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Judgement: good for consumers but needs adjustment support for farmers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Cheaper rice, wider choice, higher real incomes. (b) Falling sales, job losses, rural decline. (c) Good with farmer support.",
            commonErrors: [
              "One-sided evaluation ignoring either consumers or farmers.",
            ],
          },
        },
        {
          id: "bus-u6-trade-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Evaluate the impact of globalisation on employment in a developing country.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Globalisation and jobs",
                statement:
                  "FDI creates jobs in export sectors but can destroy jobs in uncompetitive domestic industries.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Positive: multinational factories and services create new jobs, especially for low-skilled workers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Positive: skills and technology transfer raise worker productivity over time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Negative: cheaper imports can destroy jobs in uncompetitive domestic industries.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Negative: jobs may be low-paid with poor conditions in export zones.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: net effect depends on the country's industries and labour protections — usually positive with regulation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Creates export jobs and skills but destroys uncompetitive jobs; net benefit depends on regulation.",
            commonErrors: [
              "Claiming globalisation always helps or always hurts employment.",
            ],
          },
        },
      ],
    },
  ],
};
