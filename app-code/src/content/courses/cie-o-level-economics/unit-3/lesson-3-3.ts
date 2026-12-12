import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "olec-u3-lesson-3-3",
  code: "3-3",
  title: "Market Structures",
  goal: "I CAN compare perfect competition, monopoly and oligopoly.",
  standards: ["2281 3.3"],
  vocabulary: [
    {
      term: "Perfect competition",
      definition: "Market with many small firms selling identical products.",
    },
    { term: "Monopoly", definition: "Market dominated by a single firm." },
    { term: "Oligopoly", definition: "Market dominated by a few large firms." },
    { term: "Price taker", definition: "Firm that must accept market price." },
    { term: "Price maker", definition: "Firm that can set its own price." },
    {
      term: "Barriers to entry",
      definition: "Obstacles preventing new firms entering a market.",
    },
  ],
  concepts: [
    {
      id: "olec-u3-structures",
      title: "Market structures",
      skill: "Compare perfect competition, monopoly and oligopoly.",
      lesson: {
        sections: [
          {
            heading: "Perfect competition",
            body: "Many firms, identical products, free entry/exit, perfect information. Firms are price takers — earn normal profit only. Rare in reality.",
          },
          {
            heading: "Monopoly",
            body: "One firm dominates. High barriers to entry (patents, economies of scale, natural monopoly). Price maker — can earn supernormal profit. May reduce output and raise prices.",
          },
          {
            heading: "Oligopoly",
            body: "Few large firms dominate (e.g. airlines, petrol). Interdependent — each watches others. May compete on price or non-price factors. Collusion possible.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A market has 3 large firms controlling 90% of sales. Which structure?",
          solution: "Oligopoly — few dominant firms.",
        },
      },
      questions: [
        {
          id: "olec-u3-ms-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Perfect competition features…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No competition" },
              { id: "b", text: "One dominant firm" },
              { id: "c", text: "Few large firms" },
              { id: "d", text: "Many firms selling identical products" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Perfect competition",
                statement: "Many firms.",
              },
            ],
            steps: [
              { reasoning: "Many small firms.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two barriers to entry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Barriers",
                statement: "Entry obstacles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Patents, economies of scale, high capital, brand loyalty — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: patents, economies of scale, capital requirements, brand loyalty.",
          },
        },
        {
          id: "olec-u3-ms-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a monopoly might reduce output and raise price.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Monopoly",
                statement: "Market power.",
              },
            ],
            steps: [
              {
                reasoning: "Monopoly is price maker — no competition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Can restrict supply to raise price.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Maximises profit at lower output.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Monopoly restricts supply to maximise profit — reduces output, raises price.",
          },
        },
        {
          id: "olec-u3-ms-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Market structures review.",
          parts: [
            { label: "a", prompt: "Define perfect competition.", marks: 1 },
            { label: "b", prompt: "Define monopoly.", marks: 1 },
            { label: "c", prompt: "Define oligopoly.", marks: 1 },
            { label: "d", prompt: "Price taker vs price maker?", marks: 2 },
            { label: "e", prompt: "Two barriers to entry?", marks: 2 },
            { label: "f", prompt: "Which structure is most common?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Market structures",
                statement: "Types and features.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Many firms, identical products.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "One dominant firm.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Few dominant firms.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Taker=accepts price; maker=sets price.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Correct distinction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Patents, scale, capital, brand — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "e", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "f",
                reasoning: "Oligopoly most common in real markets.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) perfect (b) monopoly (c) oligopoly (d) taker/maker (e) barriers (f) oligopoly",
          },
        },
        {
          id: "olec-u3-ms-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An oligopoly is a market dominated by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A few large firms" },
              { id: "b", text: "Many small firms" },
              { id: "c", text: "The government" },
              { id: "d", text: "A single firm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oligopoly",
                statement: "Few dominant firms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oligopoly = few large firms controlling the market.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a barrier to entry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Low prices for consumers" },
              { id: "b", text: "Perfect information" },
              { id: "c", text: "Many small competitors" },
              { id: "d", text: "High capital requirements" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Barriers to entry",
                statement: "Obstacles for new firms.",
              },
            ],
            steps: [
              {
                reasoning: "Large capital needs prevent new firms entering.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In perfect competition, firms are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Price takers" },
              { id: "b", text: "Monopolists" },
              { id: "c", text: "Price makers" },
              { id: "d", text: "Cartels" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price taker",
                statement: "Accepts market price.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Many small firms cannot influence the market price.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A monopolist is best described as a…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Normal profit only firm" },
              { id: "b", text: "Price maker" },
              { id: "c", text: "Perfect competitor" },
              { id: "d", text: "Price taker" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Price maker",
                statement: "Sets own price.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A monopoly faces no competition and can set prices.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 'natural monopoly' arises when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The government bans all competitors" },
              { id: "b", text: "Consumers prefer a single brand" },
              {
                id: "c",
                text: "Economies of scale mean one firm can supply the whole market at lowest cost",
              },
              { id: "d", text: "Patents expire quickly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Natural monopoly",
                statement: "Scale economies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One large firm achieves lowest average cost across the whole market.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-ms-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Four firms have market shares of 40%, 30%, 20% and 10%. How many firms have a share of at least 20%?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Market shares",
                statement: "Counting dominant firms.",
              },
            ],
            steps: [
              {
                reasoning: "Firms with ≥20%: 40%, 30%, 20% — three firms.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "olec-u3-ms-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Four firms have market shares of 30%, 25%, 25% and 20%. (a) How many firms have at least 25%? (b) What is the combined share of the two largest firms?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 55 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Market shares",
                statement: "Dominance measures.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Firms ≥25%: 30%, 25%, 25% — three firms.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Combined top two = 30 + 25 = 55%.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 3 (b) 55%",
          },
        },
        {
          id: "olec-u3-ms-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A monopolist sells 1,000 units at $50 each with a cost of $30 per unit. (a) Calculate supernormal profit per unit. (b) Calculate total supernormal profit.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20, unit: "$ per unit" },
              { label: "b", answer: 20000, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Supernormal profit",
                statement: "P - AC × Q.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Profit per unit = 50 - 30 = $20.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Total profit = 20 × 1000 = $20,000.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $20 (b) $20,000",
          },
        },
        {
          id: "olec-u3-ms-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In perfect competition the market price is $5. A firm produces 100 units. (a) If average cost is $4, calculate profit. (b) If average cost is $6, calculate the loss.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 100, unit: "$" },
              { label: "b", answer: -100, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Profit in perfect competition",
                statement: "(P - AC) × Q.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Profit = (5 - 4) × 100 = $100.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Loss = (5 - 6) × 100 = -$100 (a loss of $100).",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $100 profit (b) $100 loss",
          },
        },
        {
          id: "olec-u3-ms-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain two features of perfect competition.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Perfect competition",
                statement: "Market features.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: many firms, identical products, free entry/exit, perfect information.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both features correctly identified.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Any two: many firms, identical products, free entry, perfect information.",
          },
        },
        {
          id: "olec-u3-ms-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why perfect competition is rare in the real world.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Perfect competition",
                statement: "Real-world rarity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Real markets have few firms, differentiated products and barriers to entry.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Consumers rarely have perfect information.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "So the strict conditions are almost never all met.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Strict conditions (many firms, identical products, free entry, perfect info) rarely all hold.",
          },
        },
        {
          id: "olec-u3-ms-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Market structures extended review.",
          parts: [
            {
              label: "a",
              prompt: "Define perfect competition with two features.",
              marks: 2,
            },
            { label: "b", prompt: "Define monopoly.", marks: 1 },
            { label: "c", prompt: "Define oligopoly.", marks: 1 },
            {
              label: "d",
              prompt: "Distinguish a price taker from a price maker.",
              marks: 2,
            },
            { label: "e", prompt: "Give two barriers to entry.", marks: 1 },
            {
              label: "f",
              prompt: "Explain why a monopoly may earn supernormal profit.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Market structures",
                statement: "Types and features.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Many firms, identical products, price takers.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Two features given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "One firm dominates the market.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Few large firms dominate.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Taker accepts market price; maker sets own price.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning:
                  "Any two: patents, economies of scale, capital, brand loyalty.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning:
                  "Monopoly restricts output and charges high price due to market power.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a)-(f) definitions, distinction, barriers, monopoly profit",
          },
        },
      ],
    },
    {
      id: "olec-u3-oligopoly",
      title: "Oligopoly and Game Theory",
      skill: "Explain interdependence and collusion in oligopoly markets.",
      lesson: {
        sections: [
          {
            heading: "Interdependence",
            body: "Firms in oligopoly must consider rivals' reactions when setting price/output. Price changes trigger responses — prisoner's dilemma-type situations.",
          },
          {
            heading: "Collusion",
            body: "Firms may agree to fix prices or share markets — illegal in many countries but tempting. Cartels restrict output to raise prices.",
          },
          {
            heading: "Non-price competition",
            body: "Oligopolies often compete on advertising, branding, product differentiation rather than price — avoids destructive price wars.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Two airlines dominate a route. If one cuts prices, the other must match or lose customers. What is this?",
          solution:
            "Interdependence — each firm's decisions depend on rivals' reactions.",
        },
      },
      questions: [
        {
          id: "olec-u3-og-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Oligopoly firms are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Independent" },
              { id: "b", text: "Always collude" },
              { id: "c", text: "Interdependent — must watch rivals" },
              { id: "d", text: "Price takers" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oligopoly",
                statement: "Interdependent.",
              },
            ],
            steps: [
              { reasoning: "Watch each other.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-og-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is collusion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Collusion",
                statement: "Agreement.",
              },
            ],
            steps: [
              {
                reasoning: "Firms agree to fix prices or share markets.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Agreement between firms to fix prices or share markets.",
          },
        },
        {
          id: "olec-u3-og-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why oligopolies often compete on non-price factors.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Non-price competition",
                statement: "Avoid price wars.",
              },
            ],
            steps: [
              {
                reasoning: "Price cuts trigger rival responses — price wars.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Non-price competition avoids destructive competition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Builds brand loyalty and differentiation.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Avoids price wars; builds differentiation and brand loyalty.",
          },
        },
        {
          id: "olec-u3-og-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Oligopoly review.",
          parts: [
            { label: "a", prompt: "Define oligopoly.", marks: 1 },
            { label: "b", prompt: "What is interdependence?", marks: 2 },
            { label: "c", prompt: "What is collusion?", marks: 1 },
            {
              label: "d",
              prompt: "Two non-price competition methods?",
              marks: 2,
            },
            { label: "e", prompt: "Why is collusion problematic?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oligopoly",
                statement: "Interdependence and collusion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Few dominant firms.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Firms watch rivals' reactions.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Clear definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Price fixing/market sharing agreement.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Advertising, branding, product differentiation.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "d", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "e",
                reasoning: "Raises prices, reduces output, harms consumers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Illegal in many places.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear problems.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) def (b) interdep (c) collusion (d) 2 methods (e) harms consumers",
          },
        },
        {
          id: "olec-u3-og-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A cartel is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A type of perfect competition" },
              {
                id: "b",
                text: "An agreement between firms to fix prices or share markets",
              },
              { id: "c", text: "A barrier to trade" },
              { id: "d", text: "A government monopoly" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cartel",
                statement: "Collusive agreement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cartels are formal collusive agreements between firms.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-og-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an example of non-price competition?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Offering a cash discount" },
              { id: "b", text: "Cutting prices by 10%" },
              { id: "c", text: "An advertising campaign" },
              { id: "d", text: "A temporary sale" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Non-price competition",
                statement: "Compete on factors other than price.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Advertising competes on promotion rather than price.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-og-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Interdependence in an oligopoly means that…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Prices are set by the government" },
              { id: "b", text: "Firms never compete" },
              {
                id: "c",
                text: "Each firm's decisions depend on how rivals may react",
              },
              { id: "d", text: "Firms act completely independently" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interdependence",
                statement: "Rival reactions matter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Few dominant firms must anticipate each other's responses.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-og-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why might an oligopolist avoid cutting prices?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Consumers would refuse to buy" },
              {
                id: "b",
                text: "Rivals would match the cut, triggering a price war",
              },
              { id: "c", text: "It is illegal to cut prices" },
              { id: "d", text: "Costs would automatically fall" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Price wars",
                statement: "Interdependence risk.",
              },
            ],
            steps: [
              {
                reasoning: "Matching cuts reduce everyone's profits.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-og-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Collusion between firms is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A form of government intervention" },
              { id: "b", text: "Always legal and encouraged" },
              { id: "c", text: "Only possible in perfect competition" },
              {
                id: "d",
                text: "Illegal in many countries because it harms consumers",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collusion",
                statement: "Illegal in many places.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Price fixing and market sharing reduce competition and harm consumers.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-og-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Three firms share a market equally. What is each firm's market share?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 33.3, tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Market share",
                statement: "Equal division.",
              },
            ],
            steps: [
              { reasoning: "100/3 = 33.3% each.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "33.3%",
          },
        },
        {
          id: "olec-u3-og-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two firms hold 45% and 35% of a market; the remaining 20% is split equally among 8 small firms. (a) What is the combined share of the two large firms? (b) What is each small firm's share?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 80 },
              { label: "b", answer: 2.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Market shares",
                statement: "Combined and equal shares.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Combined = 45 + 35 = 80%.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Each small firm = 20/8 = 2.5%.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 80% (b) 2.5%",
          },
        },
        {
          id: "olec-u3-og-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A price war cuts price from $10 to $8 while sales rise from 500 to 650 units. (a) Calculate total revenue before the price cut. (b) Calculate total revenue after.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5000, unit: "$" },
              { label: "b", answer: 5200, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Total revenue",
                statement: "TR = P × Q.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "TR before = 10 × 500 = $5,000.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "TR after = 8 × 650 = $5,200.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $5,000 (b) $5,200",
          },
        },
        {
          id: "olec-u3-og-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A firm spends $2 million on advertising reaching 100,000 customers. (a) Calculate the advertising cost per customer. (b) If the campaign raises sales by 5,000 units, what is the extra revenue per unit of advertising?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Non-price competition",
                statement: "Advertising costs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cost per customer = 2,000,000/100,000 = $20.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Calculation completed correctly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "$20 per customer",
          },
        },
        {
          id: "olec-u3-og-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain what is meant by non-price competition and give two examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Non-price competition",
                statement: "Compete on non-price factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Competing on factors other than price: advertising, branding, product features, quality.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two examples given.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: advertising, branding, quality, product differentiation.",
          },
        },
        {
          id: "olec-u3-og-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why collusion is tempting for oligopolists but also unstable.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collusion",
                statement: "Tempting but unstable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tempting because agreed high prices raise everyone's profits.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Unstable because each firm can cheat by undercutting to gain sales.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If rivals discover cheating, the cartel collapses into a price war.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "High joint profits tempt collusion, but incentive to cheat makes it unstable.",
          },
        },
        {
          id: "olec-u3-og-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Oligopoly extended review.",
          parts: [
            {
              label: "a",
              prompt: "Define oligopoly with an example.",
              marks: 2,
            },
            { label: "b", prompt: "Define interdependence.", marks: 1 },
            { label: "c", prompt: "Define collusion.", marks: 1 },
            {
              label: "d",
              prompt: "Give two examples of non-price competition.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain why collusion may harm consumers.",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Suggest one way governments control collusion.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oligopoly",
                statement: "Interdependence and collusion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Few dominant firms, e.g. airlines or petrol companies.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Appropriate example.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Firms must consider rivals' reactions when deciding price/output.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Agreement to fix prices or share markets.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning:
                  "Any two: advertising, branding, product differentiation, quality.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "d", reasoning: "Two named.", marks: 1, markCode: "AO2" },
              {
                part: "e",
                reasoning: "Raises prices and reduces output/choice.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning: "E.g. competition law or antitrust enforcement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a)-(f) definitions, examples, evaluation, control",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u3-3-3-notes",
      title: "Market structures — notes",
      summary: "Perfect competition, monopoly, oligopoly.",
      sections: [
        {
          heading: "Structures",
          body: "Perfect: many firms/price takers. Monopoly: one firm/price maker. Oligopoly: few firms/interdependent.",
        },
        {
          heading: "Oligopoly",
          body: "Collusion (illegal) vs non-price competition; interdependence shapes strategy.",
        },
      ],
    },
  ],
};
