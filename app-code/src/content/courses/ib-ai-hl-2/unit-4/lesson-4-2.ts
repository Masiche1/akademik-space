import type { Lesson } from "../../../types.ts";

export const lesson42: Lesson = {
  id: "aihl-u4-lesson-4-2",
  code: "4-2",
  title: "Spanning Trees and Route Inspection",
  goal: "I CAN find a minimum spanning tree with Kruskal's or Prim's algorithm and solve the Chinese postman problem.",
  standards: ["AHL 3.16"],
  vocabulary: [
    {
      term: "Tree",
      definition:
        "A connected graph with no cycles. A tree on $n$ vertices has exactly $n-1$ edges.",
    },
    {
      term: "Spanning tree",
      definition:
        "A subgraph that is a tree and contains every vertex of the original graph.",
    },
    {
      term: "Minimum spanning tree (MST)",
      definition:
        "A spanning tree of a weighted graph with the least possible total weight.",
    },
    {
      term: "Kruskal's algorithm",
      definition:
        "Sort the edges by weight and add each in turn unless it would form a cycle, until $n-1$ edges are chosen.",
    },
    {
      term: "Prim's algorithm",
      definition:
        "Start at a vertex and repeatedly add the cheapest edge joining the tree to a vertex not yet in it.",
    },
    {
      term: "Chinese postman problem",
      definition:
        "Find the shortest closed route that traverses every edge of a weighted graph at least once.",
    },
    {
      term: "Route inspection",
      definition:
        "Another name for the Chinese postman problem. Repeated edges are chosen to pair up the odd vertices with least total weight.",
    },
  ],
  concepts: [
    {
      id: "aihl-u4-spanning-trees",
      title: "Kruskal's and Prim's algorithms",
      skill:
        "Construct a minimum spanning tree of a weighted graph and state its weight.",
      lesson: {
        sections: [
          {
            heading: "Spanning trees",
            figure: {
              kind: "geometry",
              view: { x: [-4, 5], y: [-4, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 3], label: "$P$" },
                { t: "point", at: [-2.5, 0], label: "$Q$" },
                { t: "point", at: [0.5, 0], label: "$R$" },
                { t: "point", at: [0, -2.5], label: "$S$" },
                { t: "point", at: [3.5, -1.5], label: "$T$" },
                { t: "segment", from: [0, 3], to: [-2.5, 0], label: "6" },
                { t: "segment", from: [0, 3], to: [0.5, 0], label: "4" },
                { t: "segment", from: [-2.5, 0], to: [0.5, 0], label: "3" },
                { t: "segment", from: [-2.5, 0], to: [0, -2.5], label: "7" },
                { t: "segment", from: [0.5, 0], to: [0, -2.5], label: "5" },
                { t: "segment", from: [0.5, 0], to: [3.5, -1.5], label: "8" },
                { t: "segment", from: [0, -2.5], to: [3.5, -1.5], label: "2" },
              ],
              caption:
                "A weighted graph; a spanning tree uses $n-1$ edges with no cycles.",
            },
            body: "A spanning tree connects all $n$ vertices using exactly $n-1$ edges and no cycles. For a weighted graph (for example, cable lengths), the minimum spanning tree gives the cheapest way to connect everything.",
          },
          {
            heading: "Kruskal's algorithm",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                { title: "Sort edges by weight", detail: "cheapest first" },
                {
                  title: "Add edge if no cycle",
                  detail: "reject edges that close a loop",
                },
                {
                  title: "Stop at $n-1$ edges",
                  detail: "all vertices connected",
                },
              ],
              caption: "Kruskal's algorithm builds the MST greedily.",
            },
            body: "List the edges in increasing weight. Take each edge in turn, rejecting it if it would complete a cycle. Stop at $n-1$ edges. Always say which edges were rejected and why.",
          },
          {
            heading: "Prim's algorithm",
            figure: {
              kind: "geometry",
              view: { x: [-4, 5], y: [-4, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 3], label: "$P$" },
                { t: "point", at: [-2.5, 0], label: "$Q$" },
                { t: "point", at: [0.5, 0], label: "$R$" },
                { t: "point", at: [0, -2.5], label: "$S$" },
                { t: "point", at: [3.5, -1.5], label: "$T$" },
                { t: "segment", from: [-2.5, 0], to: [0.5, 0], label: "3" },
                { t: "segment", from: [0, 3], to: [0.5, 0], label: "4" },
                { t: "segment", from: [0.5, 0], to: [0, -2.5], label: "5" },
                { t: "segment", from: [0, -2.5], to: [3.5, -1.5], label: "2" },
                { t: "segment", from: [0, 3], to: [-2.5, 0], dashed: true },
                { t: "segment", from: [-2.5, 0], to: [0, -2.5], dashed: true },
                { t: "segment", from: [0.5, 0], to: [3.5, -1.5], dashed: true },
              ],
              caption:
                "The MST (solid edges) has weight $3+4+5+2=14$; dashed edges are rejected.",
            },
            body: "Pick a start vertex. At each step add the cheapest edge from a vertex in the tree to a vertex outside it. Stop when all vertices are included. Prim and Kruskal give trees of the same minimum weight, although ties may produce different trees.",
          },
        ],
        keyFormulas: [
          {
            name: "Edges in a spanning tree",
            statement: "$n-1$ edges for $n$ vertices",
          },
        ],
        workedExample: {
          problem:
            "Edges: $PQ=6$, $PR=4$, $QR=3$, $QS=7$, $RS=5$, $RT=8$, $ST=2$. Find the MST weight with Kruskal.",
          solution:
            "Order: $ST2$, $QR3$, $PR4$, $RS5$ (all accepted: no cycles), then $PQ6$ is rejected (cycle $P,Q,R$). Four edges join five vertices. Weight $=2+3+4+5=14$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Kruskal's steps",
                columns: ["edge", "weight", "decision"],
                rows: [
                  ["$ST$", "$2$", "accept"],
                  ["$QR$", "$3$", "accept"],
                  ["$PR$", "$4$", "accept"],
                  ["$RS$", "$5$", "accept"],
                  ["$PQ$", "$6$", "reject — cycle $PQR$"],
                ],
              },
            ],
            caption: "MST weight $=2+3+4+5=14$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u4-spanning-trees-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A connected weighted graph has 8 vertices. How many edges are in a minimum spanning tree?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "7" },
              { id: "c", text: "9" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tree",
                statement: "A tree on $n$ vertices has $n-1$ edges.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $n-1$ with $n=8$.",
                working: "8-1=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 7",
            commonErrors: ["Answering 8, which would form a cycle."],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A weighted graph has vertices $P,Q,R,S,T$ and edges with weights: $PQ=6$, $PR=4$, $QR=3$, $QS=7$, $RS=5$, $RT=8$, $ST=2$.\n\\nUse Kruskal's algorithm to find the weight of the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [{ label: "MST weight", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing order of weight, rejecting any that complete a cycle.",
              },
            ],
            steps: [
              {
                reasoning: "Order the edges.",
                working: "ST2,\\ QR3,\\ PR4,\\ RS5,\\ PQ6,\\ QS7,\\ RT8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Accept ST, QR, PR, RS. Reject PQ, which makes a cycle with PR and QR. Four edges are enough.",
                working: "ST,\\ QR,\\ PR,\\ RS",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add the weights.",
                working: "2+3+4+5=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
            commonErrors: [
              "Including PQ and creating a cycle.",
              "Stopping after fewer than 4 edges.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A weighted graph has vertices $A,B,C,D,E,F$ and edges: $AB=4$, $AC=3$, $BC=5$, $BD=6$, $CD=2$, $CE=7$, $DE=5$, $DF=8$, $EF=3$.\n\\nUse Prim's algorithm starting at $A$.\n\n(a) Find the weight of the fourth edge added.\n\n(b) Find the total weight of the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight of fourth edge", answer: 5 },
              { label: "(b) Total weight", answer: 17 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Prim's algorithm",
                statement:
                  "Repeatedly add the cheapest edge joining the tree to a vertex outside it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$ the choices are $AB4$, $AC3$, so add $AC$. Then from $\\{A,C\\}$ add $CD2$. Then add $AB4$.",
                working: "AC3,\\ CD2,\\ AB4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From $\\{A,B,C,D\\}$: $BD6$, $CE7$, $DE5$, $DF8$. The cheapest is $DE5$.",
                working: "DE5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Finally $EF3$ adds $F$ (cheaper than $DF8$).",
                working: "EF3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the five edge weights.",
                working: "3+2+4+5+3=17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 17",
            commonErrors: [
              "Choosing BC5 although B and C are both already in the tree.",
              "Treating Prim like Kruskal and adding disconnected edges.",
            ],
            examinerNote: "Kruskal also gives 17, a useful check.",
          },
        },
        {
          id: "aihl-u4-spanning-trees-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Six villages $A,B,C,D,E,F$ are to be connected by a cable network. The possible cable routes and their lengths in km are: $AB=7$, $AC=9$, $AF=14$, $BC=10$, $BD=15$, $CD=11$, $CF=2$, $DE=6$, $EF=9$.",
          parts: [
            {
              label: "a",
              prompt:
                "Use Kruskal's algorithm to find a minimum spanning tree. List the edges in the order considered and state its total length.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Use Prim's algorithm starting at $A$ to confirm the total length.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The route $CF$ becomes unavailable. Find the length of the new minimum spanning tree.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) MST length (km)", answer: 33 },
              { label: "(b) MST length from Prim (km)", answer: 33 },
              { label: "(c) New MST length (km)", answer: 42 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight unless they form a cycle.",
              },
              {
                kind: "principle",
                name: "Prim's algorithm",
                statement:
                  "Grow a tree by adding the cheapest edge to a new vertex.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sort: $CF2$, $DE6$, $AB7$, $AC9$, $EF9$, $BC10$, $CD11$, $AF14$, $BD15$.",
                working: "CF,\\ DE,\\ AB,\\ AC,\\ EF",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "All five are accepted (no cycles); $BC$, $CD$, $AF$, $BD$ would not be needed.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Sum the lengths.",
                working: "2+6+7+9+9=33",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "From $A$: $AB7$; then $AC9$; then $CF2$.",
                working: "AB7,\\ AC9,\\ CF2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "From $\\{A,B,C,F\\}$: $EF9$ is cheapest to reach $E$ (alternatives $CD11$, $BD15$). Then $DE6$.",
                working: "EF9,\\ DE6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "7+9+2+9+6=33",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Without $CF$ the order is $DE6$, $AB7$, $AC9$, $EF9$, and $BC10$ is rejected (cycle $A,B,C$).",
                working: "DE,\\ AB,\\ AC,\\ EF",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The components $\\{A,B,C\\}$ and $\\{D,E,F\\}$ are joined by the cheapest link $CD11$.",
                working: "CD11",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add.",
                working: "6+7+9+9+11=42",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 33 km (b) 33 km (c) 42 km",
            commonErrors: [
              "Accepting BC10 in part (c), which closes a cycle.",
              "In Prim's algorithm choosing edges not connected to the current tree.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which statement about a spanning tree of a graph with $n$ vertices is NOT true?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is connected" },
              { id: "b", text: "It has exactly $n$ edges" },
              { id: "c", text: "It contains no cycle" },
              { id: "d", text: "It contains every vertex of the graph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tree",
                statement: "A tree on $n$ vertices has $n-1$ edges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A spanning tree has $n-1$ edges; $n$ edges would force a cycle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking a spanning tree must use every edge of the original graph.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "During Kruskal's algorithm, an edge is rejected when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "its weight is larger than the average edge weight",
              },
              { id: "b", text: "adding it would complete a cycle" },
              { id: "c", text: "the tree already has $n$ edges" },
              {
                id: "d",
                text: "it joins two vertices already in different components",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight, rejecting any that would form a cycle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An edge whose endpoints are already connected would close a cycle, so it is skipped.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Rejecting edges that join different components; those are exactly the ones accepted.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A weighted graph has vertices $A,B,C,D$ and edges $AB=3$, $BC=4$, $CD=5$, $DA=6$, $AC=9$.\n\\nFind the weight of the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [{ label: "MST weight", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight unless they form a cycle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Order the edges and accept $AB, BC, CD$; the remaining edges would form cycles or are unneeded.",
                working: "AB3,\\ BC4,\\ CD5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the weights.",
                working: "3+4+5=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
            commonErrors: [
              "Including $DA=6$ or $AC=9$, which would create a cycle or exceed $n-1$ edges.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A weighted graph has vertices $P,Q,R,S,T$ and edges $PQ=5$, $PR=7$, $PS=2$, $QT=4$, $RS=6$, $ST=3$, $RT=8$.\n\\nUse Kruskal's algorithm to find the weight of the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [{ label: "MST weight", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight, rejecting any that complete a cycle, until $n-1$ edges are chosen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sort: $PS2$, $ST3$, $QT4$, $PQ5$, $RS6$, $PR7$, $RT8$.",
                working: "PS,\\ ST,\\ QT,\\ RS",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Accept $PS, ST, QT$; reject $PQ$ (cycle $P,S,T,Q$); accept $RS$.",
                working: "2+3+4+6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Four edges join five vertices; add the weights.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
            commonErrors: [
              "Accepting $PQ=5$ and creating the cycle $P,Q,T,S,P$.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A weighted graph has vertices $A,B,C,D$ and edges $AB=5$, $AC=2$, $AD=7$, $BC=6$, $BD=3$, $CD=4$.\n\\nUse Prim's algorithm starting at $A$.\n\n(a) Write down the weight of the second edge added.\n\n(b) Find the total weight of the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Second edge weight", answer: 4 },
              { label: "(b) Total weight", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Prim's algorithm",
                statement:
                  "Repeatedly add the cheapest edge from the current tree to a vertex outside it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$ add $AC=2$; from $\\{A,C\\}$ the cheapest edge to outside is $CD=4$ (versus $BC6$, $AB5$, $AD7$).",
                working: "AC2,\\ CD4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The second edge added is $CD$.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Finally add $BD=3$ to reach $B$; total $2+4+3=9$.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 9",
            commonErrors: [
              "Choosing $BD=3$ before $CD=4$; at that stage both $B$ and $D$ are outside, but $CD$ connects the tree to $D$ first — check order: from $\\{A,C\\}$, $CD=4$ is cheaper than $BC=6$, so $CD$ is added second.",
            ],
            examinerNote: "Kruskal gives $AC2, BD3, CD4$, also weight 9.",
          },
        },
        {
          id: "aihl-u4-spanning-trees-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A weighted graph has vertices $A,B,C,D,E$ and edges $AB=4$, $BC=5$, $CD=3$, $DE=6$, $EA=7$, $AC=2$, $BD=8$, $CE=9$.",
          parts: [
            {
              label: "a",
              prompt: "List the edges in increasing order of weight.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Use Kruskal's algorithm: state which edges are accepted and which rejected, giving a reason for each rejection.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Write down the weight of the minimum spanning tree.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight, rejecting any that complete a cycle, until $n-1$ edges are chosen.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sort the eight weights.",
                working: "AC2,\\ CD3,\\ AB4,\\ BC5,\\ DE6,\\ EA7,\\ BD8,\\ CE9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Accept $AC$, $CD$, $AB$, $DE$: they connect all five vertices with no cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Reject $BC$ because $B$ and $C$ are already joined via $AB$ and $AC$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Stop after 4 edges; $EA$, $BD$, $CE$ are never needed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add the accepted weights.",
                working: "2+3+4+6=15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the total.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $AC2,CD3,AB4,BC5,DE6,EA7,BD8,CE9$. (b) Accept $AC,CD,AB,DE$; reject $BC$ (cycle). (c) 15",
            commonErrors: [
              "Accepting $BC$ after $AB$ and $AC$, forming triangle $ABC$.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Kruskal's algorithm and Prim's algorithm are applied to the same weighted graph. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Prim's algorithm always gives a smaller weight than Kruskal's",
              },
              {
                id: "b",
                text: "They always produce minimum spanning trees of the same weight, but the trees may differ when there are ties",
              },
              { id: "c", text: "They always produce the same spanning tree" },
              {
                id: "d",
                text: "Only Kruskal's algorithm guarantees a minimum spanning tree",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Prim and Kruskal",
                statement:
                  "Both algorithms produce a minimum spanning tree; ties can produce different trees of equal weight.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both algorithms are correct and give the minimum weight.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Different choices among equal-weight edges can yield different trees.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking the algorithms must give identical trees.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A weighted graph has vertices $P,Q,R,S,T$ and edges $PQ=5$, $PR=7$, $PS=2$, $QT=4$, $RS=6$, $ST=3$, $RT=8$.\n\n(a) Find the weight of the minimum spanning tree.\n\n(b) Find the total weight of all seven edges.\n\n(c) Find the weight of the most expensive edge that is not in the minimum spanning tree.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) MST weight", answer: 15 },
              { label: "(b) Total weight", answer: 35 },
              { label: "(c) Heaviest non-MST edge", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight, rejecting any that complete a cycle.",
              },
            ],
            steps: [
              {
                part: "(a) MST weight",
                reasoning:
                  "Accept $PS2, ST3, QT4, RS6$; reject $PQ5$ (cycle), stop.",
                working: "2+3+4+6=15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Total weight",
                reasoning: "Add all seven weights.",
                working: "5+7+2+4+6+3+8=35",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Heaviest non-MST edge",
                reasoning:
                  "Rejected edges are $PQ5, PR7, RT8$; the largest is $RT8$.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Heaviest non-MST edge",
                reasoning: "State the answer.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 15 (b) 35 (c) 8",
            commonErrors: ["Including a rejected edge in the MST total."],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Six villages $A,B,C,D,E,F$ are to be connected by a cable network. Possible routes and lengths in km: $AB=6$, $AC=9$, $AF=11$, $BC=4$, $BD=10$, $CD=7$, $CF=3$, $DE=5$, $EF=8$.",
          parts: [
            {
              label: "a",
              prompt:
                "Use Kruskal's algorithm to find a minimum spanning tree. List the edges in the order considered and state its total length.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Use Prim's algorithm starting at $A$ to confirm the total length.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The route $CF$ becomes unavailable. Find the length of the new minimum spanning tree.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) MST length (km)", answer: 25 },
              { label: "(b) MST length from Prim (km)", answer: 25 },
              { label: "(c) New MST length (km)", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kruskal's algorithm",
                statement:
                  "Add edges in increasing weight unless they form a cycle.",
              },
              {
                kind: "principle",
                name: "Prim's algorithm",
                statement:
                  "Grow a tree by adding the cheapest edge to a new vertex.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sorted: $CF3$, $BC4$, $DE5$, $AB6$, $CD7$, $EF8$, $AC9$, $BD10$, $AF11$.",
                working: "CF,\\ BC,\\ DE,\\ AB,\\ CD",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "All five accepted edges join the six villages with no cycle; the rest are unneeded.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Sum.",
                working: "3+4+5+6+7=25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "From $A$: $AB6$; then $BC4$; then $CF3$.",
                working: "AB,\\ BC,\\ CF",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "From $\\{A,B,C,F\\}$ the cheapest edge to $\\{D,E\\}$ is $CD7$; then $DE5$.",
                working: "CD,\\ DE",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Total $6+4+3+7+5=25$.",
                working: "25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Without $CF$: accept $BC4$, $DE5$, $AB6$, $EF8$, $CD7$; total $4+5+6+8+7=30$.",
                working: "30",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 25 km (b) 25 km (c) 30 km",
            commonErrors: [
              "In (c) keeping $CF$ or omitting the now-needed $EF8$.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A tree has 15 vertices. How many edges does it have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15" },
              { id: "b", text: "14" },
              { id: "c", text: "7" },
              { id: "d", text: "16" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tree",
                statement: "A tree on $n$ vertices has $n-1$ edges.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $n-1$ with $n=15$.",
                working: "15-1=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 14",
            commonErrors: ["Answering 15, which would create a cycle."],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A tree has 8 vertices. The degrees of its vertices are $3,3,2,2,1,1,1,1$.\n\n(a) Use the handshaking lemma to find the number of edges, and verify that it agrees with the tree property.\n\n(b) Write down the number of leaves (vertices of degree 1).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number of edges", answer: 7 },
              { label: "(b) Number of leaves", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "The sum of the degrees equals $2e$.",
              },
              {
                kind: "property",
                name: "Tree",
                statement: "A tree on $n$ vertices has $n-1$ edges.",
              },
            ],
            steps: [
              {
                part: "(a) Number of edges",
                reasoning: "Sum the degrees.",
                working: "3+3+2+2+1+1+1+1=14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Number of edges",
                reasoning: "Halve; this equals $8-1$, as required for a tree.",
                working: "\\frac{14}{2}=7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b) Number of leaves",
                reasoning: "Count the degree-1 vertices.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 7 (b) 4",
            commonErrors: ["Forgetting to halve the degree sum."],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 9,
          stem: "**Trees and edges.**",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why every tree with at least 2 vertices has a vertex of degree 1 (a leaf).",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use mathematical induction to prove that every tree on $n$ vertices has exactly $n-1$ edges.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "A connected graph $G$ has $n$ vertices and exactly $n-1$ edges. Justify that $G$ is a tree.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tree",
                statement: "A tree is connected and has no cycles.",
              },
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "Prove a base case, assume for $n-1$, and extend to $n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Take a longest path in the tree; its endpoint cannot have any neighbour outside the path, or the path could be extended, so its only neighbour is its predecessor.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Hence the endpoint has degree 1.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Base case $n=1$: a single vertex has 0 edges $=1-1$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Inductive step: assume true for $n-1$. A tree on $n$ vertices has a leaf $v$; removing it leaves a tree on $n-1$ vertices with $n-2$ edges by hypothesis.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Restoring $v$ and its single edge gives $n-1$ edges.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "By induction the result holds for all $n$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Every connected graph contains a spanning tree, which has $n-1$ edges by part (b).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Since $G$ itself has only $n-1$ edges, it must equal that spanning tree (no extra edges remain).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Therefore $G$ is connected with no cycle: a tree.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) explained. (b) proved by induction. (c) $G$ is a tree.",
            commonErrors: [
              "In (b), removing a vertex that is not a leaf, which disconnects the graph.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A tree has 9 vertices with degrees $3,3,2,2,2,1,1,1,1$.\n\n(a) Find the number of edges.\n\n(b) Find the number of vertices of odd degree.\n\n(c) A walker wants a trail that uses every edge exactly once. Does such a trail exist? Answer 1 for yes and 0 for no.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number of edges", answer: 8 },
              { label: "(b) Odd-degree vertices", answer: 6 },
              { label: "(c) Trail exists", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tree",
                statement: "A tree on $n$ vertices has $n-1=8$ edges.",
              },
              {
                kind: "theorem",
                name: "Eulerian trail",
                statement: "Needs exactly two odd-degree vertices.",
              },
            ],
            steps: [
              {
                part: "(a) Number of edges",
                reasoning: "A tree on 9 vertices has $9-1$ edges.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Odd-degree vertices",
                reasoning: "Odd degrees are 3, 3 and the four 1s.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Trail exists",
                reasoning:
                  "Six odd vertices means neither circuit nor trail exists.",
                working: "0",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 8 (b) 6 (c) 0",
            commonErrors: [
              "Verifying with the degree sum: $16=2\\times8$ confirms consistency.",
            ],
          },
        },
        {
          id: "aihl-u4-spanning-trees-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The diagram shows a weighted graph on 5 vertices. Using Kruskal's algorithm, find the weight of the minimum spanning tree and state which edge is rejected.",
          figure: {
            kind: "geometry",
            view: { x: [-4, 5], y: [-4, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 3], label: "$P$" },
              { t: "point", at: [-2.5, 0], label: "$Q$" },
              { t: "point", at: [0.5, 0], label: "$R$" },
              { t: "point", at: [0, -2.5], label: "$S$" },
              { t: "point", at: [3.5, -1.5], label: "$T$" },
              { t: "segment", from: [0, 3], to: [-2.5, 0], label: "6" },
              { t: "segment", from: [0, 3], to: [0.5, 0], label: "4" },
              { t: "segment", from: [-2.5, 0], to: [0.5, 0], label: "3" },
              { t: "segment", from: [-2.5, 0], to: [0, -2.5], label: "7" },
              { t: "segment", from: [0.5, 0], to: [0, -2.5], label: "5" },
              { t: "segment", from: [0.5, 0], to: [3.5, -1.5], label: "8" },
              { t: "segment", from: [0, -2.5], to: [3.5, -1.5], label: "2" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "MST weight", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Kruskal's rule",
                statement:
                  "Accept edges in increasing weight unless they complete a cycle; stop at $n-1$ edges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Order: $ST2$, $QR3$, $PR4$, $RS5$ all accepted; $PQ6$ is rejected because $P,Q,R$ are already connected.",
                working: "2+3+4+5=14",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "MST weight is 14 and edge $PQ$ is rejected.",
                working: "\\text{weight}=14,\\ PQ\\text{ rejected}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14$ (edge $PQ$ rejected)",
            commonErrors: [
              "Accepting $PQ$ and forming a cycle, giving weight 20.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u4-chinese-postman",
      title: "Chinese postman problem",
      skill:
        "Find the shortest closed route that covers every edge, by pairing odd vertices.",
      lesson: {
        sections: [
          {
            heading: "The idea",
            figure: {
              kind: "geometry",
              view: { x: [-3, 3], y: [-1, 5] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 2], label: "$A$" },
                { t: "point", at: [-2, 0], label: "$B$" },
                { t: "point", at: [2, 0], label: "$C$" },
                { t: "point", at: [-2, 4], label: "$D$" },
                { t: "point", at: [2, 4], label: "$E$" },
                { t: "segment", from: [0, 2], to: [-2, 0] },
                { t: "segment", from: [-2, 0], to: [2, 0] },
                { t: "segment", from: [2, 0], to: [0, 2] },
                { t: "segment", from: [0, 2], to: [-2, 4] },
                { t: "segment", from: [-2, 4], to: [2, 4] },
                { t: "segment", from: [2, 4], to: [0, 2] },
              ],
              caption:
                "All vertices even $\\Rightarrow$ an Eulerian circuit exists; the route length is just the total edge weight.",
            },
            body: "A postman must walk along every street at least once and return to the start. If all vertices are even, an Eulerian circuit exists and the answer is simply the total weight of the edges.",
          },
          {
            heading: "Odd vertices",
            figure: {
              kind: "geometry",
              view: { x: [-2, 4], y: [-2, 3] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 0], label: "$A$" },
                { t: "point", at: [2, 0], label: "$B$" },
                { t: "point", at: [2, 2], label: "$C$" },
                { t: "point", at: [0, 2], label: "$D$" },
                { t: "point", at: [-1, -1], label: "$E$" },
                { t: "point", at: [3, -1], label: "$F$" },
                { t: "segment", from: [0, 0], to: [2, 0] },
                { t: "segment", from: [2, 0], to: [2, 2] },
                { t: "segment", from: [2, 2], to: [0, 2] },
                { t: "segment", from: [0, 2], to: [0, 0] },
                { t: "segment", from: [0, 0], to: [-1, -1] },
                { t: "segment", from: [2, 0], to: [3, -1] },
              ],
              caption:
                "Odd vertices $A,B,E,F$ must be paired; repeating the paths between paired vertices makes all degrees even.",
            },
            body: "Otherwise, odd vertices must be paired up, and the shortest path between each pair is repeated. List all pairings, add the shortest-path distances in each, and choose the smallest. With 4 odd vertices there are 3 pairings; with 6 there are 15.",
          },
          {
            heading: "The route length",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Pairing odd vertices",
                  columns: ["pairing", "repeated distance", "total"],
                  rows: [
                    ["$(B,E)$", "$7$", "$27+7=34$"],
                    ["$(B,F)$", "$12$", "$27+12=39$"],
                    ["$(E,F)$", "$9$", "$27+9=36$"],
                  ],
                  strongRows: [0],
                },
              ],
              caption:
                "Route length $=$ total edge weight $+$ least total of repeated paths.",
            },
            body: "The length of the optimal route is $\\text{(total weight of edges)}+\\text{(least total of repeated paths)}$. If there are exactly two odd vertices, the route can start and end at them for a non-closed trail, in which case nothing is repeated.",
          },
        ],
        keyFormulas: [
          {
            name: "Route inspection",
            statement:
              "Length $=$ total edge weight $+$ minimum pairing of odd vertices",
          },
        ],
        workedExample: {
          problem:
            "A network has total edge weight 27 and two odd vertices $B$ and $E$ whose shortest connecting path has length 7. Find the shortest closed route.",
          solution: "Repeat the path of length 7. Route length $=27+7=34$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Chinese postman",
                columns: ["quantity", "value"],
                rows: [
                  ["Total edge weight", "$27$"],
                  ["Shortest path $B$ to $E$", "$7$"],
                  ["Route length", "$27+7=34$"],
                ],
                strongRows: [2],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "aihl-u4-chinese-postman-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A graph has four odd vertices. How many different ways are there to pair them up?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "3" },
              { id: "c", text: "4" },
              { id: "d", text: "2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pairing",
                statement:
                  "Vertices $A,B,C,D$ pair as $AB|CD$, $AC|BD$, $AD|BC$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pair $A$ with one of 3 vertices; the remaining two are then forced.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 3",
            commonErrors: ["Answering 6 by counting ordered pairs."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The total weight of all edges in a network is 41. The only odd vertices are $B$ and $D$, and the shortest path between them has length 6. Find the length of the shortest closed route that traverses every edge.",
          response: {
            type: "numeric",
            parts: [{ label: "Route length", answer: 47 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement: "Repeat the shortest path joining the odd vertices.",
              },
            ],
            steps: [
              {
                reasoning: "Add the repeated path to the total weight.",
                working: "41+6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "47",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "47",
            commonErrors: ["Giving 41, ignoring the repeated path."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A network has total edge weight 52. Its odd vertices are $A,B,C,D$, and the shortest distances between them are: $AB=5$, $AC=8$, $AD=6$, $BC=7$, $BD=9$, $CD=4$.\n\\nFind the length of the shortest closed route that traverses every edge at least once.",
          response: {
            type: "numeric",
            parts: [{ label: "Route length", answer: 61 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Choose the pairing of odd vertices with least total shortest distance.",
              },
            ],
            steps: [
              {
                reasoning: "List the three pairings with totals.",
                working: "AB+CD=9,\\ AC+BD=17,\\ AD+BC=13",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Choose the smallest.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add to the total weight.",
                working: "52+9=61",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "61",
            commonErrors: [
              "Choosing a pairing without checking all three, for example taking the single smallest distance CD and then being forced into a poor partner pair.",
              "Omitting one pairing.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Route inspection on complete graphs.** The complete graph $K_n$ has $n$ vertices with every pair joined by an edge. Every edge has weight 1. A postman must find the shortest closed route that traverses every edge at least once.",
          parts: [
            {
              label: "a",
              prompt:
                "For $K_6$, write down the degree of each vertex and state whether an Eulerian circuit exists.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "For $K_4$, find the length of the shortest closed route.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "For $K_6$, find the number of ways of pairing the odd vertices, and the length of the shortest closed route.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Hence show that for even $n$ the shortest closed route in $K_n$ has length $\\dfrac{n^2}{2}$.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Length $=$ total weight $+$ least total of repeated paths joining odd vertices.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement: "Needs every vertex to have even degree.",
              },
              {
                kind: "formula",
                name: "Edges of $K_n$",
                statement: "$\\binom n2=\\dfrac{n(n-1)}{2}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Each vertex is joined to the other five.",
                working: "\\deg=5\\text{ for all six vertices}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "All degrees are odd, so there is no Eulerian circuit.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "$K_4$ has 6 edges and every vertex has degree 3 (odd).",
                working: "\\text{total weight}=6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Pair the four odd vertices. Any two vertices are joined directly by an edge of weight 1, so each pairing costs 2.",
                working: "1+1=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "6+2=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$K_6$ has 15 edges, and pairing six vertices gives $5\\times3\\times1$ ways.",
                working: "\\text{15 edges},\\ 15\\text{ pairings}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each pairing repeats three edges of weight 1, so the least extra is 3.",
                working: "3\\times 1=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add.",
                working: "15+3=18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Total weight of $K_n$.",
                working: "\\frac{n(n-1)}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "All $n$ vertices are odd (degree $n-1$). Each repeated edge fixes at most two odd vertices, so at least $\\frac n2$ repeats are needed.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Because every pair is adjacent with weight 1, a perfect pairing uses exactly $\\frac n2$ edges, so the minimum extra is $\\frac n2$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Combine.",
                working: "\\frac{n(n-1)}{2}+\\frac n2=\\frac{n^2}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) all degrees 5; no. (b) 8. (c) 15 pairings; 18. (d) $n^2/2$.",
            commonErrors: [
              "Counting ordered pairs when finding the number of pairings.",
              "Forgetting that each repeated edge must have weight 1 because the vertices are adjacent.",
            ],
            examinerNote: "Check: $n=4$ gives 8 and $n=6$ gives 18.",
          },
        },
        {
          id: "aihl-u4-chinese-postman-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A network has only vertices of even degree. What is the length of the shortest closed route that traverses every edge?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The total weight of the edges" },
              {
                id: "b",
                text: "The total weight of the edges plus the number of odd vertices",
              },
              { id: "c", text: "Twice the total weight of the edges" },
              {
                id: "d",
                text: "The total weight of the edges plus the smallest edge weight",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement:
                  "All vertices even means an Eulerian circuit exists, so no edge needs repeating.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With no odd vertices nothing is repeated; the route length equals the total edge weight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Adding a repeated path even though none is needed.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A network has six odd vertices. How many different ways are there to pair them up?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "30" },
              { id: "c", text: "15" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pairing",
                statement:
                  "The number of pairings of $2m$ items is $(2m-1)!!$; for 6 vertices it is $5\\times3\\times1=15$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fix one vertex: 5 choices for its partner, then 3, then 1.",
                working: "5\\times3\\times1=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 15",
            commonErrors: ["Counting ordered pairs, giving 30."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The total weight of all edges in a network is 38. The only odd vertices are $X$ and $Y$, and the shortest path between them has length 9. Find the length of the shortest closed route that traverses every edge.",
          response: {
            type: "numeric",
            parts: [{ label: "Route length", answer: 47 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement: "Repeat the shortest path joining the odd vertices.",
              },
            ],
            steps: [
              {
                reasoning: "Add the repeated path to the total weight.",
                working: "38+9=47",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the route length.",
                working: "47",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "47",
            commonErrors: ["Answering 38, ignoring the repeated path."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A network has total edge weight 45. Its odd vertices are $A,B,C,D$, and the shortest distances between them are: $AB=4$, $AC=9$, $AD=6$, $BC=7$, $BD=11$, $CD=5$.\n\n(a) Find the minimum total distance of a pairing of the odd vertices.\n\n(b) Find the length of the shortest closed route that traverses every edge.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Minimum pairing total", answer: 9 },
              { label: "(b) Route length", answer: 54 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Choose the pairing of odd vertices with least total shortest distance.",
              },
            ],
            steps: [
              {
                part: "(a) Minimum pairing total",
                reasoning: "List the three pairings.",
                working: "AB+CD=9,\\ AC+BD=20,\\ AD+BC=13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Minimum pairing total",
                reasoning: "Choose the smallest.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Route length",
                reasoning: "Add to the total edge weight.",
                working: "45+9=54",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Route length",
                reasoning: "State the answer.",
                working: "54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9 (b) 54",
            commonErrors: ["Choosing $AD+BC=13$ without checking $AB+CD$."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A network has total edge weight 70. Its six odd vertices are $A,B,C,D,E,F$. Every pair of odd vertices is joined by a path; the relevant shortest distances are: $AB=2$, $CD=4$, $EF=3$, and every other pair of odd vertices is at distance at least 10.\n\n(a) Find the minimum total distance of a pairing of the odd vertices.\n\n(b) Find the length of the shortest closed route that traverses every edge.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Minimum pairing total", answer: 9 },
              { label: "(b) Route length", answer: 79 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Choose the pairing of odd vertices with least total shortest distance.",
              },
            ],
            steps: [
              {
                part: "(a) Minimum pairing total",
                reasoning:
                  "The pairing $AB, CD, EF$ costs $2+4+3=9$; any other pairing keeps at most one of $AB,CD,EF$ and must use at least two pairs at distance $\\ge 10$, costing at least $2+10+10=22$.",
                working: "2+4+3=9",
                marks: 1,
                markCode: "R",
              },
              {
                part: "(a) Minimum pairing total",
                reasoning: "So the minimum is 9.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Route length",
                reasoning: "Add to the total edge weight.",
                working: "70+9=79",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Route length",
                reasoning: "State the answer.",
                working: "79",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9 (b) 79",
            commonErrors: [
              "Assuming a pairing must pair 'nearby' vertices without checking alternatives.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In the Chinese postman problem, when two odd vertices are paired, the cost assigned to that pair is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the weight of the direct edge between them" },
              { id: "b", text: "the average degree of the two vertices" },
              { id: "c", text: "the weight of the shortest path between them" },
              {
                id: "d",
                text: "the sum of all edges incident to both vertices",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "The path between paired odd vertices is repeated, and the cheapest repetition uses the shortest path.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The repeated route between a pair must be a path in the graph; the cheapest is the shortest path, which need not be a single edge.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Hence the pair cost is the shortest-path distance.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Using the direct edge weight when a shorter indirect path exists.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A network has total edge weight 33. Its odd vertices are $A,B,C,D$, with shortest distances $AB=5$, $AC=7$, $AD=4$, $BC=6$, $BD=9$, $CD=3$.",
          parts: [
            {
              label: "a",
              prompt:
                "List the three possible pairings of the odd vertices with their total distances.",
              marks: 3,
            },
            { label: "b", prompt: "State which pairing is chosen.", marks: 1 },
            {
              label: "c",
              prompt: "Find the length of the shortest closed route.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Length $=$ total edge weight $+$ least total of repeated paths pairing the odd vertices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pairing 1: $AB$ and $CD$.",
                working: "5+3=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pairing 2: $AC$ and $BD$.",
                working: "7+9=16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pairing 3: $AD$ and $BC$.",
                working: "4+6=10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "The smallest total is 8.",
                working: "AB+CD",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add the repeated distance to the total weight.",
                working: "33+8=41",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the route length.",
                working: "41",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8, 16, 10. (b) $AB$ and $CD$. (c) 41",
            commonErrors: [
              "Choosing $AD+BC=10$ without comparing all three pairings.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A network has total edge weight 50 and exactly two odd vertices $P$ and $Q$, whose shortest connecting path has length 12.\n\n(a) Find the length of the shortest closed route that traverses every edge at least once.\n\n(b) Find the length of the shortest route that traverses every edge at least once if it is allowed to start and end at different vertices.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Closed route", answer: 62 },
              { label: "(b) Open route", answer: 50 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Closed route repeats the path joining the two odd vertices; an open trail between them repeats nothing.",
              },
            ],
            steps: [
              {
                part: "(a) Closed route",
                reasoning: "Repeat the shortest $P$-$Q$ path once.",
                working: "50+12=62",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Closed route",
                reasoning: "State the length.",
                working: "62",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Open route",
                reasoning:
                  "An open trail from $P$ to $Q$ uses each edge once — an Eulerian trail exists, so nothing is repeated.",
                working: "50",
                marks: 1,
                markCode: "R",
              },
              {
                part: "(b) Open route",
                reasoning: "State the length.",
                working: "50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 62 (b) 50",
            commonErrors: ["Adding the repeated path for the open route too."],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A road network has total edge weight 46. Its four odd vertices are $A,B,C,D$, with shortest distances $AB=4$, $AC=10$, $AD=7$, $BC=6$, $BD=12$, $CD=5$. A planner also wants to know which roads must be repeated.",
          parts: [
            {
              label: "a",
              prompt: "Find the minimum total distance of repeated paths.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find the length of the shortest closed inspection route.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why repeating the paths for the chosen pairing makes every vertex even, and why no cheaper route is possible.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Length $=$ total edge weight $+$ least total of repeated paths pairing the odd vertices.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement:
                  "A graph has an Eulerian circuit exactly when all vertices have even degree.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Pairings: $AB+CD=9$, $AC+BD=22$, $AD+BC=13$; minimum is 9.",
                working: "9",
                marks: 2,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the pairing used.",
                working: "AB\\ \\&\\ CD",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add to the total weight.",
                working: "46+9=55",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the route length.",
                working: "55",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Repeating a path adds one to the degree of each of its two endpoints; pairing all odd vertices makes every degree even.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Any closed route covering all edges must repeat paths pairing the odd vertices, so its extra length is at least the minimum pairing total 9.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Hence 55 is optimal.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 9 (b) 55 (c) explained",
            commonErrors: [
              "Pairing $AC$ and $BD$ because each distance looks moderate, ignoring the cheaper combined pairing.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In a solution to the Chinese postman problem, the edges that must be repeated form...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a Hamiltonian cycle" },
              { id: "b", text: "paths that pair up the odd-degree vertices" },
              { id: "c", text: "the longest path in the graph" },
              { id: "d", text: "a spanning tree of the graph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Repeated edges are chosen so that the odd-degree vertices are paired up.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pairing the odd vertices by repeated shortest paths makes all degrees even, enabling an Eulerian circuit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking the repeated edges form a connected subgraph rather than a pairing.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A network has total edge weight 29. Its odd vertices are $P,Q,R,S$ with shortest distances $PQ=6$, $PR=4$, $PS=8$, $QR=5$, $QS=7$, $RS=3$.\n\n(a) Find the minimum total distance of a pairing of the odd vertices.\n\n(b) Find the length of the shortest closed route.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Minimum pairing total", answer: 9 },
              { label: "(b) Route length", answer: 38 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Choose the pairing with least total shortest distance.",
              },
            ],
            steps: [
              {
                part: "(a) Minimum pairing total",
                reasoning: "Pairings: $PQ+RS=9$, $PR+QS=11$, $PS+QR=13$.",
                working: "9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Minimum pairing total",
                reasoning: "Minimum is 9.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Route length",
                reasoning: "Add to total weight.",
                working: "29+9=38",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9 (b) 38",
            commonErrors: [
              "Choosing $PR+QS=11$ after seeing the single smallest distance $RS=3$.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Why the Chinese postman formula works.** Let $G$ be a connected weighted graph with odd-degree vertices $v_1,\\dots,v_{2m}$.",
          parts: [
            {
              label: "a",
              prompt:
                "State the condition for $G$ to have an Eulerian circuit, and what it means for the route length when it holds.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Explain why a closed route that uses every edge at least once must repeat edges whose endpoints pair up all the odd-degree vertices.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Prove that the number of odd-degree vertices of any graph is even.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Hence argue that the length of the shortest closed route equals the total edge weight plus the minimum total length of paths pairing the odd vertices.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement: "Exists iff every vertex has even degree.",
              },
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "The number of odd-degree vertices is even.",
              },
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Minimum repeated weight pairs up odd vertices via shortest paths.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "All vertices even; then an Eulerian circuit uses each edge once, so route length equals total edge weight.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "In the multigraph formed by repeating edges, every vertex must have even degree for an Eulerian circuit to exist.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Repeating a path toggles the parity of exactly its two endpoints, so the repeated edges must pair up the odd vertices.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "The cheapest way to pair them uses shortest paths.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "The sum of degrees is $2e$, even; odd degrees contribute an odd amount each, so their count must be even.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Hence $2m$ is even and pairing is always possible.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Any valid route gives an Eulerian circuit in the augmented multigraph, so its length is total weight plus repeated weight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The repeated weight is at least the minimum pairing total by (b).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Repeating shortest paths for the best pairing achieves an Eulerian circuit, so the bound is attained.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Therefore the formula gives the optimum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) stated. (b)-(d) argued; formula proved.",
            commonErrors: [
              "Claiming repeated edges must themselves form paths between odd vertices without noting they can share edges.",
            ],
            examinerNote: "Accept informal but correct parity arguments.",
          },
        },
        {
          id: "aihl-u4-chinese-postman-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A network has 8 edges each of weight 3 (total weight 24) and exactly two odd vertices. The shortest path between them uses 2 edges, so its length is 6.\n\\nFind the length of the shortest closed route that traverses every edge at least once.",
          response: {
            type: "numeric",
            parts: [{ label: "Route length", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Route inspection",
                statement:
                  "Add the repeated shortest path to the total weight.",
              },
            ],
            steps: [
              {
                reasoning: "Add the repeated path length to the total weight.",
                working: "24+6=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the route length.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30",
            commonErrors: [
              "Multiplying the total weight by 2 instead of adding one repeated path.",
            ],
          },
        },
        {
          id: "aihl-u4-chinese-postman-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A network has total edge weight 30 and four odd vertices $W,X,Y,Z$. The table shows the three possible pairings with their repeated-path distances. Find the length of the shortest closed route covering every edge.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Pairings of odd vertices",
                columns: ["pairing", "distance 1", "distance 2", "total"],
                rows: [
                  ["$(W,X),(Y,Z)$", "$4$", "$9$", "$13$"],
                  ["$(W,Y),(X,Z)$", "$6$", "$5$", "$11$"],
                  ["$(W,Z),(X,Y)$", "$8$", "$7$", "$15$"],
                ],
                strongRows: [1],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Route length", answer: 41 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Route inspection",
                statement:
                  "Route length $=$ total edge weight $+$ minimum total of repeated paths between paired odd vertices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Choose the smallest pairing total: $(W,Y),(X,Z)$ gives $6+5=11$.",
                working: "\\min=11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the total edge weight: $30+11=41$.",
                working: "30+11=41",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the route length.",
                working: "41",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$41$",
            commonErrors: [
              "Choosing the first pairing rather than the minimum total.",
            ],
          },
        },
      ],
    },
  ],
};
