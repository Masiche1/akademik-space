import type { Lesson } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../explainer/schema.ts";

// Shared weighted complete graph used in several questions.
const GRAPH_AE =
  "A complete weighted graph has vertices $A,B,C,D,E$. The edge weights are:\n\n- $AB=4$, $AC=7$, $AD=9$, $AE=5$\n- $BC=6$, $BD=8$, $BE=10$\n- $CD=3$, $CE=11$\n- $DE=12$";

/** Small K4 used for section figures and figure-based questions. */
const smallGraphFigure = (): DiagramSpecInput => ({
  kind: "geometry",
  view: { x: [-1, 6], y: [-1.5, 4] },
  grid: false,
  axes: false,
  elements: [
    { t: "segment", from: [0, 0], to: [4, 0] },
    { t: "segment", from: [0, 0], to: [1.5, 3] },
    { t: "segment", from: [0, 0], to: [4.5, 3] },
    { t: "segment", from: [4, 0], to: [1.5, 3] },
    { t: "segment", from: [4, 0], to: [4.5, 3] },
    { t: "segment", from: [1.5, 3], to: [4.5, 3] },
    { t: "label", at: [2, -0.35], text: "$4$" },
    { t: "label", at: [0.6, 1.5], text: "$5$" },
    { t: "label", at: [2.4, 1.5], text: "$7$" },
    { t: "label", at: [2.75, 2.55], text: "$2$" },
    { t: "label", at: [4.25, 1.5], text: "$6$" },
    { t: "label", at: [3, 3.45], text: "$3$" },
    { t: "point", at: [0, 0], label: "A", labelOffset: [-0.4, -0.4] },
    { t: "point", at: [4, 0], label: "B", labelOffset: [0.4, -0.4] },
    { t: "point", at: [1.5, 3], label: "C", labelOffset: [-0.4, 0.4] },
    { t: "point", at: [4.5, 3], label: "D", labelOffset: [0.4, 0.4] },
  ],
  caption:
    "Weighted graph on $A,B,C,D$: $AB=4$, $AC=5$, $AD=7$, $BC=2$, $BD=6$, $CD=3$.",
});

/** The five-vertex graph used in the worked examples. */
const bigGraphFigure = (): DiagramSpecInput => ({
  kind: "geometry",
  view: { x: [-3.2, 3.2], y: [-1.2, 4.2] },
  grid: false,
  axes: false,
  elements: [
    { t: "segment", from: [0, 3.2], to: [2.3, 1.9] },
    { t: "segment", from: [0, 3.2], to: [1.4, 0] },
    { t: "segment", from: [0, 3.2], to: [-1.4, 0] },
    { t: "segment", from: [0, 3.2], to: [-2.3, 1.9] },
    { t: "segment", from: [2.3, 1.9], to: [1.4, 0] },
    { t: "segment", from: [2.3, 1.9], to: [-1.4, 0] },
    { t: "segment", from: [2.3, 1.9], to: [-2.3, 1.9] },
    { t: "segment", from: [1.4, 0], to: [-1.4, 0] },
    { t: "segment", from: [1.4, 0], to: [-2.3, 1.9] },
    { t: "segment", from: [-1.4, 0], to: [-2.3, 1.9] },
    { t: "label", at: [1.15, 2.6], text: "$4$" },
    { t: "label", at: [0.7, 1.6], text: "$7$" },
    { t: "label", at: [-0.7, 1.6], text: "$9$" },
    { t: "label", at: [-1.15, 2.6], text: "$5$" },
    { t: "label", at: [1.85, 0.9], text: "$6$" },
    { t: "label", at: [0.45, 0.9], text: "$8$" },
    { t: "label", at: [0, 2.0], text: "$10$" },
    { t: "label", at: [0, -0.5], text: "$3$" },
    { t: "label", at: [-0.45, 0.9], text: "$11$" },
    { t: "label", at: [-1.85, 0.9], text: "$12$" },
    { t: "point", at: [0, 3.2], label: "A", labelOffset: [0, 0.4] },
    { t: "point", at: [2.3, 1.9], label: "B", labelOffset: [0.4, 0.2] },
    { t: "point", at: [1.4, 0], label: "C", labelOffset: [0.4, -0.4] },
    { t: "point", at: [-1.4, 0], label: "D", labelOffset: [-0.4, -0.4] },
    { t: "point", at: [-2.3, 1.9], label: "E", labelOffset: [-0.4, 0.2] },
  ],
  caption: "Complete weighted graph on $A,B,C,D,E$.",
});

export const lesson43: Lesson = {
  id: "aihl-u4-lesson-4-3",
  code: "4-3",
  title: "Travelling Salesman Problem",
  goal: "I CAN find upper and lower bounds for the travelling salesman problem using the nearest neighbour and deleted vertex methods.",
  standards: ["AHL 3.16"],
  vocabulary: [
    {
      term: "Travelling salesman problem (TSP)",
      definition:
        "Find the Hamiltonian cycle of least total weight in a weighted complete graph.",
    },
    {
      term: "Nearest neighbour algorithm",
      definition:
        "Start at a vertex and repeatedly move to the nearest unvisited vertex, finally returning to the start. It gives an upper bound.",
    },
    {
      term: "Upper bound",
      definition:
        "The weight of any Hamiltonian cycle. The optimal tour cannot be longer than it.",
    },
    {
      term: "Deleted vertex method",
      definition:
        "Delete a vertex, find a minimum spanning tree of what remains, then add the two shortest edges from the deleted vertex. It gives a lower bound.",
    },
    {
      term: "Lower bound",
      definition: "A value that the optimal tour cannot be shorter than.",
    },
    {
      term: "Hamiltonian cycle",
      definition: "A cycle visiting every vertex exactly once.",
    },
  ],
  concepts: [
    {
      id: "aihl-u4-nearest-neighbour",
      title: "Nearest neighbour upper bound",
      skill:
        "Apply the nearest neighbour algorithm from a chosen start and interpret the result as an upper bound.",
      lesson: {
        sections: [
          {
            heading: "The algorithm",
            body: "From the start vertex, always go to the nearest vertex not yet visited. When all vertices are visited, return to the start using the direct edge. Record the order and add the weights.",
            figure: smallGraphFigure(),
          },
          {
            heading: "What the answer means",
            body: "The result is the weight of one real tour, so the optimal tour is **at most** this value: an upper bound. Different start vertices can give different bounds; the best upper bound is the smallest.",
          },
          {
            heading: "Common care points",
            body: "Never revisit a vertex before the final return. If two edges tie, state which you chose. The last edge is forced and is often long, which is why the method is not always optimal.",
          },
        ],
        keyFormulas: [
          {
            name: "Upper bound",
            statement: "Optimal tour $\\le$ weight of any Hamiltonian cycle",
          },
        ],
        workedExample: {
          problem:
            "For the weighted graph with $AB=4$, $AC=7$, $AD=9$, $AE=5$, $BC=6$, $BD=8$, $BE=10$, $CD=3$, $CE=11$, $DE=12$, apply nearest neighbour starting at $E$.",
          solution:
            "From $E$: nearest is $A$ (5). From $A$: $B$ (4). From $B$: $C$ (6). From $C$: $D$ (3). Return $D\\to E$ (12). Total $5+4+6+3+12=30$.",
          figure: bigGraphFigure(),
        },
      },
      questions: [
        {
          id: "aihl-u4-nearest-neighbour-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The nearest neighbour algorithm is applied to a travelling salesman problem and gives a tour of weight 52. What can be deduced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The optimal tour has weight at least 52" },
              { id: "b", text: "The optimal tour has weight less than 52" },
              { id: "c", text: "The optimal tour has weight at most 52" },
              { id: "d", text: "The optimal tour has weight exactly 52" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "Any Hamiltonian cycle is a valid tour, so the optimum is no larger than its weight.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The tour found is a possible tour, and the best tour cannot be worse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Thinking the nearest neighbour tour is always optimal, or a lower bound.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: `${GRAPH_AE}\n\nUse the nearest neighbour algorithm starting at $A$ to find an upper bound for the travelling salesman problem.`,
          response: {
            type: "numeric",
            parts: [{ label: "Upper bound", answer: 30 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Move to the nearest unvisited vertex; finally return to the start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$ the nearest is $B$ (4); from $B$ the nearest unvisited is $C$ (6); from $C$ it is $D$ (3).",
                working: "A\\to B\\to C\\to D",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only $E$ remains: $D\\to E$ (12), then return $E\\to A$ (5).",
                working: "A\\to B\\to C\\to D\\to E\\to A",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add the weights.",
                working: "4+6+3+12+5=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30",
            commonErrors: [
              "Forgetting the return edge to the start.",
              "Choosing the nearest vertex without excluding visited ones.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: `${GRAPH_AE}\n\n(a) Apply the nearest neighbour algorithm starting at $C$ and find the weight of the tour.\n\n(b) Starting at $A$ gives a tour of weight 30. State the best upper bound available from these two tours.`,
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Tour weight from C", answer: 31 },
              { label: "(b) Best upper bound", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Best upper bound",
                statement:
                  "The smallest tour weight found is the best upper bound.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $C$: $D$ (3); from $D$: $B$ (8) [others $A$ 9, $E$ 12]; from $B$: $A$ (4) [$E$ 10]; $A\\to E$ (5).",
                working: "C\\to D\\to B\\to A\\to E",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Return $E\\to C$ (11).",
                working: "11",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add.",
                working: "3+8+4+5+11=31",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Compare 31 and 30 and take the smaller.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 31 (b) 30",
            commonErrors: ["Taking the larger value as the best bound."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A courier must visit five depots $P,Q,R,S,T$ and return to the starting depot. Distances in km between depots are:\n\n- $PQ=11$, $PR=14$, $PS=9$, $PT=17$\n- $QR=8$, $QS=12$, $QT=6$\n- $RS=10$, $RT=13$\n- $ST=7$",
          parts: [
            {
              label: "a",
              prompt:
                "Use the nearest neighbour algorithm starting at $P$. Write down the tour and its length.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Repeat starting at $T$ and find the length of the tour.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write down the best upper bound for the shortest tour.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Fuel costs $\\$2.50$ per km. Find the greatest possible fuel cost of the optimal tour, in dollars.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Length from P (km)", answer: 44 },
              { label: "(b) Length from T (km)", answer: 50 },
              { label: "(c) Best upper bound (km)", answer: 44 },
              { label: "(d) Maximum fuel cost ($)", answer: 110 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Go to the nearest unvisited vertex, then return to the start.",
              },
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "The optimum is no greater than the weight of any tour.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From $P$: $S$ (9); from $S$: $T$ (7); from $T$: $Q$ (6); from $Q$: $R$ (8).",
                working: "P\\to S\\to T\\to Q\\to R",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Return $R\\to P$ (14).",
                working: "P\\to S\\to T\\to Q\\to R\\to P",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Add.",
                working: "9+7+6+8+14=44",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "From $T$: $Q$ (6); $R$ (8); $S$ (10); $P$ (9); return $P\\to T$ (17).",
                working: "T\\to Q\\to R\\to S\\to P\\to T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "6+8+10+9+17=50",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Take the smaller of 44 and 50.",
                working: "44",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Multiply the upper bound by the cost per km.",
                working: "44\\times 2.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate; the optimal cost is at most this.",
                working: "110",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 44 km (b) 50 km (c) 44 km (d) $\\$110$",
            commonErrors: [
              "Omitting the return leg.",
              "In (d), using the larger tour 50.",
            ],
            examinerNote:
              "Award FT in (c) and (d) from the student's own tour lengths.",
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The nearest neighbour algorithm produces a tour of weight 45 for a travelling salesman problem. What can be deduced about the optimal tour?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its weight is at most 45" },
              { id: "b", text: "Its weight is at least 45" },
              { id: "c", text: "Its weight is less than 45" },
              { id: "d", text: "Its weight is exactly 45" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "Any Hamiltonian cycle is a valid tour, so the optimum is no larger than its weight.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The found tour is a possible tour; the best tour cannot be worse than it.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Thinking the nearest neighbour tour is always optimal.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which statement about the nearest neighbour algorithm is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It always produces a Hamiltonian cycle, which gives an upper bound, but not necessarily the optimal one",
              },
              { id: "b", text: "It always finds the optimal tour" },
              { id: "c", text: "It gives a lower bound for the optimal tour" },
              {
                id: "d",
                text: "It may visit some vertices twice before returning",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "The algorithm visits each unvisited vertex once and returns, so it always yields a valid tour (upper bound), but greedy choices can be suboptimal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The tour is valid but greedy, so it need not be optimal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: ["Claiming the greedy tour must be optimal."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=4$, $AC=6$, $AD=9$, $AE=7$, $BC=3$, $BD=8$, $BE=5$, $CD=2$, $CE=10$, $DE=6$.\n\\nUse the nearest neighbour algorithm starting at $A$ to find an upper bound for the travelling salesman problem.",
          response: {
            type: "numeric",
            parts: [{ label: "Upper bound", answer: 22 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Move to the nearest unvisited vertex; finally return to the start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$: $B$ (4); from $B$: $C$ (3); from $C$: $D$ (2); only $E$ remains: $D\\to E$ (6).",
                working: "A\\to B\\to C\\to D\\to E",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Return $E\\to A$ (7).",
                working: "A\\to B\\to C\\to D\\to E\\to A",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add the weights.",
                working: "4+3+2+6+7=22",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "22",
            commonErrors: [
              "Forgetting the return edge, or choosing $AE=7$ instead of $AB=4$ at the start.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=4$, $AC=6$, $AD=9$, $AE=7$, $BC=3$, $BD=8$, $BE=5$, $CD=2$, $CE=10$, $DE=6$.\n\n(a) Apply the nearest neighbour algorithm starting at $E$ and find the weight of the tour.\n\n(b) Apply it starting at $C$ and find the weight of the tour.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Tour from E", answer: 26 },
              { label: "(b) Tour from C", answer: 23 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Move to the nearest unvisited vertex; finally return to the start.",
              },
            ],
            steps: [
              {
                part: "(a) Tour from E",
                reasoning:
                  "From $E$: $B$ (5); from $B$: $C$ (3); from $C$: $D$ (2); then $D\\to A$ (9); return $A\\to E$ (7).",
                working: "E\\to B\\to C\\to D\\to A\\to E",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Tour from E",
                reasoning: "Add.",
                working: "5+3+2+9+7=26",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Tour from C",
                reasoning:
                  "From $C$: $D$ (2); from $D$: $E$ (6) [cheaper than $DA9$, $DB8$]; from $E$: $B$ (5); then $B\\to A$ (4); return $A\\to C$ (6).",
                working: "C\\to D\\to E\\to B\\to A\\to C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) Tour from C",
                reasoning: "Add.",
                working: "2+6+5+4+6=23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 26 (b) 23",
            commonErrors: [
              "At $D$ in (b), choosing $DA=9$ although $DE=6$ is nearer.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=4$, $AC=6$, $AD=9$, $AE=7$, $BC=3$, $BD=8$, $BE=5$, $CD=2$, $CE=10$, $DE=6$.\n\\nNearest neighbour tours have been found with weights: from $A$: 22, from $B$: 22, from $C$: 23, from $D$: 22, from $E$: 26.\n\n(a) Write down the best upper bound available.\n\n(b) Write down the number of starting vertices that achieve this bound.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Best upper bound", answer: 22 },
              { label: "(b) Number of starts", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Best upper bound",
                statement:
                  "The smallest tour weight found is the best upper bound.",
              },
            ],
            steps: [
              {
                part: "(a) Best upper bound",
                reasoning: "Take the minimum of 22, 22, 23, 22, 26.",
                working: "22",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(a) Best upper bound",
                reasoning: "State the bound.",
                working: "22",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Number of starts",
                reasoning: "The starts $A$, $B$ and $D$ all give 22.",
                working: "3",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 22 (b) 3",
            commonErrors: ["Taking the largest tour weight as the best bound."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "During the nearest neighbour algorithm, two unvisited vertices are at the same distance from the current vertex. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The algorithm must stop, since the choice is ambiguous",
              },
              {
                id: "b",
                text: "The algorithm always gives the same tour weight regardless of the tie",
              },
              {
                id: "c",
                text: "Both vertices must be visited next, which is impossible",
              },
              {
                id: "d",
                text: "Either choice is allowed, but the student must state which was chosen; different choices may give different tour weights",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "On a tie, state which vertex was chosen; the resulting tour is still a valid upper bound.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A tie does not break validity: either neighbour may be chosen, but the choice should be recorded.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Different tie choices can lead to different tours and weights.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: ["Assuming ties cannot occur or do not matter."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A weighted complete graph has vertices $P,Q,R,S$ with edge weights: $PQ=6$, $PR=9$, $PS=4$, $QR=3$, $QS=8$, $RS=5$.",
          parts: [
            {
              label: "a",
              prompt:
                "Apply the nearest neighbour algorithm starting at $P$. Write down the tour.",
              marks: 2,
            },
            { label: "b", prompt: "Find the weight of the tour.", marks: 2 },
            {
              label: "c",
              prompt:
                "State what this tour tells you about the optimal travelling salesman tour.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Move to the nearest unvisited vertex, then return to the start; the result is an upper bound.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From $P$: $S$ (4); from $S$: $R$ (5) [vs $Q$ 8]; from $R$: $Q$ (3); return $Q\\to P$ (6).",
                working: "P\\to S\\to R\\to Q\\to P",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the tour.",
                working: "P,S,R,Q,P",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add the edge weights.",
                working: "4+5+3+6=18",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the weight.",
                working: "18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The tour is a valid Hamiltonian cycle, so the optimal tour has weight at most 18.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It need not be optimal; it is only an upper bound.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $P\\to S\\to R\\to Q\\to P$. (b) 18. (c) optimal $\\le 18$.",
            commonErrors: ["From $S$ choosing $Q=8$ although $R=5$ is nearer."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The nearest neighbour algorithm gives a tour of weight 44 km for a delivery round. Fuel costs $\\$2.20$ per km.\n\\nFind the greatest possible fuel cost of the optimal tour, in dollars.",
          response: {
            type: "numeric",
            parts: [{ label: "Maximum fuel cost ($)", answer: 96.8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "The optimal tour weighs at most the found tour, so its cost is at most the cost of the found tour.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the upper bound by the cost per km.",
                working: "44\\times 2.20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "96.8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "State that the optimal cost is at most this amount.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$\\$96.80$",
            commonErrors: [
              "Dividing by the cost per km instead of multiplying.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A courier must visit five depots $A,B,C,D,E$ and return to the start. Distances in km: $AB=7$, $AC=12$, $AD=5$, $AE=9$, $BC=4$, $BD=10$, $BE=8$, $CD=6$, $CE=11$, $DE=3$.",
          parts: [
            {
              label: "a",
              prompt:
                "Use the nearest neighbour algorithm starting at $A$. Write down the tour and its length.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Repeat starting at $C$ and find the length of the tour.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write down the best upper bound for the shortest tour.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Fuel costs $\\$1.80$ per km. Find the greatest possible fuel cost of the optimal tour.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Length from A (km)", answer: 32 },
              { label: "(b) Length from C (km)", answer: 30 },
              { label: "(c) Best upper bound (km)", answer: 30 },
              { label: "(d) Maximum fuel cost ($)", answer: 54 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Go to the nearest unvisited vertex, then return to the start.",
              },
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "The optimum is no greater than the weight of any tour.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From $A$: $D$ (5); from $D$: $E$ (3); from $E$: $B$ (8) [vs $C$ 11]; from $B$: $C$ (4); return $C\\to A$ (12).",
                working: "A\\to D\\to E\\to B\\to C\\to A",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the tour.",
                working: "A,D,E,B,C,A",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Add.",
                working: "5+3+8+4+12=32",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "From $C$: $B$ (4); from $B$: $A$ (7) [vs $D$ 10, $E$ 8]; from $A$: $D$ (5); from $D$: $E$ (3); return $E\\to C$ (11).",
                working: "C\\to B\\to A\\to D\\to E\\to C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "4+7+5+3+11=30",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Take the smaller of 32 and 30.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Multiply the upper bound by the cost per km.",
                working: "30\\times 1.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate; the optimal cost is at most this.",
                working: "54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 32 km (b) 30 km (c) 30 km (d) $\\$54$",
            commonErrors: [
              "In (b), at $B$ choosing $E=8$ although $A=7$ is nearer.",
            ],
            examinerNote:
              "Award FT in (c) and (d) from the student's own tour lengths.",
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In the nearest neighbour algorithm, the edge returning to the start vertex is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "chosen freely as the cheapest remaining edge" },
              {
                id: "b",
                text: "forced: it is the direct edge from the last vertex to the start",
              },
              { id: "c", text: "optional, since the tour need not return" },
              { id: "d", text: "the longest edge in the graph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "After visiting all vertices the algorithm returns to the start along the direct edge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The return leg is not a choice: only the edge from the last vertex to the start closes the tour.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Forgetting the return edge or choosing a different closing edge.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=4$, $AC=6$, $AD=9$, $AE=7$, $BC=3$, $BD=8$, $BE=5$, $CD=2$, $CE=10$, $DE=6$.\n\n(a) Write down the best upper bound found from all five starting vertices.\n\n(b) Write down the number of starting vertices that produce this bound.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Best upper bound", answer: 22 },
              { label: "(b) Number of starts", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Best upper bound",
                statement:
                  "The smallest tour weight found is the best upper bound.",
              },
            ],
            steps: [
              {
                part: "(a) Best upper bound",
                reasoning:
                  "Tour weights: $A=22$, $B=22$, $C=23$, $D=22$, $E=26$; the minimum is 22.",
                working: "22",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(a) Best upper bound",
                reasoning: "State the bound.",
                working: "22",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Number of starts",
                reasoning: "Starts $A$, $B$ and $D$ give 22.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 22 (b) 3",
            commonErrors: ["Giving 23 or 26 as the best bound."],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Properties of the nearest neighbour tour.** Consider a complete weighted graph on $n$ vertices.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why the nearest neighbour algorithm never gets stuck before visiting all vertices.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Prove that the sequence produced is a Hamiltonian cycle: each vertex is visited exactly once and the walk returns to its start.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "For the graph with edges $AB=1$, $BC=1$, $CD=1$, $DA=100$, $AC=50$, $BD=50$, apply nearest neighbour from $A$, and find the weight of the best tour you can find by inspection. Hence show that nearest neighbour need not be optimal.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "State precisely what the nearest neighbour result tells us about the optimal tour weight.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "At each step move to the nearest unvisited vertex, then return to the start.",
              },
              {
                kind: "principle",
                name: "Upper bound",
                statement:
                  "The optimal tour weighs at most any Hamiltonian cycle found.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The graph is complete, so from any vertex there is an edge to every unvisited vertex; while unvisited vertices remain a nearest one exists.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The algorithm only stops when no unvisited vertex remains, which cannot happen prematurely.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "At each step the algorithm moves to a vertex not yet visited, so no vertex is repeated during the outward journey.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It makes exactly $n$ moves ($n-1$ to visit all vertices, then the return), visiting $n$ distinct vertices.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "The final edge returns to the start, so the sequence is a Hamiltonian cycle.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "From $A$: $B$ (1); $C$ (1); $D$ (1); return $D\\to A$ (100): total 103.",
                working: "1+1+1+100=103",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The tour $A\\to B\\to D\\to C\\to A$ uses $AB1+BD50+DC1+CA50=102$.",
                working: "102",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Since $102<103$, nearest neighbour did not find the optimum.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "The optimal tour weight is at most the weight of the tour found (103 here, or the best found).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "It gives no lower bound and does not prove optimality.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a)-(b) argued. (c) NN gives 103, optimum is at most 102. (d) upper bound only.",
            commonErrors: [
              "In (c), computing the return edge as $DA=100$ incorrectly or missing that $BD=50$ enables a cheaper tour.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A weighted complete graph has vertices $A,B,C,D$ with edge weights: $AB=3$, $AC=7$, $AD=2$, $BC=5$, $BD=6$, $CD=4$.\n\\nUse the nearest neighbour algorithm starting at $A$ to find an upper bound for the travelling salesman problem.",
          response: {
            type: "numeric",
            parts: [{ label: "Upper bound", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "Move to the nearest unvisited vertex, then return to the start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$: $D$ (2); from $D$: $C$ (4) [vs $B$ 6]; from $C$: $B$ (5); return $B\\to A$ (3).",
                working: "A\\to D\\to C\\to B\\to A",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add.",
                working: "2+4+5+3=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
            commonErrors: [
              "From $D$ choosing $DB=6$ although $DC=4$ is nearer.",
            ],
          },
        },
        {
          id: "aihl-u4-nearest-neighbour-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The diagram shows a weighted graph on $A,B,C,D$.\n\nApply the nearest neighbour algorithm starting at $A$ to find a Hamiltonian cycle, and state its weight.",
          figure: smallGraphFigure(),
          response: {
            type: "numeric",
            parts: [
              { label: "Weight of the tour", answer: 16 },
              { label: "Vertex visited second (A=1,B=2,C=3,D=4)", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nearest neighbour",
                statement:
                  "At each step move to the nearest unvisited vertex, then return to the start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $A$ the nearest is $B$ (4); from $B$ the nearest unvisited is $C$ (2); from $C$ only $D$ remains (3); return $D\\to A$ (7).",
                working: "A\\to B\\to C\\to D\\to A",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the edge weights.",
                working: "4+2+3+7=16",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "State that 16 is an upper bound for the optimal tour.",
                working: "\\text{upper bound}=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tour $A\\to B\\to C\\to D\\to A$, weight $16$",
            commonErrors: [
              "From $C$ returning to $A$ (5) instead of visiting $D$ first.",
              "Forgetting the final edge $D\\to A=7$.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u4-deleted-vertex",
      title: "Deleted vertex lower bound",
      skill:
        "Use the deleted vertex method to find a lower bound and combine it with an upper bound.",
      lesson: {
        sections: [
          {
            heading: "The method",
            body: "Choose a vertex $v$ and delete it with its edges. Find a minimum spanning tree of the remaining graph. Then add the weights of the two shortest edges that were joined to $v$. The total is a lower bound for the optimal tour.",
            figure: smallGraphFigure(),
          },
          {
            heading: "Why it works",
            body: "A tour with $v$ removed is a path through all the other vertices, which is a spanning tree, so its weight is at least the MST weight. The tour uses two edges at $v$, which cost at least the two smallest. Hence tour $\\ge$ bound.",
          },
          {
            heading: "Combining bounds",
            body: "Try different deleted vertices; the best lower bound is the **largest**. Together with the best upper bound: lower bound $\\le$ optimal $\\le$ upper bound. If they are equal, the optimal tour is found.",
          },
        ],
        keyFormulas: [
          {
            name: "Lower bound",
            statement: "$\\text{MST}(G-v)+(\\text{two shortest edges at }v)$",
          },
        ],
        workedExample: {
          problem:
            "For the graph with $AB=4$, $AC=7$, $AD=9$, $AE=5$, $BC=6$, $BD=8$, $BE=10$, $CD=3$, $CE=11$, $DE=12$, find the lower bound obtained by deleting $A$.",
          solution:
            "Remaining vertices $B,C,D,E$: Kruskal gives $CD3$, $BC6$, ($BD8$ rejected), $BE10$, MST weight $19$. Two shortest at $A$: $AB4$, $AE5$, total $9$. Lower bound $=19+9=28$.",
          figure: bigGraphFigure(),
        },
      },
      questions: [
        {
          id: "aihl-u4-deleted-vertex-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which statement about the deleted vertex method is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It gives a lower bound, found from a minimum spanning tree plus all edges at the deleted vertex",
              },
              { id: "b", text: "It gives the exact optimal tour weight" },
              {
                id: "c",
                text: "It gives a lower bound, found from a minimum spanning tree plus the two shortest edges at the deleted vertex",
              },
              {
                id: "d",
                text: "It gives an upper bound, found by adding the two longest edges at the deleted vertex",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of the remaining graph $+$ the two shortest edges at the deleted vertex.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A tour uses exactly two edges at the deleted vertex, at minimum the two shortest.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Confusing lower and upper bounds."],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: `${GRAPH_AE}\n\nBy deleting vertex $A$, find a lower bound for the travelling salesman problem.`,
          response: {
            type: "numeric",
            parts: [{ label: "Lower bound", answer: 28 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "MST of the remaining graph plus the two shortest edges at the deleted vertex.",
              },
            ],
            steps: [
              {
                reasoning:
                  "MST of $B,C,D,E$: $CD3$, $BC6$, then $BD8$ rejected (cycle), $BE10$ accepted.",
                working: "3+6+10=19",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Two shortest edges at $A$: $AB4$ and $AE5$.",
                working: "4+5=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add.",
                working: "19+9=28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28",
            commonErrors: [
              "Including edges at $A$ in the spanning tree.",
              "Adding all four edges at $A$.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: `${GRAPH_AE}\n\n(a) Find the lower bound obtained by deleting $B$.\n\n(b) Find the lower bound obtained by deleting $C$.`,
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Delete B", answer: 25 },
              { label: "(b) Delete C", answer: 26 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of the remaining graph $+$ the two shortest edges at the deleted vertex.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Delete $B$: remaining $A,C,D,E$ with $CD3$, $AE5$, $AC7$ giving MST $15$; shortest at $B$: $AB4$, $BC6$ giving $10$.",
                working: "15+10=25",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "Delete $C$: remaining $A,B,D,E$ with $AB4$, $AE5$, $BD8$ giving MST $17$; shortest at $C$: $CD3$, $BC6$ giving $9$.",
                working: "17+9=26",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 25 (b) 26",
            commonErrors: [
              "Using $AD9$ instead of $BD8$ in the spanning tree on $A,B,D,E$.",
            ],
            examinerNote:
              "Award the first mark of each pair for the correct MST and the second for the full bound; FT applies.",
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: `**Bounding the travelling salesman tour.**\n\n${GRAPH_AE}`,
          parts: [
            {
              label: "a",
              prompt:
                "Delete $D$ and find the lower bound for the shortest tour.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Delete $E$ and find the lower bound for the shortest tour.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The nearest neighbour algorithm from $A$ gives a tour of weight 30. Using your best lower bound, write down the interval in which the weight of the optimal tour lies.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Prove that for any vertex $v$, the deleted vertex method gives a lower bound for the weight of every Hamiltonian cycle.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST$(G-v)$ $+$ two shortest edges at $v$.",
              },
              {
                kind: "definition",
                name: "Spanning tree",
                statement:
                  "A connected acyclic subgraph containing all vertices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Remaining $A,B,C,E$: $AB4$, $AE5$, $BC6$ (then $AC7$ rejected).",
                working: "4+5+6=15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Two shortest edges at $D$: $CD3$ and $BD8$.",
                working: "3+8=11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add.",
                working: "15+11=26",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Remaining $A,B,C,D$: $CD3$, $AB4$, $BC6$ (then $AC7$ rejected).",
                working: "3+4+6=13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two shortest edges at $E$: $AE5$ and $BE10$.",
                working: "5+10=15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add.",
                working: "13+15=28",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "The larger lower bound (28) is the better one.",
                working: "28\\le \\text{optimal}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Combine with the upper bound 30.",
                working: "28\\le \\text{optimal}\\le 30",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Let $T$ be a Hamiltonian cycle. Removing $v$ and its two cycle edges leaves a path through all other vertices, which is a spanning tree of $G-v$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Its weight is at least the weight of the minimum spanning tree of $G-v$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "The two removed edges are distinct edges at $v$, so their weight is at least the sum of the two shortest edges at $v$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Adding the two inequalities gives weight$(T)\\ge$ bound; this holds for every cycle, so also for the optimal one.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 26 (b) 28 (c) $28\\le$ optimal $\\le 30$ (d) proof.",
            commonErrors: [
              "Giving the smaller of the lower bounds as the best.",
              "Forgetting that the tour minus $v$ is a path, hence a spanning tree.",
            ],
            examinerNote:
              "Other deletions give 28 (A), 25 (B), 26 (C). The best lower bound is 28.",
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The deleted vertex method produces which kind of bound for the travelling salesman problem?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither bound; it gives a tour" },
              { id: "b", text: "A lower bound" },
              { id: "c", text: "The exact optimal tour weight" },
              { id: "d", text: "An upper bound" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of the remaining graph $+$ the two shortest edges at the deleted vertex.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The method underestimates the tour cost, so it gives a lower bound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Confusing it with the nearest neighbour upper bound.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The deleted vertex method is applied deleting several different vertices. Which gives the best lower bound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any value; they are all equal" },
              { id: "b", text: "The smallest value" },
              { id: "c", text: "The largest value" },
              { id: "d", text: "The average of the values" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Best lower bound",
                statement:
                  "Every deletion gives a valid lower bound; the largest is the strongest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A lower bound is more informative when larger, so take the maximum over all choices of $v$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Taking the smallest value, which is the weakest bound.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=3$, $AC=5$, $AD=8$, $AE=6$, $BC=2$, $BD=6$, $BE=7$, $CD=4$, $CE=9$, $DE=5$.\n\\nBy deleting vertex $D$, find a lower bound for the travelling salesman problem.",
          response: {
            type: "numeric",
            parts: [{ label: "Lower bound", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "MST of $A,B,C,E$: accept $BC2$, $AB3$, $AE6$ giving $11$; two shortest at $D$ are $CD4$ and $DE5$ giving $9$.",
                working: "11+9=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the bound.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
            commonErrors: [
              "Adding all four edges at $D$ instead of the two shortest.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A weighted complete graph has vertices $A,B,C,D$ with edge weights: $AB=2$, $AC=5$, $AD=6$, $BC=3$, $BD=7$, $CD=4$.\n\n(a) By deleting vertex $D$, find a lower bound for the travelling salesman problem.\n\n(b) By deleting vertex $B$, find a lower bound.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Delete D", answer: 15 },
              { label: "(b) Delete B", answer: 14 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                part: "(a) Delete D",
                reasoning:
                  "Remaining $A,B,C$: MST $=$ $AB2+BC3=5$; two shortest at $D$: $CD4+AD6=10$; bound $5+10=15$.",
                working: "15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Delete D",
                reasoning: "State the bound.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Delete B",
                reasoning:
                  "Remaining $A,C,D$: MST $=$ $CD4+AC5=9$; two shortest at $B$: $AB2+BC3=5$; bound $9+5=14$.",
                working: "14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) Delete B",
                reasoning: "State the bound.",
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 15 (b) 14",
            commonErrors: [
              "In (b) using $AD6$ instead of $CD4$ in the MST of $A,C,D$.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "For a travelling salesman problem, a deleted vertex calculation gives a lower bound of 24, and the nearest neighbour algorithm gives an upper bound of 31.\n\n(a) Write down the lower bound.\n\n(b) Write down the upper bound.\n\n(c) Find the width of the interval in which the optimal tour weight must lie.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Lower bound", answer: 24 },
              { label: "(b) Upper bound", answer: 31 },
              { label: "(c) Width", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement: "Gives a lower bound.",
              },
              {
                kind: "principle",
                name: "Upper bound",
                statement: "Any tour gives an upper bound.",
              },
            ],
            steps: [
              {
                part: "(a) Lower bound",
                reasoning: "The deleted vertex value is a lower bound.",
                working: "24",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Upper bound",
                reasoning: "The nearest neighbour tour gives an upper bound.",
                working: "31",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Width",
                reasoning: "Subtract.",
                working: "31-24=7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(c) Width",
                reasoning: "State the width.",
                working: "7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 24 (b) 31 (c) 7",
            commonErrors: ["Adding the bounds instead of subtracting."],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For a travelling salesman problem, the best lower bound found is 28 and the best upper bound found is also 28. What can be concluded?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The optimal tour has weight at least 28" },
              {
                id: "b",
                text: "The optimal tour has weight strictly between 28 and 28, so no conclusion is possible",
              },
              { id: "c", text: "The optimal tour has weight exactly 28" },
              {
                id: "d",
                text: "The bounds must have been computed incorrectly",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Combining bounds",
                statement:
                  "Lower bound $\\le$ optimal $\\le$ upper bound; equality forces the optimal value.",
              },
            ],
            steps: [
              {
                reasoning: "We have $28\\le$ optimal $\\le 28$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The only value satisfying both inequalities is 28.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Thinking equal bounds are a coincidence rather than a proof of optimality.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=3$, $AC=5$, $AD=8$, $AE=6$, $BC=2$, $BD=6$, $BE=7$, $CD=4$, $CE=9$, $DE=5$.",
          parts: [
            {
              label: "a",
              prompt:
                "Delete vertex $A$. Find a minimum spanning tree of the remaining graph and its weight.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Write down the two shortest edges at $A$ and their total weight.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Hence find the lower bound obtained by deleting $A$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Remaining $B,C,D,E$: accept $BC2$, $CD4$, $DE5$ (then $BD6$, $BE7$, $CE9$ unneeded).",
                working: "BC,\\ CD,\\ DE",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the edges.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Add the weights.",
                working: "2+4+5=11",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Edges at $A$: $AB3$, $AE6$ are the two shortest.",
                working: "3+6=9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add the MST weight and the two-edge total.",
                working: "11+9=20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the bound.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $BC,CD,DE$ weight 11. (b) $AB,AE$ total 9. (c) 20",
            commonErrors: [
              "Including edges at $A$ in the spanning tree of $G-A$.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Two deleted vertex calculations are performed. Deleting $X$ leaves a graph whose minimum spanning tree has weight 16, and the two shortest edges at $X$ weigh 4 and 6. Deleting $Y$ leaves a graph whose MST has weight 15, and the two shortest edges at $Y$ weigh 5 and 5.\n\n(a) Find the lower bound from deleting $X$.\n\n(b) Find the lower bound from deleting $Y$.\n\n(c) Write down the best lower bound.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Delete X", answer: 26 },
              { label: "(b) Delete Y", answer: 25 },
              { label: "(c) Best lower bound", answer: 26 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$; the best is the largest.",
              },
            ],
            steps: [
              {
                part: "(a) Delete X",
                reasoning: "Add.",
                working: "16+4+6=26",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) Delete Y",
                reasoning: "Add.",
                working: "15+5+5=25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(c) Best lower bound",
                reasoning: "Take the larger value.",
                working: "26",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 26 (b) 25 (c) 26",
            commonErrors: [
              "Choosing 25 as the best bound because 25 is smaller.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A weighted complete graph has vertices $A,B,C,D,E$ with edge weights: $AB=3$, $AC=5$, $AD=8$, $AE=6$, $BC=2$, $BD=6$, $BE=7$, $CD=4$, $CE=9$, $DE=5$. The nearest neighbour algorithm gives an upper bound of 32.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the lower bounds obtained by deleting $B$ and by deleting $D$.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Write down the interval in which the optimal tour weight must lie.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the deleted vertex method cannot give a bound larger than the optimal tour.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
              {
                kind: "principle",
                name: "Upper bound",
                statement: "Any Hamiltonian cycle gives an upper bound.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Delete $B$: MST of $A,C,D,E$ is $CD4+AC5+AE6=15$; two shortest at $B$ are $BC2+AB3=5$; bound $15+5=20$.",
                working: "20",
                marks: 2,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Delete $D$: MST of $A,B,C,E$ is $BC2+AB3+AE6=11$; two shortest at $D$ are $CD4+DE5=9$; bound $11+9=20$.",
                working: "20",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Best lower bound is 20; combine with upper bound 32.",
                working: "20\\le \\text{optimal}\\le 32",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the interval.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A tour restricted to $G-v$ is a spanning tree, so its weight is at least the MST weight; the two edges at $v$ cost at least the two shortest.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Hence every tour weighs at least the bound, so the bound cannot exceed the optimum.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 20 and 20. (b) $20\\le$ optimal $\\le 32$. (c) explained.",
            commonErrors: [
              "Adding the two-edge totals at $B$ and $D$ to the wrong MSTs.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A Hamiltonian cycle passes through vertex $v$. If $v$ and its two cycle edges are removed, what remains?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A disconnected graph" },
              { id: "b", text: "A cycle through the remaining vertices" },
              { id: "c", text: "A minimum spanning tree of $G$" },
              {
                id: "d",
                text: "A path through all the remaining vertices, which is a spanning tree of $G-v$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spanning tree",
                statement:
                  "A connected acyclic subgraph containing all vertices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Removing $v$ breaks the cycle into a single path visiting every other vertex once.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: ["Thinking the remainder is still a cycle."],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "Deleting vertex $v$ leaves a graph on vertices $A,B,C$ with edges $AB=5$, $BC=3$, $AC=7$. The two shortest edges at $v$ weigh 2 and 9.\n\n(a) Find the weight of a minimum spanning tree of the remaining graph.\n\n(b) Find the lower bound obtained by deleting $v$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) MST weight", answer: 8 },
              { label: "(b) Lower bound", answer: 19 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                part: "(a) MST weight",
                reasoning:
                  "Take the two cheapest edges $AB5$ and $BC3$; $AC7$ would form a cycle.",
                working: "5+3=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) Lower bound",
                reasoning: "Add the two shortest edges at $v$.",
                working: "8+2+9=19",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) Lower bound",
                reasoning: "State the bound.",
                working: "19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8 (b) 19",
            commonErrors: [
              "Using all three edges of the triangle in the 'spanning tree'.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Proving the deleted vertex bound.** Let $G$ be a complete weighted graph and let $v$ be a vertex. Write $B(v)=\\operatorname{MST}(G-v)+w_1+w_2$, where $w_1,w_2$ are the weights of the two shortest edges at $v$.",
          parts: [
            {
              label: "a",
              prompt: "State the formula for the deleted vertex lower bound.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Let $T$ be any Hamiltonian cycle in $G$. Explain why removing $v$ and its two cycle edges leaves a spanning tree of $G-v$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why the weight of that spanning tree is at least $\\operatorname{MST}(G-v)$, and why the two removed edges weigh at least $w_1+w_2$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Conclude that every Hamiltonian cycle has weight at least $B(v)$, and explain why the best lower bound is the maximum of $B(v)$ over all vertices $v$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
              {
                kind: "definition",
                name: "Spanning tree",
                statement:
                  "A connected acyclic subgraph containing all vertices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "State the formula.",
                working: "B(v)=\\operatorname{MST}(G-v)+w_1+w_2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The cycle visits $v$ exactly once, using exactly two edges at $v$; deleting $v$ leaves a single path through the other $n-1$ vertices.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A path through all vertices of $G-v$ is connected and acyclic, hence a spanning tree of $G-v$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Its weight is the cycle weight minus the two edges at $v$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The minimum spanning tree has the least weight among all spanning trees, so the path's weight is at least $\\operatorname{MST}(G-v)$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "The two cycle edges at $v$ are two distinct edges incident to $v$, so their total weight is at least the sum of the two smallest such weights $w_1+w_2$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Adding the two inequalities bounds the cycle weight below by $B(v)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Since $T$ was arbitrary, the optimal tour also weighs at least $B(v)$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Each vertex gives a valid lower bound; the largest is closest to the optimum, so the best bound is $\\max_v B(v)$.",
                marks: 1,
                markCode: "M",
              },
              { part: "d", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) stated. (b)-(d) proved; best bound $=\\max_v B(v)$.",
            commonErrors: [
              "Assuming the two cycle edges at $v$ could be the same edge counted twice.",
            ],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Deleting vertex $v$ leaves a graph whose minimum spanning tree has weight 12. The edges at $v$ have weights 3, 5, 8 and 9.\n\\nFind the lower bound obtained by deleting $v$.",
          response: {
            type: "numeric",
            parts: [{ label: "Lower bound", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                reasoning: "The two shortest edges at $v$ are 3 and 5.",
                working: "12+3+5=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the bound.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
            commonErrors: ["Adding all four edge weights at $v$."],
          },
        },
        {
          id: "aihl-u4-deleted-vertex-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The diagram shows the same weighted graph on $A,B,C,D$.\n\nUse the deleted vertex method, deleting vertex $A$, to find a lower bound for the optimal travelling salesman tour.",
          figure: smallGraphFigure(),
          response: {
            type: "numeric",
            parts: [{ label: "Lower bound", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Deleted vertex method",
                statement:
                  "Lower bound $=$ MST of $G-v$ $+$ the two shortest edges at $v$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With $A$ deleted, the remaining edges are $BC=2$, $BD=6$, $CD=3$; Kruskal's MST is $BC+CD=2+3=5$.",
                working: "\\text{MST}=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The two shortest edges at $A$ are $AB=4$ and $AC=5$ (total $9$); $AD=7$ is excluded.",
                working: "4+5=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the two parts.",
                working: "5+9=14",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State that the optimal tour is at least 14.",
                working: "\\text{lower bound}=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Lower bound $=14$",
            commonErrors: [
              "Including all three edges at $A$ instead of the two shortest.",
              "Using $BD=6$ in the MST, forming a cycle $BCD$.",
            ],
          },
        },
      ],
    },
  ],
};
