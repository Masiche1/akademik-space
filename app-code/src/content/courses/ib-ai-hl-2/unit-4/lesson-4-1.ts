import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "aihl-u4-lesson-4-1",
  code: "4-1",
  title: "Graphs and Adjacency Matrices",
  goal: "I CAN use degrees to decide whether a graph is Eulerian, and use adjacency and transition matrices to count walks and model random walks.",
  standards: ["AHL 3.14", "AHL 3.15"],
  vocabulary: [
    {
      term: "Degree",
      definition:
        "The number of edges meeting at a vertex (a loop counts twice). The sum of all degrees equals twice the number of edges.",
    },
    {
      term: "Walk",
      definition:
        "A sequence of vertices in which consecutive vertices are joined by an edge. Vertices and edges may be repeated.",
    },
    {
      term: "Eulerian circuit",
      definition:
        "A closed walk that uses every edge exactly once. It exists in a connected graph exactly when every vertex has even degree.",
    },
    {
      term: "Eulerian trail",
      definition:
        "A walk that uses every edge exactly once but starts and ends at different vertices. It exists in a connected graph exactly when there are two odd vertices.",
    },
    {
      term: "Hamiltonian cycle",
      definition:
        "A cycle that visits every vertex exactly once and returns to its start.",
    },
    {
      term: "Adjacency matrix",
      definition:
        "A square matrix whose entry in row $i$, column $j$ is the number of edges joining vertex $i$ to vertex $j$.",
    },
    {
      term: "Transition matrix",
      definition:
        "A square matrix of probabilities for moving between vertices or states. In this course each column sums to 1.",
    },
  ],
  concepts: [
    {
      id: "aihl-u4-graph-terms",
      title: "Degrees, Eulerian and Hamiltonian graphs",
      skill:
        "Use vertex degrees to test for Eulerian circuits and trails, and recognise Hamiltonian cycles.",
      lesson: {
        sections: [
          {
            heading: "Degrees and the handshaking lemma",
            figure: {
              kind: "geometry",
              view: { x: [-3, 4], y: [-2, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 3], label: "$A$" },
                { t: "point", at: [0, 0], label: "$B$" },
                { t: "point", at: [3, 0], label: "$C$" },
                { t: "point", at: [-2, -1], label: "$D$" },
                { t: "segment", from: [0, 3], to: [0, 0] },
                { t: "segment", from: [0, 3], to: [3, 0] },
                { t: "segment", from: [0, 0], to: [3, 0] },
                { t: "segment", from: [0, 0], to: [-2, -1] },
              ],
              caption:
                "Degrees: $A=2$, $B=3$, $C=2$, $D=1$; the sum $8=2e$ and there are exactly two odd vertices.",
            },
            body: "Every edge has two ends, so the degrees of all vertices add to $2e$, where $e$ is the number of edges. This means the number of odd vertices is always even, and it is a quick check on any degree list you write down.",
          },
          {
            heading: "Eulerian graphs",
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
                "Every vertex has even degree ($A=4$, others $=2$), so an Eulerian circuit exists.",
            },
            body: "An Eulerian graph is about **edges**: a connected graph has an Eulerian circuit if and only if every vertex is even, and an Eulerian trail (not closed) if and only if exactly two vertices are odd. The trail must start at one odd vertex and finish at the other.",
          },
          {
            heading: "Hamiltonian graphs",
            figure: {
              kind: "geometry",
              view: { x: [-1, 4], y: [-1, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 0], label: "$A$" },
                { t: "point", at: [3, 0], label: "$B$" },
                { t: "point", at: [3, 3], label: "$C$" },
                { t: "point", at: [0, 3], label: "$D$" },
                { t: "segment", from: [0, 0], to: [3, 0] },
                { t: "segment", from: [3, 0], to: [3, 3] },
                { t: "segment", from: [3, 3], to: [0, 3] },
                { t: "segment", from: [0, 3], to: [0, 0] },
              ],
              caption:
                "The cycle $A\\to B\\to C\\to D\\to A$ visits every vertex once — a Hamiltonian cycle.",
            },
            body: "A Hamiltonian cycle is about **vertices**: visit each once and return. There is no simple degree test, so you must find a cycle, or argue that none exists. A graph can be Eulerian without being Hamiltonian, and vice versa.",
          },
        ],
        keyFormulas: [
          { name: "Handshaking lemma", statement: "$\\sum \\deg(v)=2e$" },
          {
            name: "Eulerian circuit",
            statement: "Connected and all vertices even",
          },
          {
            name: "Eulerian trail",
            statement: "Connected and exactly two odd vertices",
          },
        ],
        workedExample: {
          problem:
            "A connected graph has vertices $P,Q,R,S$ and edges $PQ, PR, QR, RS$. Does it have an Eulerian trail?",
          solution:
            "Degrees: $P=2$, $Q=2$, $R=3$, $S=1$. The sum is $8=2\\times4$. Exactly two vertices ($R$ and $S$) are odd, so an Eulerian trail exists, and it must start at one of them and finish at the other, for example $R,P,Q,R,S$.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 5], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 3], label: "$P$" },
              { t: "point", at: [-2, 0], label: "$Q$" },
              { t: "point", at: [2, 0], label: "$R$" },
              { t: "point", at: [4, -1], label: "$S$" },
              { t: "segment", from: [0, 3], to: [-2, 0] },
              { t: "segment", from: [0, 3], to: [2, 0] },
              { t: "segment", from: [-2, 0], to: [2, 0] },
              { t: "segment", from: [2, 0], to: [4, -1] },
            ],
            caption:
              "Edges $PQ$, $PR$, $QR$, $RS$; odd vertices are $R$ and $S$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u4-graph-terms-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A graph has 7 edges. What is the sum of the degrees of all its vertices?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "21" },
              { id: "b", text: "7" },
              { id: "c", text: "49" },
              { id: "d", text: "14" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement:
                  "The sum of the degrees equals twice the number of edges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each edge contributes 1 to the degree of each of its two ends.",
                working: "2\\times 7=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 14",
            commonErrors: [
              "Answering 7 by treating the degree sum as the number of edges.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A connected graph has vertices $A,B,C,D,E$ and edges $AB, AC, BC, CD, CE, DE$.\n\\nDetermine whether the graph has an Eulerian circuit. Justify your answer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement:
                  "A connected graph has an Eulerian circuit if and only if every vertex has even degree.",
              },
            ],
            steps: [
              {
                reasoning: "Count the edges at each vertex.",
                working:
                  "\\deg A=2,\\ \\deg B=2,\\ \\deg C=4,\\ \\deg D=2,\\ \\deg E=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check with the handshaking lemma: $12=2\\times 6$.",
                working: "2+2+4+2+2=12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "All degrees are even and the graph is connected, so the condition is met.",
                working: "\\text{Eulerian circuit exists}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Yes. All five vertices have even degree, so an Eulerian circuit exists.",
            commonErrors: [
              "Checking only some vertices.",
              "Confusing Eulerian (edges) with Hamiltonian (vertices).",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A connected graph has vertices $A,B,C,D,E,F$ and edges $AB, AC, BC, BD, CE, DE, DF, EF$.\n\\nA walker wants to start and finish at the same vertex, using every edge at least once. Edges may be repeated by adding duplicate edges to the graph.\n\n(a) Find the number of odd vertices.\n\n(b) Find the minimum number of duplicate edges that must be added so that an Eulerian circuit exists.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number of odd vertices", answer: 4 },
              { label: "(b) Minimum number of duplicate edges", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "The number of odd vertices is even.",
              },
              {
                kind: "principle",
                name: "Duplicating an edge",
                statement:
                  "Duplicating an edge changes the parity of the degrees of its two end vertices only.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Degrees: $A=2$, $B=3$, $C=3$, $D=3$, $E=3$, $F=2$ (sum $16=2\\times 8$).",
                working: "\\text{odd vertices: } B,C,D,E",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are four odd vertices.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Each duplicate edge fixes at most two odd vertices, so at least two are needed.",
                working: "\\frac{4}{2}=2",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Two suffice: duplicate $BC$ and $DE$, making $B,C,D,E$ all degree 4.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 2",
            commonErrors: [
              "Answering 4 for part (b) by adding one edge per odd vertex.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A town has six squares $A,B,C,D,E,F$ joined by eight footpaths: $AB, BC, CD, DE, EF, FA, AD, BE$. A tour guide plans walking routes.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the degree of each vertex and verify the handshaking lemma.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why there is no route that starts and ends at the same square and uses every footpath exactly once.",
              marks: 2,
            },
            { label: "c", prompt: "Write down a Hamiltonian cycle.", marks: 2 },
            {
              label: "d",
              prompt:
                "The footpath $AD$ is closed. Show that a route using every remaining footpath exactly once now exists, and write down such a route.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "$\\sum \\deg(v)=2e$.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit and trail",
                statement:
                  "A circuit needs all vertices even; a trail needs exactly two odd vertices.",
              },
              {
                kind: "definition",
                name: "Hamiltonian cycle",
                statement: "A cycle visiting every vertex exactly once.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Count the paths at each square.",
                working: "A=3,\\ B=3,\\ C=2,\\ D=3,\\ E=3,\\ F=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Add the degrees and compare with twice the number of edges.",
                working: "3+3+2+3+3+2=16=2\\times 8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A closed route using each edge once is an Eulerian circuit, which needs every vertex even.",
                working: "A,B,D,E \\text{ are odd}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Four vertices have odd degree, so no Eulerian circuit exists.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Use the outer hexagon, which visits each square once.",
                working: "A\\to B\\to C\\to D\\to E\\to F\\to A",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "All six edges $AB,BC,CD,DE,EF,FA$ exist, so this is a Hamiltonian cycle.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Removing $AD$ lowers the degrees of $A$ and $D$ to 2.",
                working: "A=2,\\ D=2,\\ B=3,\\ E=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Exactly two odd vertices ($B$ and $E$) remain, so an Eulerian trail exists from $B$ to $E$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "A valid trail uses all 7 remaining edges.",
                working: "B\\to A\\to F\\to E\\to D\\to C\\to B\\to E",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Degrees 3,3,2,3,3,2, sum 16. (b) Four odd vertices. (c) A-B-C-D-E-F-A. (d) Odd vertices B and E; trail B-A-F-E-D-C-B-E.",
            commonErrors: [
              "Forgetting that a trail must start and end at the odd vertices.",
              "Listing a cycle that repeats a vertex as Hamiltonian.",
            ],
            examinerNote:
              "Any valid Eulerian trail from B to E (or E to B) is accepted in (d).",
          },
        },
        {
          id: "aihl-u4-graph-terms-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A graph has edges $AB$, $BC$, $CA$ and a loop at $A$. Which list gives the correct degrees?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$A=4$, $B=3$, $C=3$" },
              { id: "b", text: "$A=3$, $B=2$, $C=2$" },
              { id: "c", text: "$A=2$, $B=2$, $C=2$" },
              { id: "d", text: "$A=4$, $B=2$, $C=2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Degree",
                statement:
                  "The number of edges meeting at a vertex; a loop counts twice.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$A$ has edges to $B$ and $C$ plus the loop counted twice, so $\\deg A=4$; $B$ and $C$ each have degree 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $A=4$, $B=2$, $C=2$",
            commonErrors: ["Counting the loop only once."],
          },
        },
        {
          id: "aihl-u4-graph-terms-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A connected graph has every vertex of even degree. Which statement must be true?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It has exactly two vertices of odd degree" },
              {
                id: "b",
                text: "It has an Eulerian trail but not an Eulerian circuit",
              },
              { id: "c", text: "It has an Eulerian circuit" },
              {
                id: "d",
                text: "It has neither an Eulerian circuit nor an Eulerian trail",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement:
                  "A connected graph has an Eulerian circuit if and only if every vertex has even degree.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All degrees are even and the graph is connected, so the condition for an Eulerian circuit is satisfied.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Thinking an Eulerian circuit requires odd vertices.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A connected graph has five vertices with degrees $3,3,2,4,2$.\n\\nWhich statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It has neither an Eulerian circuit nor an Eulerian trail",
              },
              {
                id: "b",
                text: "It has an Eulerian trail which may start at any vertex",
              },
              { id: "c", text: "It has an Eulerian circuit" },
              {
                id: "d",
                text: "It has an Eulerian trail which starts and ends at the two odd-degree vertices",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian trail",
                statement:
                  "A connected graph has an Eulerian trail if and only if exactly two vertices have odd degree; the trail runs between them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The odd degrees are 3 and 3, so exactly two vertices are odd.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With exactly two odd vertices the graph has an Eulerian trail starting and ending at those vertices, and no circuit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Forgetting that the trail must start and end at the odd vertices.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The degrees of the six vertices of a graph are $5,4,3,3,2,1$.\n\\nFind the number of edges in the graph.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of edges", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement:
                  "The sum of the degrees equals twice the number of edges.",
              },
            ],
            steps: [
              {
                reasoning: "Add the degrees.",
                working: "5+4+3+3+2+1=18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 2.",
                working: "\\frac{18}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the number of edges.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
            commonErrors: ["Forgetting to halve the degree sum."],
          },
        },
        {
          id: "aihl-u4-graph-terms-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A connected graph has vertices $A,B,C,D,E$ and edges $AB, BC, CD, DE, EA, AC$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the degree of each vertex.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State whether the graph has an Eulerian circuit or an Eulerian trail, giving a reason.",
              marks: 2,
            },
            { label: "c", prompt: "Write down an Eulerian trail.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement:
                  "The sum of the degrees equals twice the number of edges.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit and trail",
                statement:
                  "A circuit needs all even degrees; a trail needs exactly two odd degrees.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Count the edges at each vertex.",
                working: "A=3,\\ B=2,\\ C=3,\\ D=2,\\ E=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Check the sum.",
                working: "3+2+3+2+2=12=2\\times 6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Exactly two vertices ($A$ and $C$) have odd degree.",
                working: "\\text{odd}: A,C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "So the graph has an Eulerian trail from one of $A,C$ to the other, but no circuit.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Give a trail using all six edges once, ending at $C$.",
                working: "A\\to B\\to C\\to A\\to E\\to D\\to C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Verify each edge is used once and it ends at the other odd vertex.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $A=3,B=2,C=3,D=2,E=2$. (b) Eulerian trail from $A$ to $C$. (c) $A\\to B\\to C\\to A\\to E\\to D\\to C$.",
            commonErrors: [
              "Ending the trail at a vertex other than $C$.",
              "Reusing an edge.",
            ],
            examinerNote:
              "The reverse trail or any other valid ordering is accepted.",
          },
        },
        {
          id: "aihl-u4-graph-terms-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A graph has vertices $P,Q,R,S$ and edges $PQ, QR, RS, SP, PR$.\n\\nWhich of the following is a Hamiltonian cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P \\to Q \\to R \\to S \\to P$" },
              { id: "b", text: "$P \\to Q \\to S \\to R \\to P$" },
              { id: "c", text: "$P \\to Q \\to R \\to P \\to S \\to P$" },
              { id: "d", text: "$P \\to R \\to Q \\to S \\to P$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hamiltonian cycle",
                statement:
                  "A cycle that visits every vertex exactly once and returns to its start.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P\\to Q\\to R\\to S\\to P$ uses edges $PQ,QR,RS,SP$, all present, and visits each vertex once.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Accepting a walk that repeats a vertex, or using a missing edge such as $QS$.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A graph has 12 vertices and 18 edges.\n\\nFind the average degree of its vertices.",
          response: {
            type: "numeric",
            parts: [{ label: "Average degree", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "The sum of the degrees equals $2e$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the sum of the degrees.",
                working: "2\\times 18=36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by the number of vertices.",
                working: "\\frac{36}{12}=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Dividing 36 by 18 instead of 12."],
          },
        },
        {
          id: "aihl-u4-graph-terms-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A connected graph has six vertices with degrees $4,3,3,2,3,3$.",
          parts: [
            {
              label: "a",
              prompt: "Find the number of vertices with odd degree.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Decide whether the graph has an Eulerian circuit, an Eulerian trail, or neither, giving a reason.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the minimum number of edges that must be added so that an Eulerian circuit exists.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit and trail",
                statement:
                  "A circuit needs all even degrees; a trail needs exactly two odd degrees.",
              },
              {
                kind: "principle",
                name: "Adding an edge",
                statement:
                  "Adding an edge between two odd-degree vertices changes both to even.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Four of the degrees (the four 3s) are odd.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Four odd vertices means neither all-even nor exactly-two-odd.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "So the graph has neither an Eulerian circuit nor an Eulerian trail.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Each added edge can fix at most two odd vertices.",
                working: "\\frac{4}{2}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Two suffice: join the odd vertices in two pairs.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) Neither. (c) 2",
            commonErrors: [
              "Claiming an Eulerian trail exists because there are odd vertices; a trail needs exactly two.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A connected graph has exactly two vertices of odd degree. Which is true?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It has an Eulerian trail but no Eulerian circuit",
              },
              {
                id: "b",
                text: "It has neither an Eulerian circuit nor an Eulerian trail",
              },
              {
                id: "c",
                text: "It has both an Eulerian circuit and an Eulerian trail",
              },
              { id: "d", text: "It has an Eulerian circuit" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit and trail",
                statement:
                  "A circuit needs all even degrees; a trail needs exactly two odd degrees.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exactly two odd vertices gives a trail but rules out a circuit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: ["Thinking a circuit can have two odd vertices."],
          },
        },
        {
          id: "aihl-u4-graph-terms-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A connected graph has vertices $A,B,C,D,E$ and edges $AB, AC, BC, CD, CE, DE, AE$.",
          parts: [
            {
              label: "(a) Degree sum",
              prompt:
                "Find the sum of the degrees of all vertices. Answer with a number.",
              marks: 1,
            },
            {
              label: "(b) Number of edges",
              prompt: "Find the number of edges. Answer with a number.",
              marks: 1,
            },
            {
              label: "(c) Odd vertices",
              prompt:
                "Find the number of vertices of odd degree. Answer with a number.",
              marks: 1,
            },
            {
              label: "(d) Eulerian circuit",
              prompt:
                "Does an Eulerian circuit exist? Answer 1 for yes and 0 for no.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Degree sum", answer: 14 },
              { label: "(b) Number of edges", answer: 7 },
              { label: "(c) Odd vertices", answer: 2 },
              { label: "(d) Eulerian circuit", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement:
                  "The sum of the degrees equals twice the number of edges.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement: "Needs every vertex even.",
              },
            ],
            steps: [
              {
                part: "(a) Degree sum",
                reasoning: "Degrees are $A=3,B=2,C=4,D=2,E=3$.",
                working: "3+2+4+2+3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Number of edges",
                reasoning: "Count the listed edges (also $14/2$).",
                working: "7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Odd vertices",
                reasoning: "Only $A$ and $E$ are odd.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(d) Eulerian circuit",
                reasoning:
                  "Two odd vertices means a trail exists but no circuit.",
                working: "0",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 14 (b) 7 (c) 2 (d) 0",
            commonErrors: [
              "Answering 1 for (d) because an Eulerian trail exists.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which condition is necessary for a connected graph to have an Eulerian circuit?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every vertex has even degree" },
              { id: "b", text: "The graph has an odd number of edges" },
              { id: "c", text: "The graph has a Hamiltonian cycle" },
              { id: "d", text: "Exactly two vertices have odd degree" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Eulerian circuit",
                statement:
                  "A connected graph has an Eulerian circuit if and only if every vertex has even degree.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The theorem gives the exact condition: all degrees even.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Two odd vertices would give a trail, not a circuit; Hamiltonian cycles are irrelevant to edge coverage.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Confusing the circuit condition with the trail condition.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Parity of degrees.**\n\\nLet $G$ be any graph (possibly disconnected) with vertex degrees $d_1,d_2,\\dots,d_n$.",
          parts: [
            {
              label: "a",
              prompt:
                "Prove that the number of vertices with odd degree is even.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "A connected graph has an Eulerian trail. Explain why the trail must start and end at the two odd-degree vertices.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "A connected graph has eight vertices with degrees $5,5,4,4,3,3,2,2$. Determine whether it has an Eulerian circuit, an Eulerian trail, or neither, justifying your answer.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A new vertex $v$ is joined by an edge to every vertex of odd degree in $G$. Prove that in the new graph every vertex has even degree.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "$\\sum d_i=2e$, an even number.",
              },
              {
                kind: "theorem",
                name: "Eulerian circuit and trail",
                statement:
                  "Circuit needs all even degrees; trail needs exactly two odd degrees.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Write $\\sum d_i$ as the sum of the even degrees plus the sum of the odd degrees; the even part is even and $2e$ is even.",
                working: "\\sum d_i \\equiv \\#\\{\\text{odd}\\} \\pmod 2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A sum of odd numbers is even exactly when there is an even number of them.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Conclude the count of odd-degree vertices is even.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "In a trail, the start and end vertices have one more incident edge-use than intermediate vertices, so only they can have odd degree.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Every other vertex is entered and left equally often, giving even degree in the trail's edge multiset; since the trail uses each edge once, those degrees are even in $G$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Hence the two odd-degree vertices of $G$ are exactly the endpoints.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Four vertices (degrees 5,5,3,3) are odd.",
                working: "4 \\text{ odd}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Neither all-even nor exactly-two-odd, so neither circuit nor trail exists.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Each old odd vertex gains exactly one edge, becoming even; each old even vertex is unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The new vertex $v$ has degree equal to the number of odd vertices, which is even by part (a).",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) proved. (b) explained. (c) Neither. (d) proved.",
            commonErrors: [
              "In (b), forgetting that a trail uses each edge once, so degrees in the trail equal degrees in $G$.",
            ],
            examinerNote:
              "For (c) award the second mark only for the correct conclusion 'neither'.",
          },
        },
        {
          id: "aihl-u4-graph-terms-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A graph has 9 vertices with degrees $4,4,3,3,3,2,2,2,1$.\n\n(a) Find the number of edges.\n\n(b) Find the number of vertices of odd degree.\n\n(c) A walker wants a trail that uses every edge exactly once. Does such a trail exist? Answer 1 for yes and 0 for no.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number of edges", answer: 13 },
              { label: "(b) Odd-degree vertices", answer: 4 },
              { label: "(c) Trail exists", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement:
                  "The sum of the degrees equals twice the number of edges.",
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
                reasoning: "Sum the degrees.",
                working: "4+4+3+3+3+2+2+2+1=26",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(a) Number of edges",
                reasoning: "Halve.",
                working: "13",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Odd-degree vertices",
                reasoning: "The odd degrees are the three 3s and the 1.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Trail exists",
                reasoning:
                  "Four odd vertices means neither a circuit nor a trail exists.",
                working: "0",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) 13 (b) 4 (c) 0",
            commonErrors: [
              "Answering yes for (c) because odd vertices exist; a trail needs exactly two.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q18",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The diagram shows a connected graph. Use the degrees shown to find the number of vertices of odd degree.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 4], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 3], label: "$A$" },
              { t: "point", at: [0, 0], label: "$B$" },
              { t: "point", at: [3, 0], label: "$C$" },
              { t: "point", at: [-2, -1], label: "$D$" },
              { t: "segment", from: [0, 3], to: [0, 0] },
              { t: "segment", from: [0, 3], to: [3, 0] },
              { t: "segment", from: [0, 0], to: [3, 0] },
              { t: "segment", from: [0, 0], to: [-2, -1] },
            ],
            caption: "Edges $AB$, $AC$, $BC$, $BD$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Number of odd-degree vertices", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Handshaking lemma",
                statement:
                  "$\\sum \\deg(v)=2e$ is even, so the number of odd-degree vertices is always even.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count degrees from the diagram: $A=2$, $B=3$, $C=2$, $D=1$.",
                working: "\\deg A=2,\\ \\deg B=3,\\ \\deg C=2,\\ \\deg D=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The odd-degree vertices are $B$ and $D$: 2 vertices.",
                working: "B\\text{ and }D\\Rightarrow 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: [
              "Forgetting that the number of odd vertices must be even.",
            ],
          },
        },
        {
          id: "aihl-u4-graph-terms-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "The diagram shows a connected graph with vertices $X,Y,Z,W$ and edges $XY, XZ, YZ, ZW$. Does the graph have an Eulerian circuit or trail?",
          figure: {
            kind: "geometry",
            view: { x: [-3, 5], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 3], label: "$X$" },
              { t: "point", at: [-2, 0], label: "$Y$" },
              { t: "point", at: [2, 0], label: "$Z$" },
              { t: "point", at: [4, -1], label: "$W$" },
              { t: "segment", from: [0, 3], to: [-2, 0] },
              { t: "segment", from: [0, 3], to: [2, 0] },
              { t: "segment", from: [-2, 0], to: [2, 0] },
              { t: "segment", from: [2, 0], to: [4, -1] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Eulerian circuit — all degrees even" },
              {
                id: "b",
                text: "Eulerian trail — exactly two odd vertices ($Z$ and $W$)",
              },
              { id: "c", text: "Neither — three vertices are odd" },
              {
                id: "d",
                text: "Eulerian trail — exactly two odd vertices ($X$ and $Y$)",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eulerian trail",
                statement:
                  "A connected graph has an Eulerian trail iff exactly two vertices are odd.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Degrees: $X=2$, $Y=2$, $Z=3$, $W=1$; the odd vertices are $Z$ and $W$.",
                working: "\\deg Z=3,\\ \\deg W=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Exactly two odd vertices means an Eulerian trail exists (not a circuit).",
                working: "\\text{trail from }Z\\text{ to }W",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Eulerian trail — odd vertices $Z$ and $W$",
            commonErrors: [
              "Claiming an Eulerian circuit when two vertices are odd.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u4-adjacency",
      title: "Adjacency and transition matrices",
      skill:
        "Use powers of an adjacency matrix to count walks, and build transition matrices for random walks on graphs.",
      lesson: {
        sections: [
          {
            heading: "Adjacency matrices",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Adjacency matrix of a triangle",
                  columns: ["", "$A$", "$B$", "$C$"],
                  rows: [
                    ["$A$", "$0$", "$1$", "$1$"],
                    ["$B$", "$1$", "$0$", "$1$"],
                    ["$C$", "$1$", "$1$", "$0$"],
                  ],
                },
              ],
              caption:
                "Entry $m_{ij}$ counts the edges between vertex $i$ and vertex $j$; an undirected adjacency matrix is symmetric.",
            },
            body: "For a graph with vertices $1,\\dots,n$, the adjacency matrix $M$ has entry $m_{ij}$ equal to the number of edges between vertex $i$ and vertex $j$. For an undirected graph $M$ is symmetric.",
          },
          {
            heading: "Counting walks",
            figure: {
              kind: "geometry",
              view: { x: [-1, 4], y: [-1, 3] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 0], label: "$A$" },
                { t: "point", at: [2, 2], label: "$B$" },
                { t: "point", at: [4, 0], label: "$C$" },
                { t: "segment", from: [0, 0], to: [2, 2] },
                { t: "segment", from: [2, 2], to: [4, 0] },
                { t: "segment", from: [0, 0], to: [4, 0] },
              ],
              caption:
                "The only walk of length 2 from $A$ to $B$ is $A\\to C\\to B$ — one walk.",
            },
            body: "The entry in row $i$, column $j$ of $M^k$ is the number of walks of length $k$ from vertex $i$ to vertex $j$. Use your GDC to calculate powers. The trace of $M^k$ (sum of the diagonal) counts closed walks of length $k$.",
          },
          {
            heading: "Random walks",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Transition matrix $T$",
                  columns: ["to \\ from", "$A$", "$B$", "$C$"],
                  rows: [
                    ["$A$", "$0$", "$1$", "$1$"],
                    ["$B$", "$0.5$", "$0$", "$0$"],
                    ["$C$", "$0.5$", "$0$", "$0$"],
                  ],
                },
              ],
              caption:
                "Each column sums to 1: column $j$ gives the probabilities of moving away from vertex $j$.",
            },
            body: "In a random walk a particle moves from its vertex to an adjacent vertex, each neighbour being equally likely. Column $j$ of the transition matrix $T$ holds the probabilities of moving from vertex $j$, so each column sums to 1, and $\\boldsymbol{s}_{n}=T^{n}\\boldsymbol{s}_0$ gives the state after $n$ steps.",
          },
        ],
        keyFormulas: [
          {
            name: "Walks",
            statement:
              "Number of walks of length $k$ from $i$ to $j$ is $(M^k)_{ij}$",
          },
          {
            name: "Random walk",
            statement:
              "$T_{ij}=\\dfrac{m_{ij}}{\\deg(j)}$ (column $j$ sums to 1)",
          },
          {
            name: "State after $n$ steps",
            statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$",
          },
        ],
        workedExample: {
          problem:
            "A triangle has vertices $A,B,C$. Find the number of walks of length 2 from $A$ to $B$.",
          solution:
            "$M=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}$ and $M^2=\\begin{pmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{pmatrix}$. The entry in row $A$, column $B$ is 1: the only such walk is $A\\to C\\to B$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 4], y: [-1, 3] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 0], label: "$A$" },
              { t: "point", at: [2, 2], label: "$B$" },
              { t: "point", at: [4, 0], label: "$C$" },
              { t: "segment", from: [0, 0], to: [2, 2] },
              { t: "segment", from: [2, 2], to: [4, 0] },
              { t: "segment", from: [0, 0], to: [4, 0] },
            ],
            caption:
              "Triangle graph $ABC$; the walk $A\\to C\\to B$ has length 2.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u4-adjacency-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "$M$ is the adjacency matrix of a graph. What does the entry in row $i$, column $j$ of $M^3$ represent?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The number of walks of length 3 from $i$ to $j$",
              },
              {
                id: "b",
                text: "The number of walks of length 3 from $i$ to $j$ that do not repeat a vertex",
              },
              {
                id: "c",
                text: "The number of edges between $i$ and $j$ cubed",
              },
              {
                id: "d",
                text: "The shortest distance from $i$ to $j$ in three steps",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^k)_{ij}$ is the number of walks of length $k$ from vertex $i$ to vertex $j$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Matrix multiplication sums over intermediate vertices, counting every walk including those that repeat vertices.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Thinking that only paths (no repeated vertices) are counted.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A graph has vertices $A,B,C,D$ and edges $AB, AC, BC, CD$. Its adjacency matrix (rows and columns in the order $A,B,C,D$) is\n\n$$M=\\begin{pmatrix}0&1&1&0\\\\1&0&1&0\\\\1&1&0&1\\\\0&0&1&0\\end{pmatrix}.$$\n\\nUse your GDC to find the number of walks of length 3 from $A$ to $C$.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of walks", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^3)_{AC}$ counts walks of length 3 from $A$ to $C$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute $M^3$ on the GDC.",
                working:
                  "M^3=\\begin{pmatrix}2&3&4&1\\\\3&2&4&1\\\\4&4&2&3\\\\1&1&3&0\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Read row $A$ (row 1), column $C$ (column 3).",
                working: "(M^3)_{13}=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Check by listing: $ABAC$, $ACAC$, $ACBC$, $ACDC$.",
                working: "4",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Reading the wrong row or column.",
              "Using $M^2$ instead of $M^3$.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A particle performs a random walk on the graph with vertices $A,B,C,D$ and edges $AB, AC, BC, CD$. At each step it moves to a vertex adjacent to its current vertex, each neighbour being equally likely.\n\\nThe particle starts at $D$. Find the probability that it is at $C$ after 3 steps, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.667, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transition matrix",
                statement:
                  "Column $j$ holds the probabilities of moving from vertex $j$.",
              },
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_3=T^3\\boldsymbol{s}_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Build $T$ using degrees $A=2,B=2,C=3,D=1$ (columns are the starting vertex).",
                working:
                  "T=\\begin{pmatrix}0&\\frac12&\\frac13&0\\\\\\frac12&0&\\frac13&0\\\\\\frac12&\\frac12&0&1\\\\0&0&\\frac13&0\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Starting at $D$, $\\boldsymbol{s}_0=(0,0,0,1)^T$. Step 1 gives $C$ with probability 1, then step 2.",
                working:
                  "\\boldsymbol{s}_2=\\left(\\tfrac13,\\tfrac13,0,\\tfrac13\\right)^T",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $T$ again and read the $C$ component.",
                working:
                  "\\tfrac12\\cdot\\tfrac13+\\tfrac12\\cdot\\tfrac13+1\\cdot\\tfrac13=\\tfrac23",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Give the answer to 3 significant figures.",
                working: "0.667",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac23\\approx 0.667$",
            commonErrors: [
              "Using rows instead of columns for the starting vertex.",
              "Using equal probabilities $\\frac14$ for all neighbours.",
            ],
            examinerNote:
              "Award FT for a transition matrix with rows summing to 1 if used consistently.",
          },
        },
        {
          id: "aihl-u4-adjacency-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Closed walks and triangles.** The complete graph $K_n$ has $n$ vertices and one edge between every pair of vertices. Let $M$ be its adjacency matrix, $I$ the identity matrix and $J$ the $n\\times n$ matrix with every entry 1, so that $M=J-I$. You may use $J^2=nJ$.\n\\nA triangle is a set of three mutually adjacent vertices.",
          parts: [
            {
              label: "a",
              prompt:
                "For $K_4$ with vertices $A,B,C,D$, explain why there are 3 walks of length 2 from $A$ to $A$ and 2 walks of length 2 from $A$ to $B$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use your GDC to find $M^3$ for $K_4$ and the trace of $M^3$. Verify that the trace equals 6 times the number of triangles in $K_4$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Show that for $K_n$, $M^2=(n-2)J+I$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Hence show that $M^3=(n^2-3n+3)J-I$, and write down each diagonal entry of $M^3$.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "Hence prove that the number of triangles in $K_n$ is $\\binom{n}{3}$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^k)_{ij}$ counts walks of length $k$ from $i$ to $j$; the trace counts closed walks.",
              },
              {
                kind: "property",
                name: "Matrix algebra",
                statement:
                  "$J^2=nJ$, $IJ=J$ and $I^2=I$, and $(J-I)^2=J^2-2J+I$ since $J$ and $I$ commute.",
              },
              {
                kind: "principle",
                name: "Triangles and closed walks",
                statement:
                  "Each triangle gives 6 closed walks of length 3: 3 starting vertices and 2 directions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Walks $A\\to x\\to A$: $x$ can be any of the 3 other vertices.",
                working: "3",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning:
                  "Walks $A\\to x\\to B$: $x$ must be neither $A$ nor $B$, so $C$ or $D$.",
                working: "2",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Compute the cube on the GDC.",
                working:
                  "M^3=\\begin{pmatrix}6&7&7&7\\\\7&6&7&7\\\\7&7&6&7\\\\7&7&7&6\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sum the diagonal.",
                working: "\\operatorname{tr}(M^3)=4\\times 6=24",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$K_4$ has $\\binom43=4$ triangles and $6\\times 4=24$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Expand $(J-I)^2$ and use $J^2=nJ$.",
                working: "M^2=J^2-2J+I=nJ-2J+I",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Collect the terms.",
                working: "M^2=(n-2)J+I",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Write $M^3=M\\cdot M^2$ and expand.",
                working: "M^3=(J-I)\\left((n-2)J+I\\right)=(n-2)J^2+J-(n-2)J-I",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Use $J^2=nJ$ and collect the multiples of $J$.",
                working: "[n(n-2)+1-(n-2)]J-I=(n^2-3n+3)J-I",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The diagonal entry is the coefficient of $J$ minus 1.",
                working: "n^2-3n+3-1=(n-1)(n-2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The trace is $n$ times the diagonal entry, and equals $6\\times$ the number of triangles $T$.",
                working: "6T=n(n-1)(n-2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Divide by 6.",
                working: "T=\\frac{n(n-1)(n-2)}{6}=\\binom n3",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 3 and 2. (b) tr = 24 = 6 x 4. (c) shown. (d) diagonal $(n-1)(n-2)$. (e) $\\binom n3$ triangles.",
            commonErrors: [
              "Treating $J^2$ as $J$.",
              "Forgetting the factor 6 (3 start vertices, 2 directions) for each triangle.",
            ],
            examinerNote:
              "For (d), accept any correct algebra reaching the stated result. Check $n=4$: $16-12+3=7$.",
          },
        },
        {
          id: "aihl-u4-adjacency-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For the adjacency matrix $M$ of a simple graph (no loops, no multiple edges), what is the entry $m_{ii}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The number of vertices adjacent to $i$" },
              { id: "b", text: "1" },
              { id: "c", text: "The degree of vertex $i$" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adjacency matrix",
                statement:
                  "Entry $m_{ij}$ is the number of edges between vertices $i$ and $j$; there is no edge from a vertex to itself.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A simple graph has no loops, so the diagonal entries are all 0.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 0",
            commonErrors: [
              "Putting 1 on the diagonal by confusing it with the identity matrix.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The adjacency matrix $M$ of an undirected graph has the property that...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every row of $M$ sums to 1" },
              {
                id: "b",
                text: "Every column of $M$ sums to the number of vertices",
              },
              { id: "c", text: "$M$ is the zero matrix" },
              { id: "d", text: "$M$ is symmetric" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adjacency matrix",
                statement:
                  "For an undirected graph, $m_{ij}=m_{ji}$ because each edge joins two vertices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each undirected edge contributes 1 to both $m_{ij}$ and $m_{ji}$, so $M=M^T$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $M$ is symmetric",
            commonErrors: [
              "Confusing the adjacency matrix with a transition matrix, whose columns sum to 1.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Let $M$ be the adjacency matrix of a graph. What does the entry in row $i$, column $j$ of $M^2$ count?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The number of walks of length 2 from $j$ to $i$ that repeat no vertex",
              },
              { id: "b", text: "The shortest distance from $i$ to $j$" },
              {
                id: "c",
                text: "The number of walks of length 2 from $i$ to $j$",
              },
              { id: "d", text: "The number of edges between $i$ and $j$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^k)_{ij}$ is the number of walks of length $k$ from $i$ to $j$, including walks that repeat vertices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Matrix multiplication sums over the possible middle vertex, counting every length-2 walk.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Repeated vertices are allowed in a walk, so (c) is wrong; the distance is unrelated.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Thinking only simple paths are counted."],
          },
        },
        {
          id: "aihl-u4-adjacency-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A graph has vertices $A,B,C,D$ (in that order) and edges $AB, BC, CD$ only.\n\n(a) Find the number of walks of length 2 from $A$ to $C$.\n\n(b) Find the number of walks of length 2 from $A$ to $A$.\n\n(c) Find the number of walks of length 2 from $B$ to $D$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Walks A to C", answer: 1 },
              { label: "(b) Walks A to A", answer: 1 },
              { label: "(c) Walks B to D", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^2)_{ij}$ counts walks of length 2 from $i$ to $j$; they can also be listed directly.",
              },
            ],
            steps: [
              {
                part: "(a) Walks A to C",
                reasoning: "The only route is $A\\to B\\to C$.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Walks A to A",
                reasoning: "Go to $B$ and back: $A\\to B\\to A$.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) Walks B to D",
                reasoning: "The only route is $B\\to C\\to D$.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 (b) 1 (c) 1",
            commonErrors: [
              "Forgetting that $A\\to B\\to A$ is a valid walk of length 2.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A graph has vertices $A,B,C,D$ (in that order) and edges $AB, BC, CD, DA$, forming a square.\n\n(a) Find the number of walks of length 2 from $A$ to $C$.\n\n(b) Find the number of walks of length 2 from $A$ to $B$.\n\n(c) Find the number of walks of length 2 from $A$ to $A$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Walks A to C", answer: 2 },
              { label: "(b) Walks A to B", answer: 0 },
              { label: "(c) Walks A to A", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^2)_{ij}$ counts walks of length 2 from $i$ to $j$.",
              },
            ],
            steps: [
              {
                part: "(a) Walks A to C",
                reasoning: "Two routes: $A\\to B\\to C$ and $A\\to D\\to C$.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Walks A to B",
                reasoning:
                  "The middle vertex must neighbour both $A$ and $B$; no vertex does, so there are no such walks.",
                working: "0",
                marks: 1,
                markCode: "R",
              },
              {
                part: "(c) Walks A to A",
                reasoning: "$A\\to B\\to A$ and $A\\to D\\to A$.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 0 (c) 2",
            commonErrors: [
              "Answering 1 for (b), forgetting that $B$'s neighbours are $A$ and $C$.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A graph has vertices $A,B,C,D$ (in that order) and edges $AB, AD, BD, BC, CD$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the adjacency matrix $M$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the number of walks of length 2 from $A$ to $C$, listing them.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the trace of $M^2$ and state what it counts.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adjacency matrix",
                statement:
                  "Entry $m_{ij}$ is the number of edges between $i$ and $j$.",
              },
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^k)_{ij}$ counts walks of length $k$; the trace counts closed walks.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Row $A$ has 1s in columns $B$ and $D$; row $B$ in $A,C,D$; row $C$ in $B,D$; row $D$ in $A,B,C$.",
                working:
                  "M=\\begin{pmatrix}0&1&0&1\\\\1&0&1&1\\\\0&1&0&1\\\\1&1&1&0\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The matrix is symmetric, as required for an undirected graph.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The middle vertex must neighbour both $A$ and $C$: $B$ and $D$ qualify.",
                working: "A\\to B\\to C,\\ A\\to D\\to C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "So $(M^2)_{AC}=2$.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each diagonal entry $(M^2)_{ii}$ equals the degree of vertex $i$: 2, 3, 2, 3.",
                working: "\\operatorname{tr}(M^2)=2+3+2+3=10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The trace counts closed walks of length 2 (here $2e=10$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) matrix above. (b) 2 walks: $A\\to B\\to C$, $A\\to D\\to C$. (c) trace $=10$, the number of closed walks of length 2.",
            commonErrors: [
              "Putting the diagonal entries of $M$ as 1.",
              "Counting only one of the two middle vertices in (b).",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A particle performs a random walk on a graph. Which statement about the transition matrix $T$ is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Every entry of $T$ equals $\\frac{1}{n}$ where $n$ is the number of vertices",
              },
              { id: "b", text: "Each column of $T$ sums to 1" },
              { id: "c", text: "Each row of $T$ sums to 1" },
              { id: "d", text: "$T$ is always symmetric" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transition matrix",
                statement:
                  "Column $j$ holds the probabilities of moving away from vertex $j$, so each column sums to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The particle must go somewhere from each vertex, so the outgoing probabilities sum to 1.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The matrix need not be symmetric: degrees of different vertices differ.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Using rows instead of columns for the starting vertex.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A particle performs a random walk on the graph with vertices $A,B,C$ and edges $AB, BC$. At each step it moves to an adjacent vertex, each neighbour being equally likely. It starts at $A$.\n\n(a) Find the probability that it is at $B$ after 1 step.\n\n(b) Find the probability that it is at $C$ after 2 steps.\n\n(c) Find the probability that it is at $A$ after 3 steps.\n\n(d) Find the probability that it is at $B$ after 3 steps.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) At B after 1 step", answer: 1 },
              { label: "(b) At C after 2 steps", answer: 0.5 },
              { label: "(c) At A after 3 steps", answer: 0 },
              { label: "(d) At B after 3 steps", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transition matrix",
                statement:
                  "Columns give the probabilities of moving from each vertex.",
              },
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$.",
              },
            ],
            steps: [
              {
                part: "(a) At B after 1 step",
                reasoning: "From $A$ the only neighbour is $B$.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) At C after 2 steps",
                reasoning:
                  "From $B$ the particle moves to $A$ or $C$ with probability $\\frac12$ each.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(c) At A after 3 steps",
                reasoning:
                  "After 2 steps the particle is at $A$ or $C$ with probability $\\frac12$ each; from either, step 3 must go to $B$.",
                working: "0",
                marks: 1,
                markCode: "R",
              },
              {
                part: "(d) At B after 3 steps",
                reasoning:
                  "Whatever happened at step 2, step 3 lands on $B$ with probability 1.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 (b) 0.5 (c) 0 (d) 1",
            commonErrors: [
              "Assuming equal probability $\\frac13$ for all vertices rather than neighbours only.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For a transition matrix $T$ of a random walk, what does the entry in row $i$, column $j$ of $T^3$ represent?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The number of walks of length 3 from $i$ to $j$",
              },
              {
                id: "b",
                text: "The probability of moving from $i$ to $j$ in 3 steps regardless of the starting vertex",
              },
              {
                id: "c",
                text: "The probability of being at vertex $i$ after 3 steps, given the walk started at vertex $j$",
              },
              {
                id: "d",
                text: "The probability of being at vertex $j$ after 3 steps starting at $i$",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "State vector",
                statement:
                  "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$; column $j$ of $T^n$ gives probabilities starting from vertex $j$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Applying $T^3$ to a start vector concentrated at $j$ leaves column $j$ of $T^3$ as the probability distribution.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Reversing rows and columns."],
          },
        },
        {
          id: "aihl-u4-adjacency-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A particle performs a random walk on the triangle with vertices $A,B,C$ (every pair joined by an edge). At each step it moves to one of the two adjacent vertices, each with probability $\\frac12$. It starts at $A$.\n\n(a) Find the probability that it is at $B$ after 1 step.\n\n(b) Find the probability that it is at $B$ after 2 steps.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) At B after 1 step", answer: 0.5 },
              { label: "(b) At B after 2 steps", answer: 0.25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transition matrix",
                statement:
                  "From each vertex the two neighbours each have probability $\\frac12$.",
              },
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_2=T^2\\boldsymbol{s}_0$.",
              },
            ],
            steps: [
              {
                part: "(a) At B after 1 step",
                reasoning:
                  "From $A$ the neighbours are $B$ and $C$, each with probability $\\frac12$.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) At B after 2 steps",
                reasoning:
                  "To be at $B$ after 2 steps the walk must be $A\\to C\\to B$; the path $A\\to B\\to B$ is impossible.",
                working: "\\frac12\\times\\frac12=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "(b) At B after 2 steps",
                reasoning: "No other route reaches $B$.",
                working: "0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.5 (b) 0.25",
            commonErrors: [
              "Counting $A\\to B\\to ?$ as reaching $B$ again; there is no self-loop.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A particle performs a random walk on the square with vertices $A,B,C,D$ (in order) and edges $AB, BC, CD, DA$. Every vertex has degree 2, so at each step the particle moves to each neighbour with probability $\\frac12$. It starts at $A$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the transition matrix $T$ (rows and columns in the order $A,B,C,D$).",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find the probability that the particle is at $C$ after 2 steps.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the probability that the particle is at $B$ after 3 steps.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transition matrix",
                statement:
                  "Column $j$ gives the probabilities of moving from vertex $j$.",
              },
              {
                kind: "formula",
                name: "State vector",
                statement: "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Each column has $\\frac12$ in the rows of its two neighbours and 0 elsewhere.",
                working:
                  "T=\\begin{pmatrix}0&\\frac12&0&\\frac12\\\\\\frac12&0&\\frac12&0\\\\0&\\frac12&0&\\frac12\\\\\\frac12&0&\\frac12&0\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Check each column sums to 1.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "The matrix is symmetric here because all degrees are equal.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "After 1 step $B$ and $D$ each have probability $\\frac12$; after 2 steps $C$ is reached from $B$ or $D$.",
                working:
                  "\\frac12\\cdot\\frac12+\\frac12\\cdot\\frac12=\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "So the probability is $\\frac12$.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "After 2 steps the particle is at $A$ or $C$ with probability $\\frac12$ each; both are adjacent to $B$.",
                working: "\\boldsymbol{s}_2=(\\tfrac12,0,\\tfrac12,0)^T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "At step 3, $B$ is reached from $A$ or from $C$, each contributing $\\frac12\\cdot\\frac12$.",
                working: "\\frac14+\\frac14=\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the answer.",
                working: "0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) matrix above. (b) 0.5 (c) 0.5",
            commonErrors: [
              "Using rows instead of columns for the transition direction.",
              "Forgetting that the walk alternates between the vertex sets {A,C} and {B,D}.",
            ],
            examinerNote:
              "Award FT for consistent use of a row-stochastic convention.",
          },
        },
        {
          id: "aihl-u4-adjacency-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Closed walks of length 2.** Let $G$ be a graph with $n$ vertices, $e$ edges and adjacency matrix $M$ (no loops).",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why the diagonal entry $(M^2)_{ii}$ equals the degree of vertex $i$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Show that the trace of $M^2$ equals $2e$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "For the graph with vertices $A,B,C,D$ and edges $AB, AC, BC, CD$, use your GDC to find $M^2$ and verify that its trace is $2e$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain what a diagonal entry of $M^3$ counts, and why the trace of $M^3$ counts the closed walks of length 3 in $G$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^k)_{ij}$ counts walks of length $k$ from $i$ to $j$; the trace counts closed walks.",
              },
              {
                kind: "theorem",
                name: "Handshaking lemma",
                statement: "The sum of the degrees equals $2e$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$(M^2)_{ii}=\\sum_k m_{ik}m_{ki}=\\sum_k m_{ik}^2$ since $M$ is symmetric; each neighbour $k$ contributes 1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The sum over $k$ counts the neighbours of $i$, i.e. $\\deg(i)$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "$\\operatorname{tr}(M^2)=\\sum_i (M^2)_{ii}=\\sum_i \\deg(i)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Apply the handshaking lemma.",
                working: "\\sum_i \\deg(i)=2e",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Conclude $\\operatorname{tr}(M^2)=2e$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Compute on the GDC.",
                working:
                  "M^2=\\begin{pmatrix}2&1&1&1\\\\1&2&1&1\\\\1&1&3&0\\\\1&1&1&0\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Trace $=2+2+3+1=8$ and the graph has 4 edges, so $2e=8$.",
                working: "8=2\\times4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$(M^3)_{ii}$ counts walks of length 3 from $i$ back to $i$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The trace sums these over all starting vertices $i$, so it counts all closed walks of length 3.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Each closed walk has a definite start vertex, so summing the diagonal counts each closed walk once.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) explained. (b) $\\operatorname{tr}(M^2)=2e$. (c) trace $=8=2\\times4$. (d) explained.",
            commonErrors: [
              "Forgetting that $(M^2)_{ii}$ counts closed walks of length 2, not edges at $i$ directly.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The complete graph $K_3$ has vertices $A,B,C$ with every pair joined by an edge.\n\n(a) Find the number of walks of length 2 from $A$ to $A$.\n\n(b) Find the number of walks of length 2 from $A$ to $B$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Walks A to A", answer: 2 },
              { label: "(b) Walks A to B", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Walks and matrix powers",
                statement:
                  "$(M^2)_{ij}$ counts walks of length 2; here $M=J-I$ so $M^2=J+I$.",
              },
            ],
            steps: [
              {
                part: "(a) Walks A to A",
                reasoning:
                  "Middle vertex can be $B$ or $C$: $A\\to B\\to A$ and $A\\to C\\to A$.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "(b) Walks A to B",
                reasoning:
                  "The only middle vertex adjacent to both $A$ and $B$ without being an endpoint is $C$.",
                working: "A\\to C\\to B \\Rightarrow 1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 1",
            commonErrors: ["Using $M=J$ instead of $M=J-I$ for $K_3$."],
          },
        },
        {
          id: "aihl-u4-adjacency-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "The table shows the adjacency matrix of a graph with vertices $A,B,C$ (edges $AB$ and $BC$ only). Find the number of walks of length 2 from $A$ to $C$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Adjacency matrix $M$",
                columns: ["", "$A$", "$B$", "$C$"],
                rows: [
                  ["$A$", "$0$", "$1$", "$0$"],
                  ["$B$", "$1$", "$0$", "$1$"],
                  ["$C$", "$0$", "$1$", "$0$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Walks of length 2", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Walks via matrix powers",
                statement:
                  "The number of walks of length $k$ from $i$ to $j$ is $(M^k)_{ij}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A walk of length 2 from $A$ to $C$ must pass through a common neighbour; only $B$ qualifies, giving $A\\to B\\to C$.",
                working: "A\\to B\\to C",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There is exactly 1 such walk.",
                working: "(M^2)_{AC}=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$",
            commonErrors: [
              "Counting $A\\to B\\to A$-type walks that do not end at $C$.",
            ],
          },
        },
        {
          id: "aihl-u4-adjacency-q19",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 3,
          stem: "A particle performs a random walk on a triangle graph with vertices $A,B,C$. The table shows the transition matrix $T$. The particle starts at $A$. Find the probability that it is at vertex $B$ after 2 steps.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Transition matrix $T$",
                columns: ["to \\ from", "$A$", "$B$", "$C$"],
                rows: [
                  ["$A$", "$0$", "$\\frac12$", "$\\frac12$"],
                  ["$B$", "$\\frac12$", "$0$", "$\\frac12$"],
                  ["$C$", "$\\frac12$", "$\\frac12$", "$0$"],
                ],
              },
            ],
            caption:
              "From any vertex the particle moves to each neighbour with probability $\\frac12$.",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "$P(\\text{at }B\\text{ after 2 steps})$",
                answer: 0.25,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Random walk state",
                statement:
                  "$\\boldsymbol{s}_n=T^n\\boldsymbol{s}_0$; column $j$ of $T$ sums to 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After 1 step from $A$ the particle is equally likely at $B$ or $C$: $\\boldsymbol{s}_1=(0,\\frac12,\\frac12)$.",
                working:
                  "\\boldsymbol{s}_1=\\begin{pmatrix}0\\\\\\frac12\\\\\\frac12\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "To finish at $B$ after 2 steps, the only possible route is $A\\to C\\to B$, with probability $\\frac12\\times\\frac12=\\frac14$; the route $A\\to B\\to\\cdot$ cannot return to $B$ since there are no loops.",
                working: "P=\\frac12\\times\\frac12=\\frac14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the probability.",
                working: "P=0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.25$",
            commonErrors: [
              "Forgetting that a walk cannot stay at the same vertex (no loops).",
            ],
          },
        },
      ],
    },
  ],
};
